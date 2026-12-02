const allowedOrigins = (Deno.env.get("FEEDBACK_ALLOWED_ORIGIN") ||
  "https://dara-rga.github.io")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers":
    "authorization, apikey, content-type, x-client-info",
  Vary: "Origin",
};
const requestWindowMs = 15 * 60 * 1000;
const requestLimit = 5;
const maxScreenshotBytes = 5 * 1024 * 1024;
const maxJsonBytes = 16_000;
const maxMultipartBytes = maxScreenshotBytes + 64 * 1024;
const requestCounts = new Map<string, { count: number; resetAt: number }>();

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
  extraHeaders: Record<string, string> = {},
) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Cache-Control": "no-store",
      "Content-Type": "application/json",
      ...extraHeaders,
    },
  });
}

function isRateLimited(request: Request) {
  const now = Date.now();
  if (requestCounts.size > 2000) {
    for (const [key, entry] of requestCounts) {
      if (entry.resetAt <= now) requestCounts.delete(key);
    }
  }
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]
    .trim();
  const clientIp = request.headers.get("cf-connecting-ip") || forwardedFor ||
    "unknown";
  const existing = requestCounts.get(clientIp);
  if (!existing || existing.resetAt <= now) {
    if (requestCounts.size >= 2500) {
      const oldestKey = requestCounts.keys().next().value;
      if (oldestKey) requestCounts.delete(oldestKey);
    }
    requestCounts.set(clientIp, { count: 1, resetAt: now + requestWindowMs });
    return false;
  }
  existing.count += 1;
  return existing.count > requestLimit;
}

function getEncodedStoragePath(path: string) {
  return path.split("/").map(encodeURIComponent).join("/");
}

async function hasValidAuthSession(request: Request) {
  const projectUrl = Deno.env.get("SUPABASE_URL")?.trim().replace(/\/+$/, "");
  const publicKey = Deno.env.get("SUPABASE_ANON_KEY")?.trim();
  const authorization = request.headers.get("authorization");
  if (!projectUrl || !publicKey || !authorization?.startsWith("Bearer ")) {
    return false;
  }
  try {
    const response = await fetch(`${projectUrl}/auth/v1/user`, {
      headers: { apikey: publicKey, Authorization: authorization },
    });
    return response.ok;
  } catch (error) {
    console.error("Could not validate the feedback user session.", error);
    return false;
  }
}

async function savePublicFeedback(
  submission: {
    name: string;
    subject: string;
    category: string;
    priority: string;
    message: string;
  },
  screenshot: File | null,
) {
  const projectUrl = Deno.env.get("SUPABASE_URL")?.trim().replace(/\/+$/, "");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")?.trim();
  if (!projectUrl || !serviceRoleKey) {
    throw new Error("Supabase service credentials are not configured");
  }

  const id = crypto.randomUUID();
  const headers = {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
  };
  let attachmentPath: string | null = null;

  try {
    if (screenshot) {
      const extension = screenshot.type === "image/jpeg"
        ? "jpg"
        : screenshot.type.slice("image/".length);
      attachmentPath = `guest/${id}/screenshot.${extension}`;
      const uploadResponse = await fetch(
        `${projectUrl}/storage/v1/object/feedback-attachments/${getEncodedStoragePath(attachmentPath)}`,
        {
          method: "POST",
          headers: {
            ...headers,
            "Content-Type": screenshot.type,
            "x-upsert": "false",
          },
          body: await screenshot.arrayBuffer(),
        },
      );
      if (!uploadResponse.ok) {
        throw new Error(`Could not store public feedback screenshot: ${uploadResponse.status}`);
      }
    }

    const insertResponse = await fetch(
      `${projectUrl}/rest/v1/feedback_submissions`,
      {
        method: "POST",
        headers: {
          ...headers,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify([{
          id,
          user_id: null,
          submitter_name: submission.name,
          subject: submission.subject,
          category: submission.category,
          priority: submission.priority,
          message: submission.message,
          attachment_path: attachmentPath,
        }]),
      },
    );
    if (!insertResponse.ok) {
      throw new Error(`Could not save public feedback: ${insertResponse.status}`);
    }
  } catch (error) {
    if (attachmentPath) {
      try {
        const deleteResponse = await fetch(
          `${projectUrl}/storage/v1/object/feedback-attachments/${getEncodedStoragePath(attachmentPath)}`,
          { method: "DELETE", headers },
        );
        if (!deleteResponse.ok) {
          console.error("Could not remove an unlinked public feedback screenshot.");
        }
      } catch (cleanupError) {
        console.error("Could not remove an unlinked public feedback screenshot.", cleanupError);
      }
    }
    throw error;
  }

  return id;
}

async function sendFeedbackEmail(
  name: string,
  email: string,
  subject: string,
  category: string,
  priority: string,
  message: string,
) {
  const apiKey = Deno.env.get("RESEND_API_KEY");
  const recipient = Deno.env.get("FEEDBACK_RECIPIENT_EMAIL");
  const sender = Deno.env.get("FEEDBACK_FROM_EMAIL");
  if (!apiKey || !recipient || !sender) {
    console.error("Feedback email secrets are not configured.");
    return false;
  }

  const safeName = name.replace(/[\r\n]+/g, " ").slice(0, 100) || "Anonymous";
  const safeSubject = subject.replace(/[\r\n]+/g, " ").slice(0, 200);
  const text = [
    `Feedback from: ${safeName}`,
    `Reply email: ${email || "Not provided"}`,
    `Subject: ${safeSubject || "Not provided"}`,
    `Category: ${category || "Not provided"}`,
    `Priority: ${priority || "Not provided"}`,
    "",
    message,
  ].join("\n");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        subject: `Dragon Calculator feedback: ${safeSubject || "New submission"}`,
        reply_to: email || undefined,
        text,
      }),
    });
    if (!response.ok) {
      console.error(`Email provider rejected feedback with HTTP ${response.status}.`);
    }
    return response.ok;
  } catch (error) {
    console.error("Could not reach the email provider.", error);
    return false;
  }
}

Deno.serve(async (request) => {
  const origin = request.headers.get("origin");
  if (origin && !allowedOrigins.includes(origin)) {
    return jsonResponse({ error: "Origin not allowed." }, 403);
  }
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders });
  }
  if (request.method !== "POST") {
    return jsonResponse({ error: "Method not allowed." }, 405, {
      Allow: "POST, OPTIONS",
    });
  }
  if (isRateLimited(request)) {
    return jsonResponse({ error: "Too many requests." }, 429, {
      "Retry-After": "900",
    });
  }

  const contentType = request.headers.get("content-type") || "";
  const normalizedContentType = contentType.toLowerCase();
  const isPublicSubmission = normalizedContentType.startsWith(
    "multipart/form-data;",
  );
  if (
    !isPublicSubmission &&
    !normalizedContentType.includes("application/json")
  ) {
    return jsonResponse({ error: "Expected a JSON or multipart request." }, 415);
  }

  const maxRequestBytes = isPublicSubmission ? maxMultipartBytes : maxJsonBytes;
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (Number.isFinite(contentLength) && contentLength > maxRequestBytes) {
    return jsonResponse({ error: "Request is too large." }, 413);
  }

  let payload: Record<string, unknown>;
  let screenshot: File | null = null;
  try {
    const rawBody = new Uint8Array(await request.arrayBuffer());
    if (rawBody.byteLength > maxRequestBytes) {
      return jsonResponse({ error: "Request is too large." }, 413);
    }

    if (isPublicSubmission) {
      const formData = await new Response(rawBody, {
        headers: { "Content-Type": contentType },
      }).formData();
      const allowedFields = new Set([
        "name",
        "message",
        "website",
        "subject",
        "category",
        "priority",
        "screenshot",
      ]);
      payload = {};
      const seenFields = new Set<string>();
      for (const [key, value] of formData.entries()) {
        if (!allowedFields.has(key) || seenFields.has(key)) {
          return jsonResponse({ error: "Invalid feedback fields." }, 400);
        }
        seenFields.add(key);
        if (key === "screenshot") {
          if (!(value instanceof File)) {
            return jsonResponse({ error: "Invalid screenshot." }, 400);
          }
          screenshot = value;
        } else if (typeof value === "string") {
          payload[key] = value;
        } else {
          return jsonResponse({ error: "Invalid feedback fields." }, 400);
        }
      }
    } else {
      const parsed: unknown = JSON.parse(new TextDecoder().decode(rawBody));
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return jsonResponse({ error: "Invalid request." }, 400);
      }
      payload = parsed as Record<string, unknown>;
    }
  } catch {
    return jsonResponse({ error: "Invalid feedback request." }, 400);
  }

  const allowedFields = new Set([
    "name",
    "email",
    "message",
    "website",
    "subject",
    "category",
    "priority",
  ]);
  if ((!isPublicSubmission &&
      Object.keys(payload).some((key) => !allowedFields.has(key))) ||
    [
      "name",
      "email",
      "message",
      "website",
      "subject",
      "category",
      "priority",
    ].some((key) =>
      payload[key] !== undefined && typeof payload[key] !== "string"
    )
  ) {
    return jsonResponse({ error: "Invalid feedback fields." }, 400);
  }
  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message = typeof payload.message === "string"
    ? payload.message.trim()
    : "";
  const website = typeof payload.website === "string"
    ? payload.website.trim()
    : "";
  const subject = typeof payload.subject === "string"
    ? payload.subject.trim()
    : "";
  const category = typeof payload.category === "string"
    ? payload.category.trim()
    : "";
  const priority = typeof payload.priority === "string"
    ? payload.priority.trim()
    : "";
  if (
    isPublicSubmission &&
    (!name || !subject || !category || !priority)
  ) {
    return jsonResponse({ error: "Please complete all required feedback fields." }, 400);
  }
  if (website) return jsonResponse({ error: "Invalid submission." }, 400);
  if (
    name.length > 100 || email.length > 254 || subject.length > 200 ||
    message.length < 1 ||
    message.length > 4000
  ) {
    return jsonResponse({ error: "Please check the feedback fields." }, 400);
  }
  if (
    (category &&
      !["Bug Report", "Suggestion", "Improvement", "Other"].includes(category)) ||
    (priority && !["Low", "Medium", "High", "Urgent"].includes(priority))
  ) {
    return jsonResponse({ error: "Please check the feedback fields." }, 400);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse(
      { error: "Please provide a valid email address." },
      400,
    );
  }

  if (screenshot && (
    !["image/png", "image/jpeg", "image/webp"].includes(screenshot.type) ||
    screenshot.size < 1 ||
    screenshot.size > maxScreenshotBytes
  )) {
    return jsonResponse({ error: "Please check the screenshot file." }, 400);
  }

  if (isPublicSubmission) {
    let submissionId: string;
    try {
      submissionId = await savePublicFeedback(
        { name, subject, category, priority, message },
        screenshot,
      );
    } catch (error) {
      console.error("Could not save public feedback.", error);
      return jsonResponse({ error: "Could not save feedback." }, 503);
    }
    const emailSent = await sendFeedbackEmail(
      name,
      "",
      subject,
      category,
      priority,
      message,
    );
    return jsonResponse({ ok: true, submission_id: submissionId, email_sent: emailSent });
  }

  if (!await hasValidAuthSession(request)) {
    return jsonResponse({ error: "Authentication is required for this request." }, 401);
  }

  const emailSent = await sendFeedbackEmail(
    name,
    email,
    subject,
    category,
    priority,
    message,
  );
  if (!emailSent) {
    return jsonResponse({ error: "Could not deliver feedback." }, 502);
  }
  return jsonResponse({ ok: true });
});

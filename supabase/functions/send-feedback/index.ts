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
  if (
    !request.headers.get("content-type")?.toLowerCase().includes(
      "application/json",
    )
  ) {
    return jsonResponse({ error: "Expected a JSON request." }, 415);
  }
  if (isRateLimited(request)) {
    return jsonResponse({ error: "Too many requests." }, 429, {
      "Retry-After": "900",
    });
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 16000) {
    return jsonResponse({ error: "Request is too large." }, 413);
  }

  let payload: Record<string, unknown>;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).length > 16000) {
      return jsonResponse({ error: "Request is too large." }, 413);
    }
    const parsed: unknown = JSON.parse(rawBody);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return jsonResponse({ error: "Invalid request." }, 400);
    }
    payload = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: "Invalid JSON request." }, 400);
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
  if (
    Object.keys(payload).some((key) => !allowedFields.has(key)) ||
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

  const apiKey = Deno.env.get("RESEND_API_KEY");
  const recipient = Deno.env.get("FEEDBACK_RECIPIENT_EMAIL");
  const sender = Deno.env.get("FEEDBACK_FROM_EMAIL");
  if (!apiKey || !recipient || !sender) {
    console.error("Feedback email secrets are not configured.");
    return jsonResponse({ error: "Feedback delivery is not configured." }, 503);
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
  let emailResponse: Response;
  try {
    emailResponse = await fetch("https://api.resend.com/emails", {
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
  } catch (error) {
    console.error("Could not reach the email provider.", error);
    return jsonResponse({ error: "Could not deliver feedback." }, 502);
  }

  if (!emailResponse.ok) {
    console.error(
      `Email provider rejected feedback with HTTP ${emailResponse.status}.`,
    );
    return jsonResponse({ error: "Could not deliver feedback." }, 502);
  }
  return jsonResponse({ ok: true });
});

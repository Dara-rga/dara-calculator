const allowedOrigins = (Deno.env.get("USER_MANAGEMENT_ALLOWED_ORIGIN") ||
  "https://dara-rga.github.io")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

function getCorsHeaders(origin: string | null) {
  const headers = new Headers({
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Cache-Control": "no-store",
    Vary: "Origin",
  });
  if (origin && allowedOrigins.includes(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
  }
  return headers;
}

function normalizeUserName(value: string) {
  return value.normalize("NFKC").trim().toLowerCase();
}

async function createAuthEmail(userName: string) {
  const normalized = normalizeUserName(userName);
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(normalized),
  );
  return `user-${toHex(digest)}@dara-calculator.local`;
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  origin: string | null,
) {
  const headers = getCorsHeaders(origin);
  headers.set("Content-Type", "application/json");
  return new Response(JSON.stringify(body), { status, headers });
}

function isSuperAdmin(user: Record<string, unknown>) {
  const role = (user.app_metadata as Record<string, unknown> | undefined)?.role;
  return role === "admin" || role === "super_admin";
}

function normalizeRole(role: unknown) {
  if (role === "super_admin") return "admin";
  if (role === "normal_user") return "normal_user";
  return null;
}

function normalizePhone(value: unknown) {
  const digits = typeof value === "string" ? value.replace(/\D/g, "") : "";
  if (!digits) return "";
  if (digits.startsWith("855")) return `+${digits}`;
  if (digits.startsWith("0")) return `+855${digits.slice(1)}`;
  return `+855${digits}`;
}

function isActive(user: Record<string, unknown>) {
  const bannedUntil = typeof user.banned_until === "string"
    ? Date.parse(user.banned_until)
    : Number.NaN;
  return !Number.isFinite(bannedUntil) || bannedUntil <= Date.now();
}

function toHex(bytes: ArrayBuffer) {
  return Array.from(new Uint8Array(bytes))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function hmacSha256Hex(secret: string, value: string) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(value),
  );
  return toHex(signature);
}

async function createPasswordHash(secret: string, password: string, salt: string) {
  return hmacSha256Hex(secret, `${salt}:${password}`);
}

async function createAuthPassword(secret: string, email: string) {
  return hmacSha256Hex(secret, `auth-password:${email}`);
}

function isNormalUser(user: Record<string, unknown>) {
  const role = (user.app_metadata as Record<string, unknown> | undefined)?.role;
  return role === "normal_user";
}

async function getAuthUsers(
  projectUrl: string,
  adminHeaders: Record<string, string>,
) {
  const users: Record<string, unknown>[] = [];
  for (let page = 1; ; page += 1) {
    const response = await fetch(
      `${projectUrl}/auth/v1/admin/users?page=${page}&per_page=100`,
      { headers: adminHeaders },
    );
    if (!response.ok) {
      throw new Error(`Could not list users: HTTP ${response.status}`);
    }
    const pageUsers = (await response.json()).users;
    if (!Array.isArray(pageUsers)) {
      throw new Error("Could not list users: invalid response");
    }
    users.push(...pageUsers);
    if (pageUsers.length < 100) return users;
  }
}

async function getLoginRequests(
  projectUrl: string,
  adminHeaders: Record<string, string>,
) {
  const url = new URL(`${projectUrl}/rest/v1/login_requests`);
  url.searchParams.set("select", "id,user_id,status,requested_at,reviewed_at");
  url.searchParams.set("order", "requested_at.desc");
  const response = await fetch(url, { headers: adminHeaders });
  if (!response.ok) {
    throw new Error(`Could not list login requests: HTTP ${response.status}`);
  }
  return await response.json();
}

async function registerNormalUserRequest(
  projectUrl: string,
  serviceRoleKey: string,
  payload: Record<string, unknown>,
  origin: string | null,
) {
  const userName = typeof payload.username === "string" ? payload.username.trim() : "";
  const password = typeof payload.password === "string" ? payload.password : "";
  if (!userName || userName.length > 80 || !password || password.length > 128) {
    return jsonResponse({ error: "invalid_user_input" }, 400, origin);
  }

  const adminHeaders = {
    apikey: serviceRoleKey,
    Authorization: `Bearer ${serviceRoleKey}`,
    "Content-Type": "application/json",
  };
  let createdUserId = "";
  try {
    const authUsers = await getAuthUsers(projectUrl, adminHeaders);
    const duplicateName = authUsers.some((user) => {
      const metadata = user.user_metadata as Record<string, unknown> | undefined;
      return typeof metadata?.full_name === "string"
        && normalizeUserName(metadata.full_name) === normalizeUserName(userName);
    });
    if (duplicateName) {
      return jsonResponse({ error: "user_name_exists" }, 409, origin);
    }

    const passwordSalt = crypto.randomUUID();
    const passwordHash = await createPasswordHash(serviceRoleKey, password, passwordSalt);
    const email = await createAuthEmail(userName);
    const createResponse = await fetch(`${projectUrl}/auth/v1/admin/users`, {
      method: "POST",
      headers: adminHeaders,
      body: JSON.stringify({
        email,
        password: await createAuthPassword(serviceRoleKey, email),
        email_confirm: true,
        user_metadata: { full_name: userName },
        app_metadata: {
          role: "normal_user",
          password_hash: passwordHash,
          password_salt: passwordSalt,
        },
      }),
    });
    if (!createResponse.ok) {
      const error = await createResponse.text();
      console.error("Could not create a self-registered user.", error);
      if (createResponse.status === 409 || createResponse.status === 422) {
        return jsonResponse({ error: "user_name_exists" }, 409, origin);
      }
      throw new Error(`Could not create user: HTTP ${createResponse.status}`);
    }

    const created = await createResponse.json();
    createdUserId = typeof created.id === "string" ? created.id : "";
    if (!createdUserId) throw new Error("User creation did not return an ID");

    const requestResponse = await fetch(`${projectUrl}/rest/v1/login_requests`, {
      method: "POST",
      headers: { ...adminHeaders, Prefer: "return=minimal" },
      body: JSON.stringify({ user_id: createdUserId }),
    });
    if (!requestResponse.ok) {
      throw new Error(`Could not create login request: HTTP ${requestResponse.status}`);
    }
    return jsonResponse({ success: true, status: "pending" }, 200, origin);
  } catch (error) {
    if (createdUserId) {
      try {
        const rollbackResponse = await fetch(
          `${projectUrl}/auth/v1/admin/users/${createdUserId}`,
          { method: "DELETE", headers: adminHeaders },
        );
        if (!rollbackResponse.ok) {
          console.error(
            "Could not remove a user after registration failed.",
            await rollbackResponse.text(),
          );
        }
      } catch (rollbackError) {
        console.error("Could not remove a user after registration failed.", rollbackError);
      }
    }
    console.error("Could not register a user access request.", error);
    return jsonResponse({ error: "registration_failed" }, 500, origin);
  }
}

Deno.serve(async (request) => {
  const origin = request.headers.get("origin");
  if (origin && !allowedOrigins.includes(origin)) {
    return jsonResponse({ error: "origin_not_allowed" }, 403, null);
  }
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: getCorsHeaders(origin) });
  }
  if (!["GET", "POST"].includes(request.method)) {
    return jsonResponse({ error: "method_not_allowed" }, 405, origin);
  }

  const projectUrl = Deno.env.get("SUPABASE_URL")?.trim().replace(/\/+$/, "");
  const publicKey = Deno.env.get("SUPABASE_ANON_KEY")?.trim();
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")?.trim();
  if (!projectUrl || !publicKey || !serviceRoleKey) {
    return jsonResponse({ error: "user_management_not_configured" }, 503, origin);
  }

  let body: Record<string, unknown> | null = null;
  if (request.method === "POST") {
    try {
      const rawBody = await request.text();
      body = rawBody ? JSON.parse(rawBody) : null;
    } catch {
      return jsonResponse({ error: "invalid_json" }, 400, origin);
    }
  }
  const payload = body || {};
  const action = payload.action;
  if (request.method === "POST" && body === null) {
    return jsonResponse({ error: "invalid_json" }, 400, origin);
  }

  if (action === "register_request") {
    return await registerNormalUserRequest(projectUrl, serviceRoleKey, payload, origin);
  }

  if (action === "normal_login") {
    const name = typeof payload.name === "string" ? payload.name.trim() : "";
    const password = typeof payload.password === "string" ? payload.password : "";
    if (!name || !password) {
      return jsonResponse({ error: "invalid_credentials" }, 400, origin);
    }

    const adminHeaders = {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
    };
    const authUsers = await getAuthUsers(projectUrl, adminHeaders);
    const matches = authUsers.filter((user: Record<string, unknown>) => {
      const metadata = user.user_metadata as Record<string, unknown> | undefined;
      return typeof metadata?.full_name === "string"
        && normalizeUserName(metadata.full_name) === normalizeUserName(name);
    });
    if (matches.length !== 1) {
      return jsonResponse({ error: "normal_user_not_found" }, 401, origin);
    }
    const matchedUser = matches[0];
    const appMetadata = matchedUser.app_metadata as Record<string, unknown> | undefined;
    const email = typeof matches[0].email === "string" ? matches[0].email : "";
    if (!email) {
      return jsonResponse({ error: "invalid_credentials" }, 401, origin);
    }

    let authPassword = password;
    if (typeof appMetadata?.password_hash === "string") {
      const salt = typeof appMetadata.password_salt === "string"
        ? appMetadata.password_salt
        : "";
      const passwordHash = await createPasswordHash(serviceRoleKey, password, salt);
      if (passwordHash !== appMetadata.password_hash) {
        return jsonResponse({ error: "invalid_credentials" }, 401, origin);
      }
      authPassword = await createAuthPassword(serviceRoleKey, email);
    }

    const requestUrl = new URL(`${projectUrl}/rest/v1/login_requests`);
    requestUrl.searchParams.set("select", "status");
    requestUrl.searchParams.set("user_id", `eq.${matchedUser.id}`);
    requestUrl.searchParams.set("order", "requested_at.desc");
    requestUrl.searchParams.set("limit", "1");
    const requestResponse = await fetch(requestUrl, {
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
      },
    });
    if (!requestResponse.ok) {
      throw new Error(`Could not check login request status: HTTP ${requestResponse.status}`);
    }
    const requests = await requestResponse.json();
    if (requests.length > 0 && requests[0].status !== "approved") {
      return jsonResponse({
        error: requests[0].status === "denied"
          ? "login_request_denied"
          : "login_request_pending",
      }, 403, origin);
    }

    const authResponse = await fetch(
      `${projectUrl}/auth/v1/token?grant_type=password`,
      {
        method: "POST",
        headers: {
          apikey: publicKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password: authPassword }),
      },
    );
    if (!authResponse.ok) {
      return jsonResponse({ error: "invalid_credentials" }, 401, origin);
    }
    const session = await authResponse.json();
    if (!session.user || !isNormalUser(session.user)) {
      return jsonResponse({ error: "normal_user_required" }, 403, origin);
    }
    return jsonResponse(session, 200, origin);
  }

  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return jsonResponse({ error: "unauthorized" }, 401, origin);
  }

  try {
    const userResponse = await fetch(`${projectUrl}/auth/v1/user`, {
      headers: { apikey: publicKey, Authorization: authorization },
    });
    if (userResponse.status === 401 || userResponse.status === 403) {
      return jsonResponse({ error: "unauthorized" }, 401, origin);
    }
    if (!userResponse.ok) {
      throw new Error(`Could not validate Super Admin session: HTTP ${userResponse.status}`);
    }
    const actor = await userResponse.json();

    const adminHeaders = {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
    };

    if (request.method === "GET") {
      if (!isSuperAdmin(actor)) {
        return jsonResponse({ error: "super_admin_required" }, 403, origin);
      }
      const authUsers = await getAuthUsers(projectUrl, adminHeaders);
      const users = authUsers.map((user: Record<string, unknown>) => {
        const role = (user.app_metadata as Record<string, unknown> | undefined)?.role;
        return {
          id: user.id,
          phone: (user.user_metadata as Record<string, unknown> | undefined)?.phone ||
            user.phone || user.email,
          full_name: (user.user_metadata as Record<string, unknown> | undefined)?.full_name || "",
          role: role === "admin" || role === "super_admin" ? "super_admin" : "normal_user",
          active: isActive(user),
          created_at: user.created_at,
          last_sign_in_at: typeof user.last_sign_in_at === "string"
            ? user.last_sign_in_at
            : null,
        };
      });
      return jsonResponse({ users }, 200, origin);
    }

    if (action === "request_login" || action === "login_status") {
      if (!isNormalUser(actor)) {
        return jsonResponse({ error: "normal_user_required" }, 403, origin);
      }

      if (action === "request_login") {
        const existingUrl = new URL(`${projectUrl}/rest/v1/login_requests`);
        existingUrl.searchParams.set("select", "id,status");
        existingUrl.searchParams.set("user_id", `eq.${actor.id}`);
        existingUrl.searchParams.set("status", "eq.pending");
        existingUrl.searchParams.set("limit", "1");
        const existingResponse = await fetch(existingUrl, { headers: adminHeaders });
        if (!existingResponse.ok) {
          throw new Error(`Could not check login requests: HTTP ${existingResponse.status}`);
        }
        const existing = await existingResponse.json();
        if (existing.length > 0) {
          return jsonResponse({ request_id: existing[0].id, status: "pending" }, 200, origin);
        }

        const createResponse = await fetch(`${projectUrl}/rest/v1/login_requests`, {
          method: "POST",
          headers: { ...adminHeaders, Prefer: "return=representation" },
          body: JSON.stringify({ user_id: actor.id }),
        });
        if (!createResponse.ok) {
          throw new Error(`Could not create login request: HTTP ${createResponse.status}`);
        }
        const created = await createResponse.json();
        return jsonResponse({ request_id: created[0].id, status: "pending" }, 200, origin);
      }

      const requestId = typeof payload.request_id === "string" ? payload.request_id : "";
      if (!requestId) {
        return jsonResponse({ error: "invalid_request_id" }, 400, origin);
      }
      const statusUrl = new URL(`${projectUrl}/rest/v1/login_requests`);
      statusUrl.searchParams.set("select", "id,status");
      statusUrl.searchParams.set("id", `eq.${requestId}`);
      statusUrl.searchParams.set("user_id", `eq.${actor.id}`);
      statusUrl.searchParams.set("limit", "1");
      const statusResponse = await fetch(statusUrl, { headers: adminHeaders });
      if (!statusResponse.ok) {
        throw new Error(`Could not read login request: HTTP ${statusResponse.status}`);
      }
      const statusRows = await statusResponse.json();
      if (statusRows.length !== 1) {
        return jsonResponse({ error: "login_request_not_found" }, 404, origin);
      }
      return jsonResponse({ status: statusRows[0].status }, 200, origin);
    }

    if (!isSuperAdmin(actor)) {
      return jsonResponse({ error: "super_admin_required" }, 403, origin);
    }

    if (action === "reset_password") {
      const userId = typeof payload.user_id === "string" ? payload.user_id : "";
      const password = typeof payload.password === "string" ? payload.password : "";
      if (!userId || !password || password.length > 128) {
        return jsonResponse({ error: "invalid_user_input" }, 400, origin);
      }

      const authUsers = await getAuthUsers(projectUrl, adminHeaders);
      const target = authUsers.find((user) => user.id === userId);
      if (!target || !isNormalUser(target)) {
        return jsonResponse({ error: "normal_user_not_found" }, 404, origin);
      }
      const email = typeof target.email === "string" ? target.email : "";
      if (!email) {
        return jsonResponse({ error: "invalid_user_input" }, 400, origin);
      }

      const passwordSalt = crypto.randomUUID();
      const appMetadata = target.app_metadata as Record<string, unknown> | undefined;
      const response = await fetch(
        `${projectUrl}/auth/v1/admin/users/${encodeURIComponent(userId)}`,
        {
          method: "PUT",
          headers: adminHeaders,
          body: JSON.stringify({
            password: await createAuthPassword(serviceRoleKey, email),
            app_metadata: {
              ...appMetadata,
              password_hash: await createPasswordHash(serviceRoleKey, password, passwordSalt),
              password_salt: passwordSalt,
            },
          }),
        },
      );
      if (!response.ok) {
        const error = await response.text();
        console.error("Could not reset a user's password.", error);
        return jsonResponse({ error: "reset_password_failed" }, 400, origin);
      }
      return jsonResponse({ success: true }, 200, origin);
    }

    if (action === "list_login_requests") {
      const requests = await getLoginRequests(projectUrl, adminHeaders);
      const authUsers = await getAuthUsers(projectUrl, adminHeaders);
      const usersById = new Map(
        authUsers.map((user: Record<string, unknown>) => [user.id, user]),
      );
      const rows = requests.map((requestRow: Record<string, unknown>) => {
        const user = usersById.get(requestRow.user_id) as Record<string, unknown> | undefined;
        const metadata = user?.user_metadata as Record<string, unknown> | undefined;
        return {
          ...requestRow,
          full_name: metadata?.full_name || "",
          phone: user?.phone || user?.email || "",
        };
      });
      return jsonResponse({ requests: rows }, 200, origin);
    }

    if (action === "approve_login" || action === "deny_login") {
      const requestId = typeof payload.request_id === "string" ? payload.request_id : "";
      if (!requestId) {
        return jsonResponse({ error: "invalid_request_id" }, 400, origin);
      }
      const status = action === "approve_login" ? "approved" : "denied";
      const url = new URL(`${projectUrl}/rest/v1/login_requests`);
      url.searchParams.set("id", `eq.${requestId}`);
      url.searchParams.set("status", "eq.pending");
      const response = await fetch(url, {
        method: "PATCH",
        headers: { ...adminHeaders, Prefer: "return=minimal" },
        body: JSON.stringify({
          status,
          reviewed_at: new Date().toISOString(),
          reviewed_by: actor.id,
        }),
      });
      if (!response.ok) {
        throw new Error(`Could not review login request: HTTP ${response.status}`);
      }
      return jsonResponse({ success: true }, 200, origin);
    }

    if (action === "create") {
      const password = typeof payload.password === "string" ? payload.password : "";
      const fullName = typeof payload.full_name === "string" ? payload.full_name.trim() : "";
      const role = normalizeRole(payload.role);
      if (!fullName || fullName.length > 80 || !password || password.length > 128 || !role) {
        return jsonResponse({ error: "invalid_user_input" }, 400, origin);
      }
      const authUsers = await getAuthUsers(projectUrl, adminHeaders);
      const duplicateName = authUsers.some((user: Record<string, unknown>) => {
        const metadata = user.user_metadata as Record<string, unknown> | undefined;
        return typeof metadata?.full_name === "string"
          && normalizeUserName(metadata.full_name) === normalizeUserName(fullName);
      });
      if (duplicateName) {
        return jsonResponse({ error: "user_name_exists" }, 409, origin);
      }
      const passwordSalt = crypto.randomUUID();
      const passwordHash = await createPasswordHash(serviceRoleKey, password, passwordSalt);
      const email = await createAuthEmail(fullName);
      const authPassword = await createAuthPassword(serviceRoleKey, email);

      const response = await fetch(`${projectUrl}/auth/v1/admin/users`, {
        method: "POST",
        headers: adminHeaders,
        body: JSON.stringify({
          email,
          password: authPassword,
          email_confirm: true,
          user_metadata: { full_name: fullName },
          app_metadata: {
            role,
            password_hash: passwordHash,
            password_salt: passwordSalt,
          },
        }),
      });
      if (!response.ok) {
        const error = await response.text();
        console.error("Could not create a user.", error);
        return jsonResponse({ error: "create_user_failed" }, 400, origin);
      }
      return jsonResponse({ success: true }, 200, origin);
    }

    if (action === "update") {
      const userId = typeof payload.user_id === "string" ? payload.user_id : "";
      const role = normalizeRole(payload.role);
      const active = typeof payload.active === "boolean" ? payload.active : null;
      if (!userId || !role || active === null) {
        return jsonResponse({ error: "invalid_user_input" }, 400, origin);
      }
      if (userId === actor.id && (!active || role !== "admin")) {
        return jsonResponse({ error: "cannot_change_current_super_admin" }, 400, origin);
      }

      const response = await fetch(`${projectUrl}/auth/v1/admin/users/${userId}`, {
        method: "PUT",
        headers: adminHeaders,
        body: JSON.stringify({
          app_metadata: { role },
          ban_duration: active ? "none" : "876000h",
        }),
      });
      if (!response.ok) {
        const error = await response.text();
        console.error("Could not update a user.", error);
        return jsonResponse({ error: "update_user_failed" }, 400, origin);
      }
      return jsonResponse({ success: true }, 200, origin);
    }

    if (action === "delete") {
      const userId = typeof payload.user_id === "string" ? payload.user_id : "";
      if (!userId) {
        return jsonResponse({ error: "invalid_user_input" }, 400, origin);
      }
      if (userId === actor.id) {
        return jsonResponse({ error: "cannot_delete_current_super_admin" }, 400, origin);
      }

      const requestsUrl = new URL(`${projectUrl}/rest/v1/login_requests`);
      requestsUrl.searchParams.set("user_id", `eq.${userId}`);
      const deleteRequestsResponse = await fetch(requestsUrl, {
        method: "DELETE",
        headers: adminHeaders,
      });
      if (!deleteRequestsResponse.ok) {
        const error = await deleteRequestsResponse.text();
        console.error("Could not delete login requests.", error);
        return jsonResponse({
          error: "delete_login_requests_failed",
          status: deleteRequestsResponse.status,
          detail: error,
        }, 400, origin);
      }

      const response = await fetch(`${projectUrl}/auth/v1/admin/users/${userId}`, {
        method: "DELETE",
        headers: adminHeaders,
      });
      if (!response.ok) {
        const error = await response.text();
        console.error("Could not delete a user.", error);
        return jsonResponse({
          error: "delete_user_failed",
          status: response.status,
          detail: error,
        }, 400, origin);
      }
      return jsonResponse({ success: true }, 200, origin);
    }

    return jsonResponse({ error: "unknown_action" }, 400, origin);
  } catch (error) {
    console.error("User management request failed.", error);
    return jsonResponse({ error: "user_management_unavailable" }, 500, origin);
  }
});

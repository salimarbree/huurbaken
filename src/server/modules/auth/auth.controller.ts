import {
  createSession,
  destroySession,
  getSession,
  verifyCredentials,
} from "@/lib/auth";
import { jsonError, jsonOk, readJsonBody } from "@/server/http";
import { clientKey, createRateLimiter } from "@/server/rate-limit";

const limiter = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 6 });

export async function loginController(request: Request) {
  const payload = await readJsonBody(request);
  if (!payload) return jsonError(400, "invalid_json");

  const username = typeof payload.username === "string" ? payload.username.trim() : "";
  const password = typeof payload.password === "string" ? payload.password : "";

  if (!username || !password) return jsonError(400, "missing_credentials");
  if (limiter(clientKey(request))) return jsonError(429, "rate_limited");

  const valid = await verifyCredentials(username, password);
  if (!valid) return jsonError(401, "invalid_credentials");

  await createSession(username);
  return jsonOk({ username });
}

export async function sessionController() {
  const session = await getSession();
  if (!session) return jsonError(401, "unauthenticated");
  return jsonOk({ username: session.username, expiresAt: session.expiresAt });
}

export async function logoutController() {
  await destroySession();
  return jsonOk({ signedOut: true });
}

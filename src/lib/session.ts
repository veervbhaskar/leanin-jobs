import { cookies } from "next/headers";

/** Cookie that carries a visitor's lightweight identity (set in proxy.ts). */
export const SESSION_COOKIE = "leanin_uid";

/**
 * Read the current visitor's session id. It's set by proxy.ts on the first
 * request, so it's normally present — but callers should handle null defensively.
 */
export async function getSessionId(): Promise<string | null> {
  const store = await cookies();
  return store.get(SESSION_COOKIE)?.value ?? null;
}

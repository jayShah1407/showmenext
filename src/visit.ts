/**
 * The visitor's session id, sent to ShowMeNext Cloud (header x-showmenext-session) so it can
 * apply the key's limit per visit. Random, not tied to the person: it's kept in sessionStorage
 * for the tab, survives page loads, and a new one starts after 30 minutes without activity.
 */
export const VISIT_HEADER = "x-showmenext-session";
const STORE = "showmenext:visit";
const IDLE_MS = 30 * 60_000;

let memory: { id: string; last: number } | null = null;

const newId = () => {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
};

export function visitId(now = Date.now()): string {
  let v = memory;
  try {
    const stored = sessionStorage.getItem(STORE);
    if (stored) v = JSON.parse(stored) as { id: string; last: number };
  } catch {
    // No storage (privacy mode, sandboxed frame): the id lasts for this page.
  }
  if (!v || typeof v.id !== "string" || !(now - v.last < IDLE_MS)) v = { id: newId(), last: now };
  v.last = now;
  memory = v;
  try {
    sessionStorage.setItem(STORE, JSON.stringify(v));
  } catch {
    // as above
  }
  return v.id;
}

/** Headers for a request to the Cloud: only with a project key, so a customer's own endpoint gets no extra header. */
export const cloudHeaders = (projectKey?: string): Record<string, string> =>
  projectKey ? { authorization: `Bearer ${projectKey}`, [VISIT_HEADER]: visitId() } : {};

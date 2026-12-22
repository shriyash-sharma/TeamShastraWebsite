/**
 * Marketing-site visit id, shared by the chat launcher's presence ping and free-tool leads.
 * One visit = one full page load (SPA hops keep it). The id is mirrored to sessionStorage
 * under `ts_visitor_session_id_v1` so other code in the tab can read it.
 */
export const VISITOR_SESSION_KEY = "ts_visitor_session_id_v1";
export const VISITOR_PRESENCE_KEY = "ts_visitor_presence_sent_v1";

let visitSessionId = "";

export function visitorSessionId(): string {
  if (visitSessionId) return visitSessionId;
  const id =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID()
      : `s-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  visitSessionId = id.slice(0, 64);
  try {
    sessionStorage.setItem(VISITOR_SESSION_KEY, visitSessionId);
    sessionStorage.removeItem(VISITOR_PRESENCE_KEY);
  } catch {
    /* private mode */
  }
  return visitSessionId;
}

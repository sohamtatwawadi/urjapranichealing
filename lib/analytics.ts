const SESSION_THROTTLE_MS = 30 * 60 * 1000; // 30 min per path per session

export type AnalyticsEventType = "page_view" | "contact_click" | "form_submit" | "form_start";

export async function trackEvent(
  eventType: AnalyticsEventType,
  data: { path?: string; referrer?: string; session_id?: string; payload?: Record<string, unknown> }
) {
  try {
    const sessionId = typeof window !== "undefined" ? getSessionId() : data.session_id;
    const res = await fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event_type: eventType,
        path: typeof window !== "undefined" ? window.location.pathname : data.path,
        referrer: typeof window !== "undefined" ? document.referrer || undefined : data.referrer,
        session_id: sessionId,
        ...data.payload,
      }),
    });
    if (!res.ok) throw new Error("Analytics failed");
  } catch {
    // ignore
  }
}

export function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let s = sessionStorage.getItem("urja_session_id");
  if (!s) {
    s = `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
    sessionStorage.setItem("urja_session_id", s);
  }
  return s;
}

export function shouldThrottlePageView(): boolean {
  if (typeof window === "undefined") return true;
  const key = `urja_pv_${getSessionId()}_${window.location.pathname}`;
  const last = sessionStorage.getItem(key);
  const now = Date.now();
  if (last && now - parseInt(last, 10) < SESSION_THROTTLE_MS) return true;
  sessionStorage.setItem(key, String(now));
  return false;
}

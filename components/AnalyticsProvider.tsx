"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { trackEvent, shouldThrottlePageView, getSessionId } from "@/lib/analytics";

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (shouldThrottlePageView()) return;
    trackEvent("page_view", { path: pathname });
  }, [pathname]);

  useEffect(() => {
    const onContactClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const a = t.closest("a[href^='tel:'], a[href^='mailto:']");
      if (a) {
        const href = (a as HTMLAnchorElement).getAttribute("href") || "";
        trackEvent("contact_click", {
          payload: { link: href.startsWith("tel:") ? "phone" : "email", href },
        });
      }
    };
    document.addEventListener("click", onContactClick);
    return () => document.removeEventListener("click", onContactClick);
  }, []);

  return <>{children}</>;
}

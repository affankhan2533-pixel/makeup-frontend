"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";

export default function ActivityLogger() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const lastLoggedPath = useRef("");

  useEffect(() => {
    // Avoid double logging on same path
    if (pathname === lastLoggedPath.current) return;
    lastLoggedPath.current = pathname;

    const logPageVisit = async () => {
      try {
        await fetch("/api/activity-log", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            action: "PAGE_VISIT",
            details: `Visited page: ${pathname}`,
            userEmail: session?.user?.email || null,
          }),
        });
      } catch (err) {
        console.error("Failed to log page visit activity:", err);
      }
    };

    // Log the visit
    logPageVisit();
  }, [pathname, session?.user?.email]);

  return null;
}

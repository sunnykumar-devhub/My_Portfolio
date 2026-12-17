"use client";

import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-IN", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Kolkata",
});

// Live clock for Bengaluru. Rendered only after mount so server and client never disagree.
export function LocalTime() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()).toUpperCase());
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);
  return (
    <span className="tabular-nums" aria-label={now ? `Local time in Bengaluru: ${now}` : undefined}>
      {now ?? "--:-- --"} <span className="text-ink-3">IST</span>
    </span>
  );
}

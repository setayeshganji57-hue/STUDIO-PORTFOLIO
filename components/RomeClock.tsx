"use client";

import { useEffect, useState } from "react";
import { site } from "@/site.config";

const format = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: site.location.timeZone,
});

/** "Roma 16:42" — the studio's local time, updated every minute. */
export function RomeClock({ prefix = site.location.cityLocal }: { prefix?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="clock">
      {prefix} <time suppressHydrationWarning>{time ?? "--:--"}</time>
    </span>
  );
}

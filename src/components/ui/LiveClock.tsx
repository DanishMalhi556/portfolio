"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/content/site";

const formatter = new Intl.DateTimeFormat("en-US", {
  timeZone: site.timezone,
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
});

// Ticks on each minute boundary rather than polling every second.
function subscribe(onTick: () => void) {
  let timer: ReturnType<typeof setTimeout>;
  const schedule = () => {
    timer = setTimeout(
      () => {
        onTick();
        schedule();
      },
      60_000 - (Date.now() % 60_000) + 50,
    );
  };
  schedule();
  return () => clearTimeout(timer);
}

const currentMinute = () => Math.floor(Date.now() / 60_000);

export function LiveClock({ className }: { className?: string }) {
  const minute = useSyncExternalStore<number | null>(subscribe, currentMinute, () => null);
  const date = minute === null ? null : new Date(minute * 60_000);
  return (
    <time
      dateTime={date?.toISOString()}
      aria-label={`${site.ui.localTime} ${site.city}`}
      className={className}
      style={{ fontVariantNumeric: "tabular-nums" }}
    >
      {date ? formatter.format(date) : "--:-- --"}
    </time>
  );
}

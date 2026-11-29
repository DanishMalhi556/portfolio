"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { site } from "@/content/site";
import { available } from "@/lib/content";
import { cn } from "@/lib/utils";
import { useToast } from "./Toast";

/** Email box: click to copy + toast. Hidden while the email is still a TODO_* placeholder. */
export function CopyEmail({ className }: { className?: string }) {
  const toast = useToast();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  if (!available.email) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      toast(site.ui.copied);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const Icon = copied ? Check : Copy;

  return (
    <button
      type="button"
      onClick={copy}
      data-cursor="copy"
      aria-label={`${site.ui.copyEmail}: ${site.email}`}
      className={cn(
        "group flex w-full items-center justify-between gap-6 rounded-[2px] border border-line px-4 py-3 text-left transition-colors duration-300 hover:border-fg",
        className,
      )}
    >
      <span className="truncate font-mono text-[0.8125rem] tracking-[0.02em]">{site.email}</span>
      <Icon
        aria-hidden="true"
        className="size-4 shrink-0 text-muted group-hover:text-fg"
        strokeWidth={1.75}
      />
    </button>
  );
}

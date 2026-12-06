import * as React from "react";
import { cn } from "@/lib/utils";

const tones = {
  lead: "bg-amber-100 text-amber-900 border-amber-300",
  support: "bg-slate-100 text-slate-600 border-slate-300",
  ok: "bg-emerald-50 text-emerald-800 border-emerald-200",
  muted: "bg-white text-slate-400 border-slate-200",
} as const;

export function Badge({
  tone = "muted",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: keyof typeof tones }) {
  return (
    <span
      className={cn("inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium", tones[tone], className)}
      {...props}
    />
  );
}

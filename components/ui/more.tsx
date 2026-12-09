import type { ReactNode } from "react";

// Progressive disclosure: content stays in the page (and in print) but is closed by default.
export function More({ label, children, className = "", dark = false }: { label: ReactNode; children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <details className={"group " + className}>
      <summary className={"inline-flex cursor-pointer list-none items-center gap-1 text-xs underline underline-offset-2 " + (dark ? "text-slate-400 hover:text-white" : "text-slate-500 hover:text-slate-900")}>
        <span className="inline-block transition-transform group-open:rotate-90">›</span>{label}
      </summary>
      <div className="mt-2">{children}</div>
    </details>
  );
}

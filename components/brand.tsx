// Parola mark: vector redraw of the team's logo (lighthouse beam landing on a flag).
export function ParolaMark({ className = "h-8 w-auto" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/brand/parola-mark.svg" alt="" aria-hidden="true" className={className} />;
}
export function ParolaLockup({ className = "" }: { className?: string }) {
  return (
    <span className={"flex items-center gap-2 font-bold uppercase tracking-[0.18em] " + className}>
      <ParolaMark /> Parola
    </span>
  );
}

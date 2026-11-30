import { cn } from "@/lib/utils";

const ANGLES = [0, 40, 80, 120, 160, 200, 240, 280, 320];

export function StarMark({ className, dot = true }: { className?: string; dot?: boolean }) {
  return (
    <svg viewBox="-50 -50 100 100" className={cn("h-10 w-10", className)} aria-hidden="true">
      {ANGLES.map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0,-9 C6,-15 6,-33 0,-44 C-6,-33 -6,-15 0,-9 Z" fill="currentColor" />
          <path d="M1.5,-16 L1.5,-32" stroke="var(--background)" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" />
        </g>
      ))}
      {dot && <circle r="3.6" className="fill-accent" />}
    </svg>
  );
}

export function Wordmark({ className, light }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("flex items-center gap-3", light ? "text-primary-foreground" : "text-primary", className)}>
      <StarMark className="h-9 w-9 shrink-0" />
      <span className="leading-none">
        <span className="block font-display text-xl tracking-[0.32em]">GET NAILED</span>
        <span className="mt-1 block font-serif text-sm italic opacity-80">Beauty Spa · Parker</span>
      </span>
    </span>
  );
}

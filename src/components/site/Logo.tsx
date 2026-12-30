import { cn } from "@/lib/utils";

/** The H&K emblem: gold H/K monogram with arch and leaf (public/hk-emblem.webp, 320x342). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}hk-emblem.webp`}
      alt=""
      width={320}
      height={342}
      decoding="async"
      className={cn("size-11 shrink-0 rounded-[0.7rem] object-cover", className)}
    />
  );
}

/** Tiled eight-pointed star lattice used as quiet decoration. */
export function StarLattice({ id, className }: { id: string; className?: string }) {
  return (
    <svg aria-hidden="true" className={cn("size-full", className)}>
      <defs>
        <pattern id={id} width="72" height="72" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="20" y="20" width="32" height="32" />
            <rect x="20" y="20" width="32" height="32" transform="rotate(45 36 36)" />
            <path d="M0 36h13.4M58.6 36H72M36 0v13.4M36 58.6V72" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Single large rosette built from rotated squares. */
export function Rosette({ className }: { className?: string }) {
  const turns = [0, 15, 30, 45, 60, 75];
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={className}>
      <g fill="none" stroke="currentColor" strokeWidth="0.7">
        {turns.map((t) => (
          <rect key={t} x="40" y="40" width="120" height="120" transform={`rotate(${t} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="85" />
        <circle cx="100" cy="100" r="60" />
        <circle cx="100" cy="100" r="96" strokeDasharray="1 5" />
      </g>
    </svg>
  );
}
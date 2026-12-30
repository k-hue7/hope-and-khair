import type { CSSProperties, ReactNode } from "react";

import { Rosette } from "./Logo";

export const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border/70 bg-ivory-deep">
      <Rosette className="pointer-events-none absolute -top-24 -right-28 size-[26rem] text-gold-deep opacity-25 animate-drift sm:size-[34rem]" />
      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-32">
        <p className="eyebrow animate-rise text-gold-deep">{eyebrow}</p>
        <h1
          className="animate-rise mt-6 max-w-3xl text-4xl leading-[1.08] text-foreground sm:text-5xl lg:text-6xl"
          style={delay(80)}
        >
          {title}
        </h1>
        {children ? (
          <div
            className="animate-rise mt-7 max-w-2xl text-lg leading-relaxed text-muted-foreground"
            style={delay(160)}
          >
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function Section({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-6 lg:px-8 lg:py-28">{children}</div>
    </section>
  );
}

export function Notice({ children }: { children: ReactNode }) {
  return (
    <p
      role="note"
      className="flex items-start gap-3 rounded-lg border border-gold-deep/30 bg-card px-5 py-4 text-sm leading-relaxed font-medium text-foreground shadow-soft"
    >
      <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rotate-45 bg-gold-deep" />
      <span>{children}</span>
    </p>
  );
}
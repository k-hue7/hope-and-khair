import { createFileRoute, Link } from "@tanstack/react-router";

import { cta } from "@/components/site/cta";
import { StarLattice } from "@/components/site/Logo";
import { PageHero, Section } from "@/components/site/PageHero";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/mission")({
  head: () =>
    seo(
      "Our Mission — Hope & Khair (H&K)",
      "Our mission is to turn hope into tangible change for people facing hardship — with care, integrity and transparency. Values: compassion, integrity, transparency, dignity.",
    ),
  component: Mission,
});

const values = [
  {
    name: "Compassion",
    text: "Giving begins with caring about people facing hardship, not with attention or recognition.",
  },
  {
    name: "Integrity",
    text: "Saying only what is true: no inflated claims, no borrowed credit, no implied partnerships.",
  },
  {
    name: "Transparency",
    text: "Sharing openly what was given, when, and what has not yet been confirmed.",
  },
  {
    name: "Dignity",
    text: "Respecting the privacy and worth of every person, including in how images are shared.",
  },
];

function Mission() {
  return (
    <>
      <PageHero eyebrow="Our Mission" title="Hope, made tangible.">
        <p>The purpose behind Hope &amp; Khair, and the four values that guide it.</p>
      </PageHero>

      <section className="on-forest relative overflow-hidden bg-primary text-primary-foreground">
        <div className="pointer-events-none absolute inset-0 text-gold opacity-[0.08]">
          <StarLattice id="mission-page-lattice" />
        </div>
        <div className="relative mx-auto max-w-4xl px-5 py-24 sm:px-6 lg:px-8 lg:py-32">
          <p className="eyebrow reveal text-gold">Mission statement</p>
          <p className="reveal mt-8 font-serif text-3xl leading-snug sm:text-4xl lg:text-5xl lg:leading-[1.15]">
            Our mission is to turn hope into tangible change for people facing hardship — with
            care, integrity and transparency.
          </p>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="reveal lg:col-span-4">
            <p className="eyebrow text-gold-deep">Our values</p>
            <h2 className="mt-5 text-3xl leading-tight sm:text-4xl">
              Four values, held to plainly.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              These are commitments about how H&amp;K behaves and communicates — not claims about
              results.
            </p>
          </div>
          <ol className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {values.map((v, i) => (
              <li
                key={v.name}
                className="reveal group rounded-lg border border-border bg-card p-8 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-gold-deep/50 hover:shadow-lift sm:p-9"
              >
                <span className="font-serif text-sm text-gold-deep">0{i + 1}</span>
                <h3 className="mt-6 text-3xl">{v.name}</h3>
                <span
                  aria-hidden="true"
                  className="mt-5 block h-px w-10 bg-gold-deep transition-all duration-500 group-hover:w-20"
                />
                <p className="mt-5 leading-relaxed text-muted-foreground">{v.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section className="border-t border-border/70 bg-ivory-deep">
        <div className="reveal flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <h2 className="max-w-xl text-3xl leading-tight sm:text-4xl">
            See how transparency is put into practice.
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/impact" className={cta({ variant: "primary" })}>
              View Our Impact
            </Link>
            <Link to="/our-work" className={cta({ variant: "outline" })}>
              Explore Our Work
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
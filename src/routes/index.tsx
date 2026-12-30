import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { cta } from "@/components/site/cta";
import { Rosette, StarLattice } from "@/components/site/Logo";
import { delay, Notice, Section } from "@/components/site/PageHero";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seo(
      "Hope & Khair (H&K) — Turning Hope Into Change",
      "Hope & Khair (H&K) is a personal initiative turning hope into tangible change for people facing hardship — with care, integrity and transparency.",
    ),
  component: Index,
});

const paths = [
  {
    to: "/about",
    number: "01",
    title: "About",
    text: "A personal initiative started by a student, and the meaning behind the word Khair.",
  },
  {
    to: "/mission",
    number: "02",
    title: "Our Mission",
    text: "What H&K sets out to do, and the four values that guide every decision.",
  },
  {
    to: "/impact",
    number: "03",
    title: "Transparency / Impact",
    text: "An open, plainly worded record of the founder’s personal contributions so far.",
  },
] as const;

function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-14 px-5 pt-16 pb-20 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pt-24 lg:pb-28">
          <div className="lg:col-span-7 lg:pt-6">
            <p className="eyebrow animate-rise flex items-center gap-3 text-gold-deep">
              <span aria-hidden="true" className="h-px w-10 bg-gold-deep" />
              Hope &amp; Khair (H&amp;K)
            </p>
            <h1
              className="animate-rise mt-8 text-5xl leading-[1.02] text-foreground sm:text-6xl lg:text-7xl xl:text-[5.25rem]"
              style={delay(90)}
            >
              Turning Hope <span className="text-primary italic">Into Change.</span>
            </h1>
            <p
              className="animate-rise mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground"
              style={delay(180)}
            >
              Hope &amp; Khair is a personal initiative — one student, working and giving what he
              can to help people in need, and sharing openly what has and has not been done.
            </p>

            <div
              className="animate-rise mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              style={delay(270)}
            >
              <Link to="/our-work" className={cta({ variant: "primary" })}>
                Explore Our Work
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link to="/impact" className={cta({ variant: "outline" })}>
                View Our Impact
              </Link>
              <Link to="/contact" className={cta({ variant: "ghost" })}>
                Get in Touch
              </Link>
            </div>

            <div className="animate-rise mt-12 max-w-xl" style={delay(360)}>
              <Notice>{site.donationNotice}</Notice>
            </div>
          </div>

          <div className="animate-rise lg:col-span-5" style={delay(200)}>
            <div className="on-forest relative mx-auto flex aspect-[4/5] w-full max-w-sm flex-col items-center justify-end overflow-hidden rounded-t-[999px] rounded-b-lg bg-primary p-8 text-center text-primary-foreground shadow-lift lg:max-w-none">
              <div className="pointer-events-none absolute inset-0 text-gold opacity-[0.14]">
                <StarLattice id="hero-lattice" />
              </div>
              <Rosette className="animate-drift pointer-events-none absolute top-[8%] left-1/2 w-[64%] -translate-x-1/2 text-gold opacity-70" />
              <div className="absolute inset-3 rounded-t-[999px] rounded-b-md border border-gold/35" />
              <div className="relative pb-4">
                <p lang="ar" dir="rtl" className="font-serif text-6xl leading-none text-gold">
                  خير
                </p>
                <p className="eyebrow mt-5 text-primary-foreground/80">Khair · Goodness</p>
                <p className="mx-auto mt-4 max-w-[16rem] font-serif text-lg leading-snug italic">
                  Sincerity, care and openness in everything shared here.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section className="border-y border-border/70 bg-ivory-deep">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="reveal lg:col-span-4">
            <p className="eyebrow text-gold-deep">A short introduction</p>
            <h2 className="mt-5 text-3xl leading-tight sm:text-4xl">
              Small, personal and honest about its size.
            </h2>
          </div>
          <div className="reveal space-y-6 text-lg leading-relaxed text-muted-foreground lg:col-span-7 lg:col-start-6">
            <p>
              H&amp;K is not an organisation with staff, offices or programmes. It is a personal
              initiative: one person contributing from his own earnings, guided by the idea of{" "}
              <em className="text-foreground">khair</em> — goodness.
            </p>
            <p>
              This website exists to explain what H&amp;K is, what it is not, and to keep a clear
              public record of the founder’s personal contributions.
            </p>
          </div>
        </div>

        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {paths.map((p) => (
            <li key={p.to} className="reveal">
              <Link
                to={p.to}
                className="group flex h-full flex-col rounded-lg border border-border bg-card p-8 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-gold-deep/50 hover:shadow-lift"
              >
                <span className="font-serif text-sm text-gold-deep">{p.number}</span>
                <span className="mt-8 font-serif text-2xl text-foreground">{p.title}</span>
                <span className="mt-3 flex-1 text-base leading-relaxed text-muted-foreground">
                  {p.text}
                </span>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Read more
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <section className="on-forest relative overflow-hidden bg-primary text-primary-foreground">
        <div className="pointer-events-none absolute inset-0 text-gold opacity-[0.08]">
          <StarLattice id="mission-lattice" />
        </div>
        <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-6 lg:px-8 lg:py-32">
          <p className="eyebrow reveal text-gold">Our mission</p>
          <blockquote className="reveal mt-8 font-serif text-3xl leading-snug sm:text-4xl lg:text-5xl lg:leading-[1.15]">
            “Our mission is to turn hope into tangible change for people facing hardship — with
            care, integrity and transparency.”
          </blockquote>
          <div className="reveal mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/mission" className={cta({ variant: "gold" })}>
              Read Our Mission
            </Link>
            <Link to="/impact" className={cta({ variant: "onForest" })}>
              View Our Impact
            </Link>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow text-gold-deep">Our work</p>
            <h2 className="mt-5 text-3xl leading-tight sm:text-4xl">
              A Quran-learning centre in Sudan.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              The founder personally sent a payment intended for a Quran-learning centre in Sudan,
              Sudan. H&amp;K does not run the centre or operate its classes, and the page says
              clearly what has and has not been confirmed.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/our-work" className={cta({ variant: "primary" })}>
                Explore Our Work
              </Link>
              <Link to="/contact" className={cta({ variant: "outline" })}>
                Get in Touch
              </Link>
            </div>
          </div>
          <dl className="reveal grid gap-px overflow-hidden rounded-lg border border-border bg-border shadow-soft sm:grid-cols-2">
            {[
              ["Status", "Personal initiative"],
              ["Registered charity", "No"],
              ["Public donations", "Not open"],
              ["Location", site.location],
            ].map(([k, v]) => (
              <div key={k} className="bg-card p-7">
                <dt className="eyebrow text-muted-foreground">{k}</dt>
                <dd className="mt-3 font-serif text-2xl text-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </>
  );
}
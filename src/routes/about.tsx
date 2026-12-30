import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Minus } from "lucide-react";

import { cta } from "@/components/site/cta";
import { Notice, PageHero, Section } from "@/components/site/PageHero";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    seo(
      "About — Hope & Khair (H&K)",
      "Hope & Khair (H&K) is a personal initiative started by a student who works to earn money and personally contributes what he can to help people in need.",
    ),
  component: About,
});

const isList = [
  "A personal initiative started by a student.",
  "Funded only by what the founder earns and chooses to give.",
  "An open record of those personal contributions.",
];

const isNotList = [
  "Not a registered charity.",
  "Not collecting or accepting public donations.",
  "Not running the Quran-learning centre in Sudan or operating its classes.",
  "Not officially partnered or affiliated with any organisation.",
];

function About() {
  return (
    <>
      <PageHero eyebrow="About" title="A personal initiative, started by a student.">
        <p>What Hope &amp; Khair is, where the name comes from, and what it is not.</p>
      </PageHero>

      <Section>
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="reveal lg:col-span-7">
            <p className="font-serif text-2xl leading-snug text-foreground sm:text-3xl sm:leading-snug">
              Hope &amp; Khair (H&amp;K) is a personal initiative started by a student who works
              to earn money and personally contributes what he can to help people in need.
            </p>
            <div className="mt-10 space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                There is no team behind H&amp;K and no fund being managed. The contributions
                recorded on this website are the founder’s own, made from his own earnings.
              </p>
              <p>
                The aim is simple: to give sincerely, and to be open about exactly what has been
                given, to whom, and what is still unconfirmed.
              </p>
            </div>
          </div>

          <aside className="reveal lg:col-span-4 lg:col-start-9">
            <div className="on-forest rounded-lg bg-primary p-9 text-primary-foreground shadow-lift">
              <p className="eyebrow text-gold">The name</p>
              <p lang="ar" dir="rtl" className="mt-6 font-serif text-6xl leading-none text-gold">
                خير
              </p>
              <h2 className="mt-6 text-3xl">Khair</h2>
              <p className="mt-4 leading-relaxed text-primary-foreground/85">
                “Khair” is an Arabic word meaning goodness. It guides H&amp;K towards sincerity,
                care and openness.
              </p>
            </div>
          </aside>
        </div>
      </Section>

      <Section className="border-y border-border/70 bg-ivory-deep">
        <div className="reveal max-w-2xl">
          <p className="eyebrow text-gold-deep">Being clear</p>
          <h2 className="mt-5 text-3xl leading-tight sm:text-4xl">What H&amp;K is — and is not.</h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="reveal rounded-lg border border-border bg-card p-8 shadow-soft sm:p-10">
            <h3 className="text-2xl">H&amp;K is</h3>
            <ul className="mt-7 space-y-5">
              {isList.map((t) => (
                <li key={t} className="flex gap-4 leading-relaxed text-foreground">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal rounded-lg border border-border bg-card p-8 shadow-soft sm:p-10">
            <h3 className="text-2xl">H&amp;K is not</h3>
            <ul className="mt-7 space-y-5">
              {isNotList.map((t) => (
                <li key={t} className="flex gap-4 leading-relaxed text-foreground">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-gold-deep text-gold-deep">
                    <Minus className="size-3.5" aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="reveal mt-10 max-w-2xl">
          <Notice>{site.donationNotice}</Notice>
        </div>
      </Section>

      <Section>
        <div className="reveal flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <h2 className="max-w-xl text-3xl leading-tight sm:text-4xl">
            Read the mission and the values behind it.
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link to="/mission" className={cta({ variant: "primary" })}>
              Our Mission
            </Link>
            <Link to="/impact" className={cta({ variant: "outline" })}>
              Transparency / Impact
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
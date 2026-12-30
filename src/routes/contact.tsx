import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Globe, Instagram, Mail } from "lucide-react";

import { Notice, PageHero, Section } from "@/components/site/PageHero";
import { site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () =>
    seo(
      "Contact — Hope & Khair (H&K)",
      "Get in touch with Hope & Khair (H&K) by email or on Instagram @hope.khair0. An international personal initiative.",
    ),
  component: Contact,
});

const cardClass =
  "group flex h-full flex-col rounded-lg border border-border bg-card p-8 shadow-soft transition-all duration-500 sm:p-9";

function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Get in touch.">
        <p>Questions, corrections and kind words are all welcome — by email or on Instagram.</p>
      </PageHero>

      <Section>
        <ul className="grid gap-6 lg:grid-cols-3">
          <li className="reveal">
            <a
              href={`mailto:${site.email}`}
              className={`${cardClass} hover:-translate-y-1 hover:border-gold-deep/50 hover:shadow-lift`}
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Mail className="size-5" aria-hidden="true" />
              </span>
              <span className="eyebrow mt-8 text-gold-deep">Email</span>
              <span className="mt-3 flex-1 font-serif text-xl leading-snug break-all text-foreground sm:text-2xl">
                {site.email}
              </span>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Write an email
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
            </a>
          </li>
          <li className="reveal">
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${cardClass} hover:-translate-y-1 hover:border-gold-deep/50 hover:shadow-lift`}
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Instagram className="size-5" aria-hidden="true" />
              </span>
              <span className="eyebrow mt-8 text-gold-deep">Instagram</span>
              <span className="mt-3 flex-1 font-serif text-xl leading-snug text-foreground sm:text-2xl">
                {site.instagramHandle}
              </span>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                Open Instagram
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </span>
            </a>
          </li>
          <li className="reveal">
            <div className={cardClass}>
              <span className="flex size-12 items-center justify-center rounded-full border border-gold-deep text-gold-deep">
                <Globe className="size-5" aria-hidden="true" />
              </span>
              <span className="eyebrow mt-8 text-gold-deep">Location</span>
              <span className="mt-3 flex-1 font-serif text-xl leading-snug text-foreground sm:text-2xl">
                {site.location}
              </span>
              <span className="mt-8 text-sm text-muted-foreground">
                H&amp;K can be reached online only.
              </span>
            </div>
          </li>
        </ul>

        <div className="reveal mt-12 max-w-2xl">
          <Notice>{site.donationNotice}</Notice>
        </div>
      </Section>
    </>
  );
}
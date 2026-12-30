import { createFileRoute, Link } from "@tanstack/react-router";

import { cta } from "@/components/site/cta";
import { Notice, PageHero, Section } from "@/components/site/PageHero";
import { payments, site } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/impact")({
  head: () =>
    seo(
      "Transparency / Impact — Hope & Khair (H&K)",
      "An open record of two personal payments made by the founder of Hope & Khair (H&K). These are personal contributions, not funds raised or managed by H&K.",
    ),
  component: Impact,
});

function Impact() {
  return (
    <>
      <PageHero eyebrow="Transparency / Impact" title="Two personal payments, plainly recorded.">
        <p>
          Both entries below are the founder’s personal contributions. They are not funds raised
          or managed by H&amp;K.
        </p>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="reveal lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow text-gold-deep">How to read this record</p>
              <h2 className="mt-5 text-3xl leading-tight">Personal, not organisational.</h2>
              <div className="mt-6 space-y-5 leading-relaxed text-muted-foreground">
                <p>
                  H&amp;K has not raised, received or managed any money from the public. The two
                  payments listed here were made by the founder from his own earnings.
                </p>
                <p>
                  Receipt numbers, account details and other private information are intentionally
                  not published.
                </p>
              </div>
              <div className="mt-8">
                <Notice>{site.donationNotice}</Notice>
              </div>
            </div>
          </div>

          <ol className="space-y-8 lg:col-span-8">
            {payments.map((p, i) => (
              <li key={p.id} className="reveal">
                <article
                  aria-labelledby={`${p.id}-title`}
                  className="overflow-hidden rounded-lg border border-border bg-card shadow-soft"
                >
                  <div className="grid gap-6 border-b border-border p-7 sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-10 sm:p-10">
                    <div>
                      <p className="eyebrow text-muted-foreground">Payment {i + 1} of 2</p>
                      <p className="mt-3 font-serif text-5xl leading-none text-primary sm:text-6xl">
                        {p.amount}
                      </p>
                    </div>
                    <div className="min-w-0">
                      <span
                        className={
                          p.status.tone === "pending"
                            ? "inline-flex items-center gap-2 rounded-full border border-gold-deep/60 bg-secondary px-3.5 py-1.5 text-xs font-semibold tracking-wide text-foreground"
                            : "inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent px-3.5 py-1.5 text-xs font-semibold tracking-wide text-accent-foreground"
                        }
                      >
                        <span
                          aria-hidden="true"
                          className={
                            p.status.tone === "pending"
                              ? "size-1.5 rounded-full bg-gold-deep"
                              : "size-1.5 rounded-full bg-primary"
                          }
                        />
                        <span className="sr-only">Status: </span>
                        {p.status.label}
                      </span>
                      <h3 id={`${p.id}-title`} className="mt-4 text-2xl leading-snug sm:text-3xl">
                        {p.title}
                      </h3>
                    </div>
                  </div>

                  <dl className="grid gap-px bg-border sm:grid-cols-2">
                    <div className="bg-card px-7 py-5 sm:px-10">
                      <dt className="eyebrow text-muted-foreground">Date</dt>
                      <dd className="mt-2 text-foreground">
                        <time dateTime={p.dateTime}>{p.date}</time>
                      </dd>
                    </div>
                    {p.rows.map((r) => (
                      <div key={r.label} className="bg-card px-7 py-5 sm:px-10">
                        <dt className="eyebrow text-muted-foreground">{r.label}</dt>
                        <dd className="mt-2 text-foreground">{r.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="space-y-3 border-t border-border bg-ivory-deep p-7 sm:p-10">
                    <p className="eyebrow text-gold-deep">Please note</p>
                    {p.notes.map((n) => (
                      <p key={n} className="leading-relaxed font-medium text-foreground">
                        {n}
                      </p>
                    ))}
                    <p className="leading-relaxed text-muted-foreground">
                      A personal contribution by the founder — not funds raised or managed by
                      H&amp;K.
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <div className="reveal max-w-3xl">
          <p className="eyebrow text-gold-deep">Gaza · winter context</p>
          <h2 className="mt-5 text-3xl leading-tight sm:text-4xl">A wider look at winter shelter needs.</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            These licensed photographs provide general context about winter shelter needs in Gaza.
            They were not supplied by Islamic Relief and do not document the founder’s personal
            donation or verify any specific aid delivery funded by it.
          </p>
        </div>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <figure className="reveal">
            <a href="https://commons.wikimedia.org/wiki/File:Flooded_tents_of_displaced_Palestinians_due_to_heavy_rain_in_Deir_el-Balah,_Gaza_Strip.jpg" target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg border border-border bg-card p-3 shadow-soft">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Flooded_tents_of_displaced_Palestinians_due_to_heavy_rain_in_Deir_el-Balah%2C_Gaza_Strip.jpg/960px-Flooded_tents_of_displaced_Palestinians_due_to_heavy_rain_in_Deir_el-Balah%2C_Gaza_Strip.jpg" alt="Tents of displaced Palestinians flooded by heavy rain in Deir el-Balah, Gaza." className="aspect-[4/3] w-full rounded-md object-cover" loading="lazy" decoding="async" />
            </a>
            <figcaption className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
              <p className="font-medium text-foreground">Flooded tents after heavy rain · 23 January 2025</p>
              <p>Photo: Ashraf Amra / UNRWA. Used under <a className="underline underline-offset-4" href="https://creativecommons.org/licenses/by-sa/3.0/igo/deed.en" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0 IGO</a>.</p>
              <p><a className="underline underline-offset-4" href="https://commons.wikimedia.org/wiki/File:Flooded_tents_of_displaced_Palestinians_due_to_heavy_rain_in_Deir_el-Balah,_Gaza_Strip.jpg" target="_blank" rel="noopener noreferrer">View source and licence</a>.</p>
            </figcaption>
          </figure>
          <figure className="reveal">
            <a href="https://commons.wikimedia.org/wiki/File:1_December_2025,_Gaza,_Palestine._UK-funded_tents_arrive_in_Gaza_-_54959191294.jpg" target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg border border-border bg-card p-3 shadow-soft">
              <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/1_December_2025%2C_Gaza%2C_Palestine._UK-funded_tents_arrive_in_Gaza_-_54959191294.jpg/960px-1_December_2025%2C_Gaza%2C_Palestine._UK-funded_tents_arrive_in_Gaza_-_54959191294.jpg" alt="Shelter tents arriving in Gaza for UNICEF distribution in December 2025." className="aspect-[4/3] w-full rounded-md object-cover" loading="lazy" decoding="async" />
            </a>
            <figcaption className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
              <p className="font-medium text-foreground">Shelter tents arriving for distribution · 1 December 2025</p>
              <p>Photo: Foreign, Commonwealth &amp; Development Office. Used under <a className="underline underline-offset-4" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.</p>
              <p><a className="underline underline-offset-4" href="https://commons.wikimedia.org/wiki/File:1_December_2025,_Gaza,_Palestine._UK-funded_tents_arrive_in_Gaza_-_54959191294.jpg" target="_blank" rel="noopener noreferrer">View source and licence</a>.</p>
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section className="border-t border-border/70 bg-ivory-deep">
        <div className="reveal flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-3xl leading-tight sm:text-4xl">Questions about this record?</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              If anything here is unclear, please ask. This page will be updated if a confirmation
              is received.
            </p>
          </div>
          <Link to="/contact" className={cta({ variant: "primary" })}>
            Get in Touch
          </Link>
        </div>
      </Section>
    </>
  );
}
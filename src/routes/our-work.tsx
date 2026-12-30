import { createFileRoute, Link } from "@tanstack/react-router";

import { cta } from "@/components/site/cta";
import { PageHero, Section } from "@/components/site/PageHero";
import { sudanGalleryCaption, sudanPhotos } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/our-work")({
  head: () =>
    seo(
      "Our Work — Hope & Khair (H&K)",
      "A personal donation to Gaza’s Winter Appeal and photographs of a Quran-learning centre in Sudan, shared with permission and privacy protection.",
    ),
  component: OurWork,
});

function OurWork() {
  return (
    <>
      <PageHero eyebrow="Our Work" title="A Quran-learning centre in Sudan.">
        <p>
          Shared with the centre’s permission, and with care for the privacy of everyone who
          learns there.
        </p>
      </PageHero>

      <Section>
        <div className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {sudanPhotos.map((photo, index) => (
            <figure key={photo.src} className="reveal min-w-0">
              <div className="overflow-hidden rounded-lg border border-border bg-card p-3 shadow-lift sm:p-4">
                <img
                  src={`${import.meta.env.BASE_URL}${photo.src}`}
                  alt={photo.alt}
                  className="aspect-[4/5] w-full rounded-md object-cover"
                  loading={index === 0 ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>
              <figcaption className="mt-4 border-l-2 border-gold-deep pl-5 text-base leading-relaxed text-foreground">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-8 max-w-3xl border-l-2 border-gold-deep pl-5 text-base leading-relaxed text-muted-foreground">
          {sudanGalleryCaption}
        </p>
      </Section>

      <Section className="border-t border-border/70 bg-ivory-deep">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="reveal lg:col-span-7">
            <p className="eyebrow text-gold-deep">About this gallery</p>
            <h2 className="mt-5 text-3xl leading-tight sm:text-4xl">Shown with permission, blurred for privacy.</h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              Faces and identifying details are blurred so that people shown are not recognisable.
              The photographs are presented individually, not as a collage.
            </p>
          </div>
          <div className="reveal rounded-lg border border-border bg-card p-7 shadow-soft lg:col-span-5">
            <h2 className="text-2xl">H&amp;K’s connection</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              The founder personally sent one payment intended for this centre. That is the full
              extent of the connection — H&amp;K does not run the centre or operate its classes.
              Recipient-side confirmation has not been received.
            </p>
            <Link to="/impact" className={cta({ variant: "ghost", className: "mt-4 px-0" })}>
              See the payment record
            </Link>
          </div>
        </div>
      </Section>

      <Section className="border-y border-border/70 bg-ivory-deep">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <p className="eyebrow text-gold-deep">Gaza · winter support</p>
            <h2 className="mt-5 text-3xl leading-tight sm:text-4xl">A personal contribution to the Gaza Winter Appeal.</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              On 12 December 2026, the founder made a personal donation of <strong className="text-foreground">$50 USD</strong>
              to Islamic Relief Worldwide’s Gaza Winter Appeal.
            </p>
            <div className="mt-7 rounded-lg border border-border bg-card p-6 shadow-soft">
              <dl className="grid gap-4 sm:grid-cols-2">
                <div>
                  <dt className="eyebrow text-muted-foreground">Amount</dt>
                  <dd className="mt-2 font-serif text-3xl text-primary">$50 USD</dd>
                </div>
                <div>
                  <dt className="eyebrow text-muted-foreground">Date</dt>
                  <dd className="mt-2 text-foreground">12 December 2026</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="eyebrow text-muted-foreground">Given to</dt>
                  <dd className="mt-2 text-foreground">Islamic Relief Worldwide · Gaza Winter Appeal</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="eyebrow text-muted-foreground">Type</dt>
                  <dd className="mt-2 text-foreground">Founder’s personal donation</dd>
                </div>
              </dl>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              H&amp;K has no official partnership or affiliation with Islamic Relief. This was an
              individual donation made by the founder as a member of the public, not money raised
              or managed by H&amp;K.
            </p>
            <Link to="/impact" className={cta({ variant: "ghost", className: "mt-4 px-0" })}>
              View the payment record
            </Link>
          </div>

          <div className="reveal space-y-7 lg:col-span-7">
            <div>
              <p className="eyebrow text-gold-deep">Winter context in Gaza</p>
              <h3 className="mt-4 text-2xl leading-tight sm:text-3xl">Why winter shelter matters.</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                These licensed photographs show the wider winter shelter situation in Gaza.
                They were not supplied by Islamic Relief and do not document the founder’s donation
                or verify any particular aid delivery funded by it.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <figure>
                <a href="https://commons.wikimedia.org/wiki/File:Flooded_tents_of_displaced_Palestinians_due_to_heavy_rain_in_Deir_el-Balah,_Gaza_Strip.jpg" target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg border border-border bg-card p-3 shadow-soft">
                  <img
                    src="https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Flooded_tents_of_displaced_Palestinians_due_to_heavy_rain_in_Deir_el-Balah%2C_Gaza_Strip.jpg/960px-Flooded_tents_of_displaced_Palestinians_due_to_heavy_rain_in_Deir_el-Balah%2C_Gaza_Strip.jpg"
                    alt="Tents of displaced Palestinians flooded by heavy rain in Deir el-Balah, Gaza."
                    className="aspect-[4/3] w-full rounded-md object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <figcaption className="mt-3 space-y-1.5 text-xs leading-relaxed text-muted-foreground">
                  <p className="font-medium text-foreground">Flooded tents after heavy rain · 23 January 2025</p>
                  <p>Photo: Ashraf Amra / UNRWA · <a className="underline underline-offset-4" href="https://creativecommons.org/licenses/by-sa/3.0/igo/deed.en" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0 IGO</a>.</p>
                  <p><a className="underline underline-offset-4" href="https://commons.wikimedia.org/wiki/File:Flooded_tents_of_displaced_Palestinians_due_to_heavy_rain_in_Deir_el-Balah,_Gaza_Strip.jpg" target="_blank" rel="noopener noreferrer">Source and licence</a></p>
                </figcaption>
              </figure>
              <figure>
                <a href="https://commons.wikimedia.org/wiki/File:1_December_2025,_Gaza,_Palestine._UK-funded_tents_arrive_in_Gaza_-_54959191294.jpg" target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-lg border border-border bg-card p-3 shadow-soft">
                  <img
                    src="https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/1_December_2025%2C_Gaza%2C_Palestine._UK-funded_tents_arrive_in_Gaza_-_54959191294.jpg/960px-1_December_2025%2C_Gaza%2C_Palestine._UK-funded_tents_arrive_in_Gaza_-_54959191294.jpg"
                    alt="Shelter tents arriving in Gaza for UNICEF distribution in December 2025."
                    className="aspect-[4/3] w-full rounded-md object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <figcaption className="mt-3 space-y-1.5 text-xs leading-relaxed text-muted-foreground">
                  <p className="font-medium text-foreground">Shelter tents arriving for distribution · 1 December 2025</p>
                  <p>Photo: Foreign, Commonwealth &amp; Development Office · <a className="underline underline-offset-4" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>.</p>
                  <p><a className="underline underline-offset-4" href="https://commons.wikimedia.org/wiki/File:1_December_2025,_Gaza,_Palestine._UK-funded_tents_arrive_in_Gaza_-_54959191294.jpg" target="_blank" rel="noopener noreferrer">Source and licence</a></p>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="reveal max-w-2xl">
          <p className="eyebrow text-gold-deep">Reading this page</p>
          <h2 className="mt-5 text-3xl leading-tight sm:text-4xl">What this page does not claim.</h2>
        </div>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            ["No operational role", "H&K does not run the centre, employ anyone there or operate its classes."],
            ["No confirmed outcomes", "Recipient receipt and delivery of aid have not been independently confirmed."],
            ["No further projects", "This is the only work shown here. Nothing else is listed because nothing else has been done under H&K."],
          ].map(([title, text]) => (
            <li key={title} className="reveal rounded-lg border border-border bg-card p-8 shadow-soft">
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

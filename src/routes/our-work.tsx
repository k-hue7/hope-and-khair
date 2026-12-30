import { createFileRoute, Link } from "@tanstack/react-router";

import { cta } from "@/components/site/cta";
import { PageHero, Section } from "@/components/site/PageHero";
import { sudanGalleryCaption, sudanPhotos } from "@/content/site";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/our-work")({
  head: () =>
    seo(
      "Our Work — Hope & Khair (H&K)",
      "Photographs of a Quran-learning centre in Sudan, shared with permission and privacy protection. H&K does not run the centre or operate its classes.",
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

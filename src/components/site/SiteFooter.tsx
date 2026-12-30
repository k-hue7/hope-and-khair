import { Link } from "@tanstack/react-router";

import { navItems, site } from "@/content/site";
import { LogoMark, StarLattice } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="on-forest relative overflow-hidden bg-forest-deep text-primary-foreground">
      <div className="pointer-events-none absolute inset-0 text-gold opacity-[0.07]">
        <StarLattice id="footer-lattice" />
      </div>
      <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <LogoMark className="size-14 ring-1 ring-gold/40" />
              <p className="font-serif text-2xl">Hope &amp; Khair (H&amp;K)</p>
            </div>
            <p className="mt-5 font-serif text-xl text-gold italic">{site.tagline}</p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
              {site.donationNotice}
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="eyebrow text-gold">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-primary-foreground/85 underline-offset-4 transition-colors hover:text-gold hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="eyebrow text-gold">Contact</h2>
            <ul className="mt-5 space-y-3 text-sm text-primary-foreground/85">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="break-all underline-offset-4 transition-colors hover:text-gold hover:underline"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 transition-colors hover:text-gold hover:underline"
                >
                  Instagram {site.instagramHandle}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>{site.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-primary-foreground/15 pt-8 text-xs tracking-wide text-primary-foreground/75 sm:flex-row sm:items-center sm:justify-between">
          <p>{site.legalLine}</p>
          <p>{site.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
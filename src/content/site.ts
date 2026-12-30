export const site = {
  name: "Hope & Khair (H&K)",
  shortName: "Hope & Khair",
  tagline: "Turning Hope Into Change.",
  email: "hopeandkhair.foundation@gmail.com",
  instagramHandle: "@hope.khair0",
  instagramUrl: "https://www.instagram.com/hope.khair0/",
  location: "International initiative",
  legalLine: "Personal initiative · Not a registered charity",
  copyright: "© 2026 Hope & Khair (H&K)",
  donationNotice: "Public donations are not open. H&K is not a registered charity.",
} as const;

export const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/mission", label: "Our Mission" },
  { to: "/our-work", label: "Our Work" },
  { to: "/impact", label: "Transparency / Impact" },
  { to: "/contact", label: "Contact" },
] as const;

/** Individually displayed, privacy-blurred photographs shared with permission. */
export const sudanPhotos = [
  { src: "images/sudan-class-quran-reading-private.webp", alt: "Privacy-blurred view of a learner reading the Quran at a learning centre in Sudan.", caption: "A learner reading the Quran." },
  { src: "images/sudan-class-student-group-private.webp", alt: "Privacy-blurred view of a learner at a Quran-learning centre in Sudan.", caption: "A learner at the centre." },
  { src: "images/sudan-class-learning-space-private.webp", alt: "Privacy-blurred view of the learning space at a Quran-learning centre in Sudan.", caption: "The learning space." },
] as const;

export const sudanGalleryCaption =
  "Quran-learning centre in Sudan. Shared with the centre’s permission. H&K does not run the centre or operate its classes.";

export type PaymentRecord = {
  id: string;
  amount: string;
  title: string;
  date: string;
  dateTime: string;
  rows: { label: string; value: string }[];
  status: { label: string; tone: "settled" | "pending" };
  notes: string[];
};

export const payments: PaymentRecord[] = [
  {
    id: "gaza-winter-appeal",
    amount: "$50 USD",
    title: "Personal donation to Islamic Relief Worldwide — Gaza Winter Appeal",
    date: "12 December 2026",
    dateTime: "2026-12-12",
    rows: [
      { label: "Type", value: "Founder’s personal donation" },
      { label: "Given to", value: "Islamic Relief Worldwide" },
      { label: "Appeal", value: "Gaza Winter Appeal" },
    ],
    status: { label: "Personal donation", tone: "settled" },
    notes: [
      "H&K has no official partnership or affiliation with Islamic Relief. This was an individual donation made by the founder, like any member of the public.",
    ],
  },
  {
    id: "sudan-quran-centre",
    amount: "$100 USD",
    title: "PayPal payment for a Quran-learning centre in Sudan",
    date: "24 December 2026",
    dateTime: "2026-12-24",
    rows: [
      { label: "Type", value: "Founder’s personal payment" },
      { label: "Method", value: "PayPal" },
      { label: "Intended for", value: "A Quran-learning centre in Sudan" },
    ],
    status: { label: "Money Sent", tone: "pending" },
    notes: [
      "Recipient-side confirmation has not been received.",
      "Recipient receipt and delivery of aid have not been independently confirmed.",
    ],
  },
];
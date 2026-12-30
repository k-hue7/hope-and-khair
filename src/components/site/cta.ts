import { cva } from "class-variance-authority";

export const cta = cva(
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground shadow-soft hover:bg-forest-deep hover:shadow-lift",
        outline:
          "border border-primary/35 text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground",
        ghost:
          "px-2 text-primary underline decoration-gold-deep/50 decoration-1 underline-offset-8 hover:decoration-gold-deep",
        gold: "bg-gold text-forest-deep hover:bg-background",
        onForest:
          "border border-primary-foreground/40 text-primary-foreground hover:border-gold hover:text-gold",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);
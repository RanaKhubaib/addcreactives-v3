import { cn } from "@/lib/utils";

interface DiagonalStripesProps {
  variant?: "subtle" | "accent" | "inverted" | "divider";
  className?: string;
}

/**
 * Signature ADD Creatives diagonal-stripe graphic derived from the official
 * letterhead motif. Used across dividers, hero corners, preloader, and CTAs.
 */
export function DiagonalStripes({ variant = "subtle", className }: DiagonalStripesProps) {
  if (variant === "divider") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "h-5 w-full border-y border-[var(--border-subtle)] bg-diagonal-stripes",
          className
        )}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none",
        variant === "inverted" ? "bg-diagonal-stripes-light" : "bg-diagonal-stripes",
        variant === "accent" && "opacity-90",
        className
      )}
    />
  );
}

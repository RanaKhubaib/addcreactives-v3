import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  inverted?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export function Heading({
  eyebrow,
  title,
  description,
  align = "left",
  inverted = false,
  as = "h2",
  className,
}: HeadingProps) {
  const Tag = as;

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-2 font-[family-name:var(--font-mono)] text-[11px] font-semibold tracking-[0.14em] uppercase",
            inverted ? "text-[#85A3D6]" : "text-[#0B4DA2] dark:text-[#85A3D6]"
          )}
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
          {eyebrow}
        </div>
      )}
      <Tag
        className={cn(
          "font-[family-name:var(--font-display)] font-bold tracking-[-0.025em] leading-[1.12]",
          as === "h1"
            ? "text-3xl sm:text-5xl lg:text-[3.4rem]"
            : "text-2xl sm:text-4xl lg:text-[2.6rem]",
          inverted ? "text-white" : "text-[var(--text-primary)]"
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "mt-3.5 text-base sm:text-[1.0625rem] leading-[1.65]",
            inverted ? "text-[#B8C7E0]" : "text-[var(--text-secondary)]"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

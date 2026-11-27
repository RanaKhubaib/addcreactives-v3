import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  surface?: "primary" | "secondary" | "navy" | "obsidian";
  spacing?: "compact" | "regular" | "spacious";
  containerClassName?: string;
}

const surfaceMap = {
  primary: "bg-[var(--bg-primary)] text-[var(--text-primary)]",
  secondary: "bg-[var(--bg-secondary)] text-[var(--text-primary)]",
  navy: "bg-[#163E73] text-white",
  obsidian: "bg-[#0A0F1C] text-white",
};

const spacingMap = {
  compact: "py-10 sm:py-14",
  regular: "py-14 sm:py-20",
  spacious: "py-16 sm:py-24",
};

export function Section({
  id,
  children,
  className,
  surface = "primary",
  spacing = "regular",
  containerClassName,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative overflow-x-clip", surfaceMap[surface], spacingMap[spacing], className)}
    >
      <div className={cn("mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10", containerClassName)}>
        {children}
      </div>
    </section>
  );
}

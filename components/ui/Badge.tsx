import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "brand" | "subtle" | "illustrative" | "dark";
  className?: string;
}

const variants = {
  brand:
    "bg-[#E8EFF9] text-[#0B4DA2] border border-[#0B4DA2]/20 dark:bg-[#1B2E4F] dark:text-[#85A3D6] dark:border-[#5B7FC0]/30",
  subtle:
    "bg-[var(--bg-secondary)] text-[var(--text-secondary)] border border-[var(--border-subtle)]",
  illustrative:
    "bg-[#163E73]/90 text-white border border-[#85A3D6]/30 backdrop-blur-md",
  dark: "bg-white/10 text-white border border-white/15 backdrop-blur-md",
};

export function Badge({ children, variant = "brand", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-[11px] font-medium tracking-[0.06em] uppercase",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

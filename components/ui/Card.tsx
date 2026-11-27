import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  variant?: "elevated" | "tinted" | "glass" | "dark";
  padding?: "sm" | "md" | "lg";
}

const variantStyles = {
  elevated:
    "bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-[0_2px_6px_rgba(10,15,28,0.04),0_18px_40px_-12px_rgba(22,62,115,0.09)]",
  tinted:
    "bg-[var(--bg-secondary)] border border-[var(--border-subtle)]",
  glass:
    "bg-[var(--surface-glass)] border border-[var(--surface-glass-border)] backdrop-blur-xl shadow-[0_18px_40px_-12px_rgba(11,77,162,0.12)]",
  dark: "bg-[#10182B] text-white border border-white/10 shadow-[0_20px_48px_-14px_rgba(0,0,0,0.45)]",
};

const paddings = {
  sm: "p-5",
  md: "p-6 sm:p-7",
  lg: "p-7 sm:p-9",
};

export function Card({
  children,
  className,
  variant = "elevated",
  padding = "md",
}: CardProps) {
  return (
    <div className={cn("rounded-[24px] transition-colors", variantStyles[variant], paddings[padding], className)}>
      {children}
    </div>
  );
}

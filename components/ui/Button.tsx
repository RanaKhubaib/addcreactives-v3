"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Magnetic } from "@/components/effects/Magnetic";
import { useSound } from "@/hooks/useSound";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "dark";
type Size = "sm" | "md" | "lg";

interface SharedProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  magnetic?: boolean;
  className?: string;
}

type ButtonAsButton = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
    external?: never;
  };

type ButtonAsLink = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[#0B4DA2] text-white border border-[#0B4DA2] shadow-[0_10px_28px_-10px_rgba(11,77,162,0.55)] hover:border-[#163E73]",
  secondary:
    "bg-[#F4F7FB] dark:bg-[#14213A] text-[#0A0F1C] dark:text-white border border-[var(--border-subtle)] hover:border-[#0B4DA2]/40",
  outline:
    "bg-transparent text-[#0A0F1C] dark:text-white border border-[var(--border-strong)] hover:text-white hover:border-[#0B4DA2]",
  ghost:
    "bg-transparent text-[#0A0F1C] dark:text-white border border-transparent hover:bg-[#F4F7FB] dark:hover:bg-[#14213A]",
  dark: "bg-[#0A0F1C] dark:bg-white text-white dark:text-[#0A0F1C] border border-transparent shadow-[0_12px_30px_-10px_rgba(10,15,28,0.45)]",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-10 px-4 text-xs font-semibold tracking-wide",
  md: "h-12 px-6 text-sm font-semibold",
  lg: "h-14 px-8 text-base font-semibold",
};

export function Button(props: ButtonProps) {
  const { playClick } = useSound();
  const variant = props.variant ?? "primary";
  const size = props.size ?? "md";
  const magnetic = props.magnetic ?? false;

  const hasWipe = variant === "primary" || variant === "outline" || variant === "secondary";
  const wipeBg =
    variant === "primary"
      ? "bg-[#163E73]"
      : variant === "outline"
        ? "bg-[#0B4DA2]"
        : "bg-[#E7EFFB] dark:bg-[#1B2E4F]";

  const baseClass = cn(
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full transition-colors duration-300 cursor-pointer select-none whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed",
    variantClasses[variant],
    sizeClasses[size],
    props.className
  );

  const innerContent = (
    <>
      {hasWipe && (
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0",
            wipeBg
          )}
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2.5">{props.children}</span>
    </>
  );

  let element: ReactNode;

  if (typeof props.href === "string") {
    const {
      children: _c,
      variant: _v,
      size: _s,
      magnetic: _m,
      className: _cl,
      external,
      href,
      onClick,
      ...anchorProps
    } = props;
    void _c;
    void _v;
    void _s;
    void _m;
    void _cl;

    if (external) {
      element = (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={baseClass}
          onClick={(e) => {
            playClick();
            onClick?.(e);
          }}
          {...anchorProps}
        >
          {innerContent}
        </a>
      );
    } else {
      element = (
        <Link
          href={href}
          className={baseClass}
          onClick={(e) => {
            playClick();
            onClick?.(e);
          }}
          {...anchorProps}
        >
          {innerContent}
        </Link>
      );
    }
  } else {
    const {
      children: _c,
      variant: _v,
      size: _s,
      magnetic: _m,
      className: _cl,
      href: _h,
      external: _e,
      type = "button",
      onClick,
      ...buttonProps
    } = props;
    void _c;
    void _v;
    void _s;
    void _m;
    void _cl;
    void _h;
    void _e;

    element = (
      <button
        type={type}
        className={baseClass}
        onClick={(e) => {
          playClick();
          onClick?.(e);
        }}
        {...buttonProps}
      >
        {innerContent}
      </button>
    );
  }

  if (magnetic) {
    return <Magnetic>{element}</Magnetic>;
  }

  return element;
}

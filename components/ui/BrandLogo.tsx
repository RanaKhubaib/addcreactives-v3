"use client";

import Image from "next/image";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
  iconOnly?: boolean;
}

/**
 * ADD Creatives SVG Brand Mark & Wordmark
 * ----------------------------------------------------------------------------
 * Swap Slot: To replace this built-in vector mark with your official brand
 * asset, drop `add-creatives-logo.svg` into `/public/logo/` and set
 * `siteConfig.logo.useCustomLogoFile = true` inside `/data/site-config.ts`.
 */
export function BrandLogo({
  className,
  size = "md",
  inverted = false,
  iconOnly = false,
}: BrandLogoProps) {
  if (siteConfig.logo.useCustomLogoFile && !iconOnly) {
    const src = inverted ? siteConfig.logo.customLogoDarkPath : siteConfig.logo.customLogoPath;
    const dimensions =
      size === "sm" ? { w: 140, h: 32 } : size === "lg" ? { w: 210, h: 48 } : { w: 172, h: 38 };
    return (
      <span className={cn("inline-flex items-center select-none", className)}>
        <Image
          src={src}
          alt={siteConfig.name}
          width={dimensions.w}
          height={dimensions.h}
          className="h-auto w-auto object-contain"
          priority
        />
      </span>
    );
  }

  const iconSize = size === "sm" ? 30 : size === "lg" ? 44 : 36;
  const wordSize =
    size === "sm"
      ? "text-[15px]"
      : size === "lg"
        ? "text-[22px] sm:text-[25px]"
        : "text-[18px]";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      {/* Rounded-square cursor icon inside a circle ring */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer Circle Ring */}
        <circle
          cx="22"
          cy="22"
          r="19.5"
          stroke={inverted ? "#85A3D6" : "#0B4DA2"}
          strokeWidth="2.4"
        />
        {/* Subtle diagonal accent arc */}
        <path
          d="M9.5 13.5C12.2 9.4 16.8 6.8 22 6.8"
          stroke={inverted ? "#FFFFFF" : "#163E73"}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Rounded-square cursor icon */}
        <rect
          x="13"
          y="13"
          width="17"
          height="17"
          rx="5"
          fill={inverted ? "#5B7FC0" : "#0B4DA2"}
        />
        <path
          d="M19 18L26.5 21.5L22.6 22.8L21.3 26.7L19 18Z"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>

      {!iconOnly && (
        <span
          className={cn(
            "font-[family-name:var(--font-display)] tracking-[-0.03em] leading-none flex items-baseline gap-1",
            wordSize
          )}
        >
          <span
            className={cn(
              "font-extrabold",
              inverted ? "text-[#85A3D6]" : "text-[#0B4DA2] dark:text-[#5B7FC0]"
            )}
          >
            ADD
          </span>
          <span
            className={cn(
              "font-extrabold",
              inverted ? "text-white" : "text-[#0A0F1C] dark:text-white"
            )}
          >
            CREATIVES
          </span>
        </span>
      )}
    </span>
  );
}

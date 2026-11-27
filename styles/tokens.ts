/**
 * ADD Creatives Design Tokens
 * Brand palette strictly derived from the official letterhead (#163E73, #0B4DA2,
 * #5B7FC0, #0A0F1C, #FFFFFF, #F4F7FB) plus derived tints, shades, and neutrals.
 */

export const colors = {
  brand: {
    deepNavy: "#163E73",
    deepNavyDark: "#0F2B52",
    deepNavyLight: "#215393",
    royalBlue: "#0B4DA2",
    royalBlueHover: "#093E83",
    royalBlueTint: "#E7EFFB",
    periwinkle: "#5B7FC0",
    periwinkleLight: "#85A3D6",
    periwinkleTint: "#EDF2FA",
  },
  neutral: {
    nearBlack: "#0A0F1C",
    slateDark: "#10182B",
    slateElevated: "#14213A",
    inkSecondary: "#435069",
    inkMuted: "#6A7891",
    lightBlueGrey: "#F4F7FB",
    lightBlueGreyDeep: "#E7EEF8",
    white: "#FFFFFF",
  },
  gradients: {
    royalToNavy: "linear-gradient(135deg, #0B4DA2 0%, #163E73 100%)",
    periwinkleToRoyal: "linear-gradient(135deg, #5B7FC0 0%, #0B4DA2 100%)",
    abyssSurface: "linear-gradient(180deg, #0A0F1C 0%, #163E73 100%)",
    softMist: "linear-gradient(180deg, #FFFFFF 0%, #F4F7FB 100%)",
  },
} as const;

export const radii = {
  sm: "10px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  pill: "9999px",
} as const;

export const spacing = {
  containerMax: "1360px",
  sectionY: {
    compact: "clamp(3.5rem, 6vw, 5.5rem)",
    regular: "clamp(5rem, 8vw, 7.5rem)",
    spacious: "clamp(6rem, 10vw, 9.5rem)",
  },
  gridGap: "1.5rem",
} as const;

export const shadows = {
  subtle: "0 1px 2px rgba(10, 15, 28, 0.04), 0 4px 12px rgba(22, 62, 115, 0.05)",
  card: "0 2px 6px rgba(10, 15, 28, 0.04), 0 18px 40px -12px rgba(22, 62, 115, 0.10)",
  elevated: "0 4px 12px rgba(10, 15, 28, 0.06), 0 28px 60px -16px rgba(11, 77, 162, 0.18)",
  darkCard: "0 4px 20px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(91, 127, 192, 0.14)",
} as const;

export const motionTokens = {
  duration: {
    instant: 0.16,
    fast: 0.28,
    base: 0.48,
    slow: 0.8,
    cinematic: 1.15,
  },
  ease: {
    expoOut: [0.16, 1, 0.3, 1] as const,
    quintOut: [0.22, 1, 0.36, 1] as const,
    smoothInOut: [0.65, 0, 0.35, 1] as const,
  },
  spring: {
    snappy: { type: "spring" as const, stiffness: 380, damping: 28 },
    magnetic: { type: "spring" as const, stiffness: 260, damping: 20, mass: 0.5 },
    gentle: { type: "spring" as const, stiffness: 180, damping: 26 },
  },
} as const;

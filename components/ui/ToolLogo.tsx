export function ToolLogo({ name, className = "h-7 w-7" }: { name: string; className?: string }) {
  switch (name) {
    case "Next.js":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#0A0F1C" />
          <path
            d="M11.5 21.5V10.5L23 24.5M20.5 10.5V17.5"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );

    case "React":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <circle cx="16" cy="16" r="2.3" fill="#0EA5E9" />
          <ellipse cx="16" cy="16" rx="12.5" ry="4.8" stroke="#0EA5E9" strokeWidth="1.6" />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            transform="rotate(60 16 16)"
            stroke="#0EA5E9"
            strokeWidth="1.6"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.8"
            transform="rotate(120 16 16)"
            stroke="#0EA5E9"
            strokeWidth="1.6"
          />
        </svg>
      );

    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M16 8.5c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.02C18.08 15.77 19.77 17.5 23.5 17.5c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.02C21.42 10.23 19.73 8.5 16 8.5ZM8.5 17.5c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.02 1.47 1.5 3.16 3.23 6.89 3.23 4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.02C13.92 19.23 12.23 17.5 8.5 17.5Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case "Node.js":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            d="M16 3L27.5 9.6V22.4L16 29L4.5 22.4V9.6L16 3Z"
            fill="#5FA04E"
          />
          <path
            d="M16 7.5L23.5 11.8V20.2L16 24.5L8.5 20.2V11.8L16 7.5Z"
            fill="#FFFFFF"
            fillOpacity="0.18"
          />
          <circle cx="16" cy="16" r="3.5" fill="#FFFFFF" />
        </svg>
      );

    case "Firebase":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M7.5 23.5L11.2 4.8c.2-.9 1.4-1.1 1.8-.3L16 10.2 7.5 23.5Z" fill="#FFA000" />
          <path d="M7.5 23.5L16 10.2l3.8-4.4c.6-.7 1.7-.4 1.9.5L24.5 23.5 16 28.2l-8.5-4.7Z" fill="#FFCA28" />
          <path d="M7.5 23.5L18.4 13l6.1 10.5L16 28.2l-8.5-4.7Z" fill="#F57C00" />
        </svg>
      );

    case "Vercel":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="14" fill="#0A0F1C" />
          <path d="M16 8.5L23.8 22H8.2L16 8.5Z" fill="#FFFFFF" />
        </svg>
      );

    case "GitHub":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16 3.5C9.1 3.5 3.5 9.1 3.5 16c0 5.5 3.6 10.2 8.6 11.8.6.1.8-.3.8-.6v-2.2c-3.5.8-4.2-1.5-4.2-1.5-.6-1.4-1.4-1.8-1.4-1.8-1.1-.8.1-.8.1-.8 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.8-.3-5.7-1.4-5.7-6.2 0-1.4.5-2.5 1.3-3.4-.1-.3-.6-1.6.1-3.3 0 0 1.1-.3 3.5 1.3 1-.3 2.1-.4 3.2-.4 1.1 0 2.2.1 3.2.4 2.4-1.6 3.5-1.3 3.5-1.3.7 1.7.2 3 .1 3.3.8.9 1.3 2 1.3 3.4 0 4.8-2.9 5.9-5.7 6.2.4.4.8 1.1.8 2.3v3.4c0 .3.2.7.8.6 5-1.6 8.6-6.3 8.6-11.8C28.5 9.1 22.9 3.5 16 3.5Z"
            fill="currentColor"
          />
        </svg>
      );

    case "Figma":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M12 4.5h4v7.5h-4a3.75 3.75 0 1 1 0-7.5Z" fill="#F24E1E" />
          <path d="M16 4.5h4a3.75 3.75 0 1 1 0 7.5h-4v-7.5Z" fill="#FF7262" />
          <path d="M12 12h4v7.5h-4a3.75 3.75 0 1 1 0-7.5Z" fill="#A259FF" />
          <circle cx="19.75" cy="15.75" r="3.75" fill="#1ABCFE" />
          <path d="M12 19.5h4v3.75a3.75 3.75 0 1 1-4-3.75Z" fill="#0ACF83" />
        </svg>
      );

    case "Shopify":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M23.8 8.8s-.2-.2-.5-.2h-2.1c-.2-1.8-1.6-3.1-3.3-3.1-.3 0-.6 0-.9.2-.6-.7-1.4-1-2.1-1-2.1 0-3.2 2.4-3.6 3.9H8.7c-.4 0-.7.3-.8.7L5.5 25.5c-.1.5.3 1 .8 1h17.9c.5 0 .9-.4.8-.9L23.8 8.8Z" fill="#95BF47" />
          <path d="M19 8.6h-5.8c.3-1.2 1.1-2.5 2.4-2.5.4 0 .8.2 1.1.5-.8.4-1.3 1.2-1.5 2h3.8Zm-2.9 10.6c-.4-.3-.9-.5-1.5-.6-.8-.2-1.1-.4-1.1-.8 0-.4.4-.7 1.1-.7.7 0 1.4.2 1.9.4l.7-2c-.6-.3-1.5-.5-2.6-.5-2.2 0-3.7 1.2-3.7 3 0 1.4 1 2.2 2.4 2.6.9.3 1.2.5 1.2.9 0 .5-.5.8-1.2.8-.9 0-1.8-.3-2.4-.7l-.7 2.1c.7.4 1.8.7 2.9.7 2.3 0 3.9-1.1 3.9-3.1 0-1-.5-1.7-1.9-2.1Z" fill="#FFFFFF" />
        </svg>
      );

    case "WordPress":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#21759B" />
          <path
            d="M6.4 16c0 4 2.3 7.5 5.6 9.1L7.3 12.1c-.6 1.2-.9 2.5-.9 3.9Zm18.2-.4c0-1.3-.5-2.3-.9-3-.5-.9-1-1.6-1-2.5 0-1 .7-1.9 1.7-1.9.1 0 .2 0 .3.1A9.5 9.5 0 0 0 16 6.4c-4.2 0-7.8 2.7-9.1 6.4h.6c1.1 0 2.9-.1 2.9-.1.6 0 .7.8.1.9 0 0-.6.1-1.3.1l4.1 12.1 2.4-7.3-1.7-4.8c-.6 0-1.2-.1-1.2-.1-.6 0-.5-.9.1-.9 0 0 1.8.1 2.8.1 1.1 0 2.9-.1 2.9-.1.6 0 .7.8.1.9 0 0-.6.1-1.3.1l4 12 1.1-3.7c.5-1.6.9-2.9.9-4.1Zm-8.4 2-3.4 9.9a9.6 9.6 0 0 0 5.9-.2l-2.5-9.7Zm8.4-4.9c.1.7.2 1.4.2 2.2 0 1.8-.3 3.8-1.3 6.3l-2.8 8.1a9.6 9.6 0 0 0 3.9-16.6Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case "WooCommerce":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="6" width="26" height="17" rx="5" fill="#7F54B3" />
          <path d="M16 23l5 4.5-1.2-4.5H16Z" fill="#7F54B3" />
          <path
            d="M7.5 11.5l1.6 6.5 1.8-4.6 1.8 4.6 1.6-6.5M17.5 12.8a2.3 2.3 0 1 0 0 4.4 2.3 2.3 0 1 0 0-4.4Zm5.8 0a2.3 2.3 0 1 0 0 4.4 2.3 2.3 0 1 0 0-4.4Z"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );

    case "Google Analytics":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="20" y="5" width="5.5" height="22" rx="2.75" fill="#F9AB00" />
          <rect x="13.2" y="13" width="5.5" height="14" rx="2.75" fill="#E37400" />
          <circle cx="9.2" cy="24.2" r="2.8" fill="#E37400" />
        </svg>
      );

    case "Google Ads":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <path d="M19.8 6.3l6.8 11.8a3.1 3.1 0 0 1-5.4 3.1L14.4 9.4a3.1 3.1 0 1 1 5.4-3.1Z" fill="#4285F4" />
          <path d="M14.4 9.4L7.6 21.2a3.1 3.1 0 1 0 5.4 3.1l6.8-11.8a3.1 3.1 0 1 0-5.4-3.1Z" fill="#FBBC04" />
          <circle cx="10.3" cy="22.7" r="3.1" fill="#34A853" />
        </svg>
      );

    case "Meta Ads":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true" fill="none">
          <path
            d="M4.5 18.8c0-4.3 2.7-8.8 6-8.8 2.6 0 4.3 2.2 5.5 4.4 1.2-2.2 2.9-4.4 5.5-4.4 3.3 0 6 4.5 6 8.8 0 3.1-1.6 5.2-4 5.2-2.5 0-4.5-2.6-7.5-7.4-3 4.8-5 7.4-7.5 7.4-2.4 0-4-2.1-4-5.2Z"
            stroke="#0668E1"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "Search Console":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="4" y="5" width="24" height="22" rx="4" fill="#4285F4" fillOpacity="0.16" />
          <rect x="8" y="16" width="3.5" height="7" rx="1.2" fill="#4285F4" />
          <rect x="13.5" y="12" width="3.5" height="11" rx="1.2" fill="#34A853" />
          <rect x="19" y="9" width="3.5" height="14" rx="1.2" fill="#FBBC04" />
          <circle cx="23.5" cy="19.5" r="3.5" stroke="#0B4DA2" strokeWidth="2" fill="#FFFFFF" />
        </svg>
      );

    case "Semrush / Ahrefs":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <circle cx="16" cy="16" r="12.5" fill="#FF642D" fillOpacity="0.14" />
          <path
            d="M17.5 6.5c-5.5 0-9.5 4-9.5 9.2 0 4.6 3.5 8.8 8.7 8.8 4.4 0 7.8-2.9 7.8-6.8 0-3.2-2.4-5.7-5.6-5.7-2.6 0-4.5 1.8-4.5 4.2 0 1.9 1.5 3.3 3.4 3.3 1.5 0 2.5-.9 2.5-2.1"
            stroke="#FF642D"
            strokeWidth="2.6"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      );

    case "Adobe Photoshop":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#001E36" />
          <text x="16" y="21" textAnchor="middle" fill="#31A8FF" fontSize="13" fontWeight="700" fontFamily="sans-serif">
            Ps
          </text>
        </svg>
      );

    case "Adobe Illustrator":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#330000" />
          <text x="16" y="21" textAnchor="middle" fill="#FF9A00" fontSize="13" fontWeight="700" fontFamily="sans-serif">
            Ai
          </text>
        </svg>
      );

    case "Adobe Premiere":
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="6" fill="#00005B" />
          <text x="16" y="21" textAnchor="middle" fill="#9999FF" fontSize="13" fontWeight="700" fontFamily="sans-serif">
            Pr
          </text>
        </svg>
      );

    default:
      return (
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0B4DA2] text-[10px] font-bold text-white">
          {name.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}

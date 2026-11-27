"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { useSound } from "@/hooks/useSound";

export function FloatingWhatsApp() {
  const [hovered, setHovered] = useState(false);
  const { playClick } = useSound();

  return (
    <div className="fixed right-4 bottom-5 sm:right-6 sm:bottom-6 z-[88] flex items-center gap-3">
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="hidden sm:block rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] shadow-xl"
          >
            Chat on WhatsApp · {siteConfig.whatsappNumber}
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={`${siteConfig.whatsappUrl}?text=${encodeURIComponent(
          "Hi ADD Creatives! I'd love to discuss a new project."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onClick={() => playClick()}
        aria-label="Chat with ADD Creatives on WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#0B4DA2] text-white shadow-[0_14px_34px_-6px_rgba(11,77,162,0.65)] hover:bg-[#163E73] transition-colors"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#5B7FC0] opacity-35 animate-ping [animation-duration:2.8s]"
        />
        <MessageCircle className="relative z-10 h-6 w-6" />
      </a>
    </div>
  );
}

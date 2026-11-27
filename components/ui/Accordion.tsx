"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useSound } from "@/hooks/useSound";

export interface AccordionItemData {
  question: string;
  answer: string;
  category?: string;
}

interface AccordionProps {
  items: AccordionItemData[];
  className?: string;
}

export function Accordion({ items, className }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { playClick } = useSound();

  return (
    <div className={cn("divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]", className)}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-5 sm:py-6">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                playClick();
                setOpenIndex(isOpen ? null : idx);
              }}
              className="group flex w-full items-start justify-between gap-6 text-left cursor-pointer"
            >
              <div className="space-y-1">
                {item.category && (
                  <span className="block font-[family-name:var(--font-mono)] text-[11px] font-medium uppercase tracking-[0.14em] text-[#0B4DA2] dark:text-[#85A3D6]">
                    {item.category}
                  </span>
                )}
                <span className="block font-[family-name:var(--font-display)] text-lg sm:text-xl font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[#0B4DA2] dark:group-hover:text-[#85A3D6] transition-colors">
                  {item.question}
                </span>
              </div>
              <span
                aria-hidden="true"
                className={cn(
                  "relative mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                  isOpen
                    ? "border-[#0B4DA2] bg-[#0B4DA2] text-white"
                    : "border-[var(--border-strong)] bg-[var(--bg-secondary)] text-[var(--text-primary)] group-hover:border-[#0B4DA2]"
                )}
              >
                <span className="block h-[1.5px] w-3.5 bg-current" />
                <motion.span
                  animate={{ rotate: isOpen ? 90 : 0, opacity: isOpen ? 0 : 1 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute h-3.5 w-[1.5px] bg-current"
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pt-3 pr-12 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

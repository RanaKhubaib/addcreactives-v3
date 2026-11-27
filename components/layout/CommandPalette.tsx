"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import {
  ArrowRight,
  Compass,
  FileText,
  Layers,
  MessageCircle,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site-config";
import { useSound } from "@/hooks/useSound";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const { playClick } = useSound();
  const [search, setSearch] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const navigate = (href: string, external = false) => {
    playClick();
    onOpenChange(false);
    setSearch("");
    if (external) {
      window.open(href, "_blank", "noopener,noreferrer");
    } else {
      router.push(href);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command menu"
      className="fixed inset-0 z-[150] flex items-start justify-center bg-[#0A0F1C]/65 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={() => onOpenChange(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl overflow-hidden rounded-[22px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-[0_32px_80px_-16px_rgba(10,15,28,0.55)]"
      >
        <Command label="Command Menu" className="w-full">
          <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
            <Search className="h-4 w-4 shrink-0 text-[#0B4DA2] dark:text-[#85A3D6]" />
            <Command.Input
              autoFocus
              value={search}
              onValueChange={setSearch}
              placeholder="Jump to services, pages, or contact..."
              className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Close command palette"
              className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <Command.List className="max-h-[380px] overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center text-sm text-[var(--text-muted)]">
              No matching pages or services found.
            </Command.Empty>

            <Command.Group
              heading="Pages"
              className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]"
            >
              {[
                { label: "Home", href: "/", icon: Compass },
                { label: "Services Overview", href: "/services", icon: Layers },
                { label: "Illustrative Case Studies", href: "/case-studies", icon: Sparkles },
                { label: "About ADD Creatives", href: "/about", icon: Compass },
                { label: "Insights & Blog", href: "/blog", icon: FileText },
                { label: "Start a Project / Contact", href: "/contact", icon: ArrowRight },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Command.Item
                    key={item.href}
                    value={item.label}
                    onSelect={() => navigate(item.href)}
                    className="mt-1 flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] aria-selected:bg-[#0B4DA2] aria-selected:text-white cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 opacity-75" />
                      {item.label}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                  </Command.Item>
                );
              })}
            </Command.Group>

            <Command.Group
              heading="Services"
              className="mt-2 px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]"
            >
              {services.map((svc) => (
                <Command.Item
                  key={svc.slug}
                  value={`${svc.title} ${svc.categoryLabel}`}
                  onSelect={() => navigate(`/services/${svc.slug}`)}
                  className="mt-1 flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-[var(--text-primary)] aria-selected:bg-[#0B4DA2] aria-selected:text-white cursor-pointer"
                >
                  <span className="flex items-center gap-2.5">
                    <span className="font-[family-name:var(--font-mono)] text-xs opacity-60">
                      {svc.number}
                    </span>
                    {svc.title}
                  </span>
                  <span className="text-xs opacity-60">{svc.categoryLabel}</span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group
              heading="Direct Actions"
              className="mt-2 px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]"
            >
              <Command.Item
                value="Chat on WhatsApp"
                onSelect={() => navigate(siteConfig.whatsappUrl, true)}
                className="mt-1 flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] aria-selected:bg-[#0B4DA2] aria-selected:text-white cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 opacity-75" />
                  Chat on WhatsApp ({siteConfig.whatsappNumber})
                </span>
                <span className="text-xs opacity-65">External</span>
              </Command.Item>
            </Command.Group>
          </Command.List>

          <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 text-[11px] text-[var(--text-muted)]">
            <span>Use ↑ ↓ arrows and Enter to navigate</span>
            <span>ESC to close</span>
          </div>
        </Command>
      </div>
    </div>
  );
}

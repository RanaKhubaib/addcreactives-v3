import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { DiagonalStripes } from "@/components/effects/DiagonalStripes";
import { Reveal } from "@/components/effects/Reveal";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site-config";

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0A0F1C] via-[#11284B] to-[#163E73] py-20 sm:py-28 text-white">
      {/* Animated Diagonal Letterhead Stripes */}
      <DiagonalStripes
        variant="inverted"
        className="absolute inset-0 opacity-35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#0B4DA2]/35 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-10">
        <Reveal className="max-w-4xl">
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.18em] text-[#85A3D6] mb-5">
            Ready When You Are · {siteConfig.workingHours}
          </p>

          <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-[4rem] font-extrabold tracking-[-0.025em] leading-[1.06] text-white">
            Let&apos;s make something worth choosing.
          </h2>

          <p className="mt-6 max-w-2xl text-base sm:text-xl leading-relaxed text-[#B8C7E0]">
            Tell us what you are building or trying to scale. We will respond with honest advice,
            clear scope options, and zero pushy agency theatrics.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/contact" variant="primary" size="lg" magnetic>
              Start a project
              <ArrowUpRight className="h-4 w-4" />
            </Button>

            <Button
              href={siteConfig.whatsappUrl}
              external
              variant="outline"
              size="lg"
              className="border-white/25 text-white hover:border-[#0B4DA2]"
              magnetic
            >
              <MessageCircle className="h-4 w-4 text-[#85A3D6]" />
              WhatsApp {siteConfig.whatsappNumber}
            </Button>
          </div>
        </Reveal>

        {/* Live Contact Strip */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 border-t border-white/15 pt-8 text-sm">
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-[#5B7FC0]/50 transition-colors"
          >
            <Mail className="h-5 w-5 shrink-0 text-[#85A3D6]" />
            <div>
              <span className="block text-xs text-[#8396B8]">Email</span>
              <span className="font-semibold text-white">{siteConfig.email}</span>
            </div>
          </a>

          <a
            href={siteConfig.phoneHref}
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-[#5B7FC0]/50 transition-colors"
          >
            <Phone className="h-5 w-5 shrink-0 text-[#85A3D6]" />
            <div>
              <span className="block text-xs text-[#8396B8]">Phone</span>
              <span className="font-semibold text-white">{siteConfig.phone}</span>
            </div>
          </a>

          <a
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-[#5B7FC0]/50 transition-colors"
          >
            <MessageCircle className="h-5 w-5 shrink-0 text-[#85A3D6]" />
            <div>
              <span className="block text-xs text-[#8396B8]">WhatsApp Direct</span>
              <span className="font-semibold text-white">{siteConfig.whatsappNumber}</span>
            </div>
          </a>

          <a
            href={siteConfig.address.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 hover:border-[#5B7FC0]/50 transition-colors"
          >
            <MapPin className="h-5 w-5 shrink-0 text-[#85A3D6]" />
            <div>
              <span className="block text-xs text-[#8396B8]">Studio</span>
              <span className="font-semibold text-white">PIA Main Blvd, Lahore 54000</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}

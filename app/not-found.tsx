import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { DiagonalStripes } from "@/components/effects/DiagonalStripes";
import { NotFoundGame } from "@/components/sections/NotFoundGame";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <Section surface="primary" spacing="regular" className="relative overflow-hidden">
      <DiagonalStripes
        variant="accent"
        className="absolute top-0 right-0 h-56 w-56 rounded-bl-[140px] opacity-45"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center space-y-6">
        <p className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-[0.2em] text-[#0B4DA2] dark:text-[#85A3D6]">
          Error 404 · Page Off the Grid
        </p>

        <h1 className="font-[family-name:var(--font-display)] text-5xl sm:text-7xl font-extrabold tracking-tighter">
          Lost between pixels?
        </h1>

        <p className="mx-auto max-w-lg text-sm sm:text-base text-[var(--text-secondary)]">
          This route does not exist—but while you are here, clear out a few clutter blocks with our
          404 mini-game or jump straight back into ADD Creatives.
        </p>

        <div className="py-2">
          <NotFoundGame />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button href="/" variant="primary" size="md" magnetic>
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
          <Link
            href="/services"
            className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-strong)] px-6 text-sm font-semibold hover:border-[#0B4DA2] transition-colors"
          >
            <Compass className="h-4 w-4 text-[#0B4DA2] dark:text-[#85A3D6]" />
            Explore Services
          </Link>
        </div>
      </div>
    </Section>
  );
}

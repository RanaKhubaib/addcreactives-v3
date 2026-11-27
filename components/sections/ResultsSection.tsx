import { Reveal } from "@/components/effects/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Badge } from "@/components/ui/Badge";
import { Heading } from "@/components/ui/Heading";
import { MiniChart } from "@/components/ui/MiniChart";
import { Section } from "@/components/ui/Section";
import { siteConfig } from "@/data/site-config";
import { agencyStats } from "@/data/stats";

export function ResultsSection() {
  if (!siteConfig.flags.SHOW_STATS) {
    return null;
  }

  return (
    <Section id="results" surface="secondary" spacing="regular">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <Heading
          eyebrow="Agency Snapshot"
          title="Benchmarks built for steady, measurable momentum."
          description="Sample studio metrics structured cleanly in /data/stats.ts so verified numbers can be plugged in or hidden anytime via config flags."
        />
        <Badge variant="subtle" className="self-start lg:self-auto">
          Sample placeholders · Verify in /data/stats.ts
        </Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {agencyStats.map((stat, idx) => (
          <Reveal key={stat.id} delay={idx * 0.06}>
            <div className="flex h-full flex-col justify-between rounded-[24px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 shadow-[0_14px_32px_-14px_rgba(22,62,115,0.08)]">
              <div>
                <p className="font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {stat.label}
                </p>
                <div className="mt-3 font-[family-name:var(--font-display)] text-4xl sm:text-[2.75rem] font-extrabold tracking-tight text-[#0B4DA2] dark:text-[#85A3D6]">
                  <AnimatedCounter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </div>
              </div>

              <div className="mt-5">
                <MiniChart values={stat.sparkline} className="w-full h-12" />
                <p className="mt-2.5 text-[11px] leading-snug text-[var(--text-muted)]">
                  {stat.note}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

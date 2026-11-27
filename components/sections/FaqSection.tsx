import { ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { homeFaqs } from "@/data/faq";
import { siteConfig } from "@/data/site-config";

export function FaqSection() {
  return (
    <Section id="faq" surface="secondary" spacing="regular">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <Heading
            eyebrow="Questions Answered"
            title="Clarity before commitment."
            description="Straight answers about how we scope projects, handle code & ad ownership, and collaborate from Lahore with global founders."
          />

          {/* Side "Still curious? Ask us on WhatsApp" Card */}
          <div className="rounded-[24px] border border-[#0B4DA2]/25 bg-gradient-to-br from-[#163E73] to-[#0A0F1C] p-6 sm:p-7 text-white shadow-xl">
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.14em] text-[#85A3D6]">
              Direct Line
            </p>
            <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold">
              Still curious? Ask us on WhatsApp.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B8C7E0]">
              Have a quick question about timeline, Shopify vs. custom Next.js, or ad budgets? Drop
              us a voice note or message—no sales pitch required.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={siteConfig.whatsappUrl} external variant="primary" size="md" magnetic>
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </Button>
              <a
                href={siteConfig.phoneHref}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-4 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <Phone className="h-4 w-4 text-[#85A3D6]" />
                {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Accordion items={homeFaqs} />
        </div>
      </div>
    </Section>
  );
}

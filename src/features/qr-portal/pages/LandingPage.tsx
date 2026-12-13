import { useEffect } from "react";
import { IdCard, ClipboardList, CheckCircle2 } from "lucide-react";
import { Header } from "@/features/qr-portal/components/layout/Header";
import { PageTransition } from "@/features/qr-portal/components/layout/PageTransition";
import { PolymerBackground } from "@/features/qr-portal/components/landing/PolymerBackground";
import { HeroSection } from "@/features/qr-portal/components/landing/HeroSection";
import { SelectionCard } from "@/features/qr-portal/components/landing/SelectionCard";
import { LandingFooter } from "@/features/qr-portal/components/landing/LandingFooter";
import { SITE_CONFIG } from "@/features/qr-portal/config/siteConfig";

const CAPABILITIES = [
  "Recycled Polymer Granules",
  "Customized PP Compounds",
  "Industrial, Automotive & Packaging",
];

export function LandingPage() {
  useEffect(() => {
    document.title = "Qlumix — Digital Business & Exhibition Portal";
  }, []);

  return (
    <div className="qr-portal-root flex min-h-dvh flex-col bg-[#FFFFFF] text-[#182B3D]">
      <Header />

      <main className="relative flex-1 overflow-hidden">
        <PolymerBackground />

        <PageTransition className="relative mx-auto max-w-5xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
          <HeroSection />

          <section aria-label="Portal Options" className="mt-2">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
              <SelectionCard
                to={SITE_CONFIG.routes.businessCard}
                title={SITE_CONFIG.landing.cards.businessCard.title}
                description={SITE_CONFIG.landing.cards.businessCard.description}
                ctaLabel={SITE_CONFIG.landing.cards.businessCard.cta}
                icon={IdCard}
                variant="navy"
                badgeText="Executive Card"
                index={0}
              />

              <SelectionCard
                to={SITE_CONFIG.routes.exhibitionRegistration}
                title={SITE_CONFIG.landing.cards.exhibitionRegistration.title}
                description={SITE_CONFIG.landing.cards.exhibitionRegistration.description}
                ctaLabel={SITE_CONFIG.landing.cards.exhibitionRegistration.cta}
                icon={ClipboardList}
                variant="light"
                badgeText="Visitor Portal"
                index={1}
              />
            </div>
          </section>

          <section
            aria-label="Core Engineering Focus"
            className="mt-8 rounded-xl border border-[#DCE3EA] bg-[#F7F9FC]/90 px-4 py-3.5 sm:mt-10 sm:px-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              {CAPABILITIES.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs font-medium text-[#182B3D] sm:text-[13px]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#3A9D78]" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>
        </PageTransition>
      </main>

      <LandingFooter />
    </div>
  );
}

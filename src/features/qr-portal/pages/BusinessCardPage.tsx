import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Layers, ShieldCheck, ChevronRight } from "lucide-react";
import { Header } from "@/features/qr-portal/components/layout/Header";
import { Footer } from "@/features/qr-portal/components/layout/Footer";
import { PageTransition } from "@/features/qr-portal/components/layout/PageTransition";
import { CompanyHeader } from "@/features/qr-portal/components/business-card/CompanyHeader";
import { ExecutiveProfile } from "@/features/qr-portal/components/business-card/ExecutiveProfile";
import { BusinessDescription } from "@/features/qr-portal/components/business-card/BusinessDescription";
import { ContactActions } from "@/features/qr-portal/components/business-card/ContactActions";
import { ContactInformation } from "@/features/qr-portal/components/business-card/ContactInformation";
import { AddressSection } from "@/features/qr-portal/components/business-card/AddressSection";
import { SocialLinks } from "@/features/qr-portal/components/business-card/SocialLinks";
import {
  BusinessCardViewToggle,
  type CardViewMode,
} from "@/features/qr-portal/components/business-card/BusinessCardViewToggle";
import { ShareBusinessCard } from "@/features/qr-portal/components/business-card/ShareBusinessCard";
import { BUSINESS_PROFILE } from "@/features/qr-portal/config/businessProfile";

export function BusinessCardPage() {
  const [viewMode, setViewMode] = useState<CardViewMode>("standard");
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    document.title = `${BUSINESS_PROFILE.contactPerson} — ${BUSINESS_PROFILE.companyName} Digital Business Card`;
  }, []);

  return (
    <div className="qr-portal-root flex min-h-dvh flex-col bg-[#F7F9FC] text-[#182B3D]">
      <Header
        showBackToHome
        descriptor="DIGITAL BUSINESS CARD"
        rightSlot={<ShareBusinessCard compact />}
      />

      <main className="flex-1 py-5 sm:py-8 lg:py-10">
        <PageTransition className="mx-auto max-w-3xl px-4 sm:px-6">
          {/* View Toggle Toolbar */}
          <div className="mb-4 flex flex-col gap-3 sm:mb-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-accent text-xs font-semibold tracking-[0.12em] text-[#6D91AD] uppercase">
              Digital Business Card
            </p>
            <BusinessCardViewToggle mode={viewMode} onChange={setViewMode} />
          </div>

          {/* Primary Business Card Container */}
          <article className="overflow-hidden rounded-2xl border border-[#DCE3EA] bg-[#FFFFFF] shadow-[0_14px_38px_-18px_rgba(16,43,76,0.18)]">
            <CompanyHeader />

            <div className="space-y-6 p-5 sm:space-y-7 sm:p-8">
              <ExecutiveProfile />

              <BusinessDescription />

              <ContactActions />

              <AnimatePresence mode="wait" initial={false}>
                {viewMode === "standard" ? (
                  <motion.div
                    key="standard-view"
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] p-4 sm:p-5"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="space-y-1">
                        <p className="text-xs font-semibold tracking-wider text-[#6D91AD] uppercase">
                          Quick Details
                        </p>
                        <p className="text-sm font-medium text-[#182B3D]">
                          {BUSINESS_PROFILE.phonePrimary} • {BUSINESS_PROFILE.email}
                        </p>
                        <p className="text-xs text-[#718096]">
                          {BUSINESS_PROFILE.address.city}, {BUSINESS_PROFILE.address.state},{" "}
                          {BUSINESS_PROFILE.address.country}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setViewMode("expanded")}
                        className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#286B9A]/40 bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#164B78] transition-colors hover:border-[#286B9A] hover:bg-[#EAF2F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] focus-visible:ring-offset-2 sm:text-sm"
                      >
                        <span>View Full Details</span>
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="expanded-view"
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-7 border-t border-[#EDF1F5] pt-6"
                  >
                    <ContactInformation showSecondaryPhone />

                    <AddressSection />

                    <SocialLinks />

                    {/* Additional Business Information */}
                    <section aria-labelledby="business-capabilities-heading" className="space-y-3">
                      <h3
                        id="business-capabilities-heading"
                        className="font-accent text-xs font-semibold tracking-[0.12em] text-[#6D91AD] uppercase"
                      >
                        Polymer Capabilities &amp; Standards
                      </h3>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] p-4">
                          <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-[#102B4C]">
                            <Layers className="h-4 w-4 text-[#164B78]" aria-hidden="true" />
                            <span>Core Material Portfolio</span>
                          </div>
                          <ul className="space-y-1.5 text-xs leading-relaxed text-[#182B3D]">
                            {BUSINESS_PROFILE.specializations.map((spec) => (
                              <li key={spec} className="flex items-start gap-2">
                                <span
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#164B78]"
                                  aria-hidden="true"
                                />
                                <span>{spec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="rounded-xl border border-[#DCE3EA] bg-[#E9F5EF]/60 p-4">
                          <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-[#102B4C]">
                            <ShieldCheck className="h-4 w-4 text-[#3A9D78]" aria-hidden="true" />
                            <span>Quality &amp; Sustainability</span>
                          </div>
                          <ul className="space-y-1.5 text-xs leading-relaxed text-[#182B3D]">
                            {BUSINESS_PROFILE.certifications.map((cert) => (
                              <li key={cert} className="flex items-start gap-2">
                                <span
                                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3A9D78]"
                                  aria-hidden="true"
                                />
                                <span>{cert}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </section>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </article>
        </PageTransition>
      </main>

      <Footer />
    </div>
  );
}

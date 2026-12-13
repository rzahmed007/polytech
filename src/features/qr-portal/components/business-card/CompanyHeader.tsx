import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { BUSINESS_PROFILE } from "@/features/qr-portal/config/businessProfile";

export function CompanyHeader() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-t-2xl border-b border-[#DCE3EA] bg-gradient-to-br from-[#102B4C] to-[#0A1D33] px-5 py-6 text-[#FFFFFF] sm:px-8 sm:py-7"
    >
      {/* Subtle geometric accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#286B9A]/20 blur-2xl"
      />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <img
            src={BUSINESS_PROFILE.logoLight}
            alt={`${BUSINESS_PROFILE.companyName} official logo`}
            width={134}
            height={50}
            className="h-10 w-auto shrink-0 self-start object-contain sm:h-12 sm:self-center"
          />

          <div className="min-w-0 sm:border-l sm:border-[#286B9A]/50 sm:pl-5">
            <div className="flex items-center gap-2">
              <h1 className="font-display text-xl font-bold tracking-tight text-[#FFFFFF] sm:text-2xl">
                {BUSINESS_PROFILE.companyName}
              </h1>
              <span className="rounded-md border border-[#286B9A] bg-[#164B78]/60 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#EAF2F9] uppercase">
                {BUSINESS_PROFILE.legalEntity}
              </span>
            </div>
            <p className="mt-1 text-xs leading-snug font-medium text-[#DCE3EA] sm:text-sm">
              {BUSINESS_PROFILE.tagline}
            </p>
          </div>
        </div>

        <div className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#3A9D78]/40 bg-[#E9F5EF] px-3 py-1 text-xs font-semibold text-[#3A9D78]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Verified Corporate Card</span>
        </div>
      </div>
    </motion.div>
  );
}

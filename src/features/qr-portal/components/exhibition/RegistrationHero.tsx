import { motion, useReducedMotion } from "framer-motion";
import { ClipboardList, Leaf } from "lucide-react";
import { BUSINESS_PROFILE } from "@/features/qr-portal/config/businessProfile";
import { SITE_CONFIG } from "@/features/qr-portal/config/siteConfig";

export function RegistrationHero() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      className="text-center"
    >
      <div className="mx-auto mb-5 flex w-fit items-center justify-center">
        <img
          src={BUSINESS_PROFILE.logo}
          alt={`${BUSINESS_PROFILE.companyName} logo`}
          width={140}
          height={52}
          className="h-11 w-auto object-contain sm:h-12"
        />
      </div>

      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#DCE3EA] bg-[#EAF2F9] text-[#164B78]">
        <ClipboardList className="h-7 w-7" aria-hidden="true" />
      </div>

      <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#DCE3EA] bg-[#E9F5EF] px-3 py-1 text-xs font-semibold text-[#3A9D78]">
        <Leaf className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Official Exhibition Portal</span>
      </div>

      <h1 className="font-display text-2xl font-bold tracking-tight text-[#102B4C] sm:text-3xl">
        {SITE_CONFIG.exhibition.heading}
      </h1>

      <p className="mt-2 font-accent text-base font-semibold text-[#164B78] sm:text-lg">
        {SITE_CONFIG.exhibition.supportingHeading}
      </p>

      <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#718096] sm:text-[15px]">
        {SITE_CONFIG.exhibition.description}
      </p>
    </motion.div>
  );
}

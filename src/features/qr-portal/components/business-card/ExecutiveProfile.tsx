import { motion, useReducedMotion } from "framer-motion";
import { Award } from "lucide-react";
import { BUSINESS_PROFILE } from "@/features/qr-portal/config/businessProfile";

export function ExecutiveProfile() {
  const prefersReduced = useReducedMotion();

  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-[#DCE3EA] bg-[#EDF1F5] shadow-sm sm:h-28 sm:w-28"
      >
        <picture>
          <source srcSet="/qr-assets/leaders/mohsin-memon.webp" type="image/webp" />
          <img
            src={BUSINESS_PROFILE.profilePhoto}
            alt={`${BUSINESS_PROFILE.contactPerson}, ${BUSINESS_PROFILE.designation} at ${BUSINESS_PROFILE.companyName}`}
            width={112}
            height={112}
            className="h-full w-full object-cover object-top"
          />
        </picture>
      </motion.div>

      <div className="min-w-0">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF2F9] px-2.5 py-0.5 text-[11px] font-semibold text-[#164B78]">
          <Award className="h-3 w-3 shrink-0" aria-hidden="true" />
          <span>Leadership</span>
        </div>

        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#102B4C] sm:text-[1.75rem]">
          {BUSINESS_PROFILE.contactPerson}
        </h2>

        <p className="mt-0.5 font-accent text-sm font-semibold text-[#164B78] sm:text-base">
          {BUSINESS_PROFILE.designation}
        </p>

        <p className="mt-1 text-xs font-medium text-[#718096]">
          {BUSINESS_PROFILE.companyName} • {BUSINESS_PROFILE.address.city},{" "}
          {BUSINESS_PROFILE.address.country}
        </p>
      </div>
    </div>
  );
}

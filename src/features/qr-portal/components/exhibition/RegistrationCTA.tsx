import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowLeft, Info, ShieldCheck } from "lucide-react";
import {
  GOOGLE_FORM_URL,
  SITE_CONFIG,
  isGoogleFormConfigured,
} from "@/features/qr-portal/config/siteConfig";

export function RegistrationCTA() {
  const prefersReduced = useReducedMotion();
  const [showUnavailableNotice, setShowUnavailableNotice] = useState(false);

  const cleanPrimaryCta = SITE_CONFIG.exhibition.primaryCta.replace(/\s*→\s*$/, "");

  const handleContinue = () => {
    if (isGoogleFormConfigured(GOOGLE_FORM_URL)) {
      // Open in the same tab for a seamless mobile QR scan experience
      window.location.assign(GOOGLE_FORM_URL);
      return;
    }

    setShowUnavailableNotice(true);
  };

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: prefersReduced ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="mt-7 space-y-4"
    >
      <div className="rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] px-4 py-3.5 text-center">
        <p className="flex items-center justify-center gap-2 text-xs leading-relaxed text-[#718096] sm:text-[13px]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#3A9D78]" aria-hidden="true" />
          <span>{SITE_CONFIG.exhibition.helperNote}</span>
        </p>
      </div>

      {showUnavailableNotice ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24 }}
          className="flex items-start gap-3 rounded-xl border border-[#3A9D78]/40 bg-[#E9F5EF] px-4 py-3.5 text-left"
        >
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#3A9D78]" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-[#102B4C]">Registration Opening Soon</p>
            <p className="mt-0.5 text-sm leading-relaxed text-[#182B3D]">
              {SITE_CONFIG.exhibition.unconfiguredMessage}
            </p>
          </div>
        </motion.div>
      ) : null}

      <div className="flex flex-col gap-3 pt-1">
        <motion.button
          type="button"
          onClick={handleContinue}
          whileHover={prefersReduced ? undefined : { y: -1 }}
          whileTap={prefersReduced ? undefined : { scale: 0.99 }}
          className="group inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#102B4C] px-6 py-3.5 text-base font-semibold text-[#FFFFFF] shadow-[0_10px_24px_-12px_rgba(16,43,76,0.55)] transition-colors hover:bg-[#164B78] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] focus-visible:ring-offset-2"
        >
          <span>{cleanPrimaryCta}</span>
          <ArrowRight
            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </motion.button>

        <Link
          to={SITE_CONFIG.routes.home}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#DCE3EA] bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#102B4C] transition-colors hover:border-[#286B9A] hover:bg-[#EAF2F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] focus-visible:ring-offset-2"
        >
          <ArrowLeft className="h-4 w-4 shrink-0 text-[#164B78]" aria-hidden="true" />
          <span>{SITE_CONFIG.exhibition.secondaryCta}</span>
        </Link>
      </div>
    </motion.div>
  );
}

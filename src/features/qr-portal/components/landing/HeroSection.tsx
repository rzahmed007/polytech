import { motion, useReducedMotion } from "framer-motion";
import { Leaf } from "lucide-react";
import { SITE_CONFIG } from "@/features/qr-portal/config/siteConfig";

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section aria-labelledby="landing-hero-heading" className="relative pt-6 pb-6 sm:pt-10 sm:pb-8">
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl"
      >
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DCE3EA] bg-[#E9F5EF] px-3 py-1.5 text-xs font-semibold text-[#3A9D78]">
          <Leaf className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Sustainable Polymer Engineering</span>
        </div>

        <h1
          id="landing-hero-heading"
          className="font-display text-3xl leading-[1.15] font-bold tracking-tight text-[#102B4C] sm:text-4xl lg:text-[2.75rem]"
        >
          {SITE_CONFIG.landing.headline}
        </h1>

        <p className="mt-3.5 text-base leading-relaxed text-[#718096] sm:text-lg">
          {SITE_CONFIG.landing.supportingText}
        </p>
      </motion.div>
    </section>
  );
}

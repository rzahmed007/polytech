import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { BUSINESS_PROFILE } from "@/features/qr-portal/config/businessProfile";
import { SITE_CONFIG } from "@/features/qr-portal/config/siteConfig";

interface HeaderProps {
  showBackToHome?: boolean;
  rightSlot?: ReactNode;
  descriptor?: string;
}

export function Header({
  showBackToHome = false,
  rightSlot,
  descriptor = SITE_CONFIG.portalDescriptor,
}: HeaderProps) {
  const prefersReduced = useReducedMotion();

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE3EA] bg-[#FFFFFF]/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-[60px] max-w-5xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          {showBackToHome ? (
            <Link
              to={SITE_CONFIG.routes.home}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#DCE3EA] bg-[#F7F9FC] px-3 py-2 text-xs font-semibold text-[#102B4C] transition-colors hover:border-[#286B9A] hover:bg-[#EAF2F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] focus-visible:ring-offset-2 sm:text-sm"
              aria-label="Back to Home"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 text-[#164B78]" aria-hidden="true" />
              <span>Home</span>
            </Link>
          ) : null}

          <Link
            to={SITE_CONFIG.routes.home}
            className="group flex min-h-[44px] min-w-0 items-center gap-3 rounded-lg px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] focus-visible:ring-offset-2"
            aria-label={`${BUSINESS_PROFILE.companyName} Home`}
          >
            <motion.img
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
              src={BUSINESS_PROFILE.logo}
              alt={`${BUSINESS_PROFILE.companyName} logo`}
              width={108}
              height={40}
              className="h-8 w-auto shrink-0 object-contain sm:h-9"
            />
            {!showBackToHome ? (
              <div className="hidden border-l border-[#DCE3EA] pl-3 sm:block">
                <p className="font-accent text-[10px] font-semibold tracking-[0.14em] text-[#6D91AD] uppercase">
                  {descriptor}
                </p>
              </div>
            ) : null}
          </Link>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {!showBackToHome ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE3EA] bg-[#E9F5EF] px-2.5 py-1 text-[11px] font-semibold text-[#3A9D78] sm:hidden">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3A9D78]" aria-hidden="true" />
              Portal
            </span>
          ) : null}
          {rightSlot}
        </div>
      </div>

      {!showBackToHome ? (
        <div className="border-t border-[#EDF1F5] bg-[#F7F9FC] px-4 py-1.5 sm:hidden">
          <p className="text-center font-accent text-[10px] font-semibold tracking-[0.14em] text-[#6D91AD] uppercase">
            {descriptor}
          </p>
        </div>
      ) : null}
    </header>
  );
}

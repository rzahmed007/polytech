import type { ComponentType } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface SelectionCardProps {
  to: string;
  title: string;
  description: string;
  ctaLabel: string;
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  variant: "navy" | "light";
  badgeText?: string;
  index?: number;
}

export function SelectionCard({
  to,
  title,
  description,
  ctaLabel,
  icon: Icon,
  variant,
  badgeText,
  index = 0,
}: SelectionCardProps) {
  const prefersReduced = useReducedMotion();
  const isNavy = variant === "navy";
  const cleanCtaText = ctaLabel.replace(/\s*→\s*$/, "");

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.42,
        delay: prefersReduced ? 0 : 0.1 + index * 0.09,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <Link
        to={to}
        className={`group relative flex h-full min-h-[210px] w-full flex-col justify-between rounded-xl border p-6 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] focus-visible:ring-offset-2 active:scale-[0.99] sm:p-7 ${
          isNavy
            ? "border-[#286B9A]/60 bg-gradient-to-br from-[#102B4C] to-[#0A1D33] text-[#FFFFFF] shadow-[0_10px_30px_-14px_rgba(10,29,51,0.45)] hover:-translate-y-1 hover:border-[#6D91AD] hover:shadow-[0_18px_36px_-14px_rgba(10,29,51,0.55)]"
            : "border-[#DCE3EA] bg-[#FFFFFF] text-[#182B3D] shadow-[0_6px_24px_-12px_rgba(16,43,76,0.12)] hover:-translate-y-1 hover:border-[#286B9A] hover:shadow-[0_16px_34px_-14px_rgba(22,75,120,0.2)]"
        }`}
      >
        <div>
          <div className="mb-5 flex items-center justify-between gap-3">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-lg border transition-colors ${
                isNavy
                  ? "border-[#286B9A]/50 bg-[#164B78]/60 text-[#FFFFFF]"
                  : "border-[#DCE3EA] bg-[#EAF2F9] text-[#164B78] group-hover:border-[#286B9A]/40"
              }`}
            >
              <Icon className="h-6 w-6" aria-hidden={true} />
            </div>

            {badgeText ? (
              <span
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide ${
                  isNavy
                    ? "border border-[#286B9A]/50 bg-[#164B78]/40 text-[#EAF2F9]"
                    : "border border-[#DCE3EA] bg-[#F7F9FC] text-[#164B78]"
                }`}
              >
                {badgeText}
              </span>
            ) : null}
          </div>

          <h2
            className={`font-display text-xl font-bold tracking-tight sm:text-2xl ${
              isNavy ? "text-[#FFFFFF]" : "text-[#102B4C]"
            }`}
          >
            {title}
          </h2>

          <p
            className={`mt-2.5 text-sm leading-relaxed sm:text-[15px] ${
              isNavy ? "text-[#DCE3EA]" : "text-[#718096]"
            }`}
          >
            {description}
          </p>
        </div>

        <div
          className={`mt-6 flex min-h-[44px] items-center justify-between border-t pt-4 text-sm font-semibold ${
            isNavy ? "border-[#286B9A]/40 text-[#FFFFFF]" : "border-[#EDF1F5] text-[#164B78]"
          }`}
        >
          <span>{cleanCtaText}</span>
          <span
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-1 ${
              isNavy ? "bg-[#164B78] text-[#FFFFFF]" : "bg-[#EAF2F9] text-[#164B78]"
            }`}
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

import { motion, useReducedMotion } from "framer-motion";
import { Linkedin, Instagram, Facebook, ArrowUpRight } from "lucide-react";
import { BUSINESS_PROFILE } from "@/features/qr-portal/config/businessProfile";

const SOCIAL_CHANNELS = [
  {
    name: "LinkedIn",
    handle: "pcrpolymersllp",
    href: BUSINESS_PROFILE.socials.linkedin,
    icon: Linkedin,
  },
  {
    name: "Instagram",
    handle: "@qlumix_polymers",
    href: BUSINESS_PROFILE.socials.instagram,
    icon: Instagram,
  },
  {
    name: "Facebook",
    handle: "qlumixpolymers",
    href: BUSINESS_PROFILE.socials.facebook,
    icon: Facebook,
  },
];

export function SocialLinks() {
  const prefersReduced = useReducedMotion();

  return (
    <section aria-labelledby="social-links-heading" className="space-y-3">
      <h3
        id="social-links-heading"
        className="font-accent text-xs font-semibold tracking-[0.12em] text-[#6D91AD] uppercase"
      >
        Social Media
      </h3>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {SOCIAL_CHANNELS.map((social) => {
          const Icon = social.icon;
          return (
            <motion.a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReduced ? undefined : { y: -2 }}
              whileTap={prefersReduced ? undefined : { scale: 0.99 }}
              aria-label={`Follow Qlumix on ${social.name}`}
              className="group flex min-h-[52px] items-center justify-between gap-3 rounded-xl border border-[#DCE3EA] bg-[#FFFFFF] px-4 py-3 transition-colors hover:border-[#286B9A] hover:bg-[#EAF2F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] focus-visible:ring-offset-2"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F7F9FC] text-[#102B4C] transition-colors group-hover:bg-[#FFFFFF] group-hover:text-[#164B78]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#102B4C]">{social.name}</p>
                  <p className="truncate text-[11px] text-[#718096]">{social.handle}</p>
                </div>
              </div>

              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[#6D91AD] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#164B78]"
                aria-hidden="true"
              />
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}

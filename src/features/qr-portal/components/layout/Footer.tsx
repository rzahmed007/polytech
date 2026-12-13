import { ExternalLink } from "lucide-react";
import { BUSINESS_PROFILE } from "@/features/qr-portal/config/businessProfile";
import { SITE_CONFIG } from "@/features/qr-portal/config/siteConfig";

export function Footer() {
  return (
    <footer className="border-t border-[#DCE3EA] bg-[#F7F9FC] text-[#182B3D]">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <img
                src={BUSINESS_PROFILE.logo}
                alt={`${BUSINESS_PROFILE.companyName} logo`}
                width={86}
                height={32}
                loading="lazy"
                className="h-7 w-auto object-contain"
              />
              <span className="text-xs font-medium text-[#718096]">
                {BUSINESS_PROFILE.legalEntity}
              </span>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#718096]">
              {SITE_CONFIG.footer.shortDescription}
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <a
              href={BUSINESS_PROFILE.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#DCE3EA] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#164B78] transition-colors hover:border-[#286B9A] hover:bg-[#EAF2F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] focus-visible:ring-offset-2"
            >
              <span>qlumix.com</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <p className="text-[11px] text-[#718096]">{SITE_CONFIG.footer.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

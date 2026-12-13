import { Phone, MessageCircle, Globe } from "lucide-react";
import {
  BUSINESS_PROFILE,
  toTelHref,
  toWhatsAppHref,
} from "@/features/qr-portal/config/businessProfile";
import { DownloadVCard } from "@/features/qr-portal/components/business-card/DownloadVCard";
import { DownloadPDF } from "@/features/qr-portal/components/business-card/DownloadPDF";
import { ShareBusinessCard } from "@/features/qr-portal/components/business-card/ShareBusinessCard";

export function ContactActions() {
  const whatsappUrl = toWhatsAppHref(
    BUSINESS_PROFILE.whatsapp,
    `Hello ${BUSINESS_PROFILE.contactPerson}, I connected via the Qlumix Digital Business Card and would like to discuss polymer solutions.`,
  );

  return (
    <section aria-label="Quick contact actions" className="space-y-3">
      {/* Primary direct-reach actions */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <a
          href={toTelHref(BUSINESS_PROFILE.phonePrimary)}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#102B4C] px-4 py-3 text-sm font-semibold text-[#FFFFFF] shadow-sm transition-all duration-200 hover:bg-[#164B78] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] focus-visible:ring-offset-2 active:scale-[0.99]"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#3A9D78]/40 bg-[#E9F5EF] px-4 py-3 text-sm font-semibold text-[#102B4C] transition-all duration-200 hover:border-[#3A9D78] hover:bg-[#3A9D78] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3A9D78] focus-visible:ring-offset-2 active:scale-[0.99]"
        >
          <MessageCircle
            className="h-4 w-4 shrink-0 text-[#3A9D78] transition-colors group-hover:text-current"
            aria-hidden="true"
          />
          <span>WhatsApp</span>
        </a>

        <a
          href={BUSINESS_PROFILE.website}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#DCE3EA] bg-[#EAF2F9] px-4 py-3 text-sm font-semibold text-[#164B78] transition-all duration-200 hover:border-[#286B9A] hover:bg-[#164B78] hover:text-[#FFFFFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] focus-visible:ring-offset-2 active:scale-[0.99]"
        >
          <Globe className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Visit Website</span>
        </a>
      </div>

      {/* Save, PDF & Share actions */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <DownloadVCard variant="secondary" />
        <DownloadPDF />
        <ShareBusinessCard />
      </div>
    </section>
  );
}

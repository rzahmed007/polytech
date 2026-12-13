import { MapPin, ExternalLink } from "lucide-react";
import { BUSINESS_PROFILE } from "@/features/qr-portal/config/businessProfile";

export function AddressSection() {
  return (
    <section aria-labelledby="address-heading" className="space-y-3">
      <h3
        id="address-heading"
        className="font-accent text-xs font-semibold tracking-[0.12em] text-[#6D91AD] uppercase"
      >
        Plant &amp; Headquarters
      </h3>

      <div className="rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] p-4 sm:p-5">
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE3EA] bg-[#FFFFFF] text-[#164B78]">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#102B4C]">
              {BUSINESS_PROFILE.companyName} ({BUSINESS_PROFILE.legalEntity})
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#182B3D]">
              {BUSINESS_PROFILE.address.full}
            </p>

            <a
              href={BUSINESS_PROFILE.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#DCE3EA] bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#164B78] transition-colors hover:border-[#286B9A] hover:bg-[#EAF2F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] focus-visible:ring-offset-2 sm:text-sm"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Open in Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

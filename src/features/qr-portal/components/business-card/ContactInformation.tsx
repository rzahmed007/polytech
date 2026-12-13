import { Phone, MessageCircle, Mail, Globe, ExternalLink } from "lucide-react";
import {
  BUSINESS_PROFILE,
  toTelHref,
  toWhatsAppHref,
} from "@/features/qr-portal/config/businessProfile";

interface ContactInformationProps {
  showSecondaryPhone?: boolean;
}

export function ContactInformation({ showSecondaryPhone = true }: ContactInformationProps) {
  const items = [
    {
      label: "Primary Phone",
      value: BUSINESS_PROFILE.phonePrimary,
      href: toTelHref(BUSINESS_PROFILE.phonePrimary),
      icon: Phone,
      external: false,
      actionLabel: "Call",
    },
    ...(showSecondaryPhone
      ? [
          {
            label: "Secondary Phone",
            value: BUSINESS_PROFILE.phoneSecondary,
            href: toTelHref(BUSINESS_PROFILE.phoneSecondary),
            icon: Phone,
            external: false,
            actionLabel: "Call",
          },
        ]
      : []),
    {
      label: "WhatsApp",
      value: BUSINESS_PROFILE.whatsapp,
      href: toWhatsAppHref(BUSINESS_PROFILE.whatsapp),
      icon: MessageCircle,
      external: true,
      actionLabel: "Chat",
    },
    {
      label: "Official Email",
      value: BUSINESS_PROFILE.email,
      href: `mailto:${BUSINESS_PROFILE.email}`,
      icon: Mail,
      external: false,
      actionLabel: "Email",
    },
    {
      label: "Official Website",
      value: BUSINESS_PROFILE.website,
      href: BUSINESS_PROFILE.website,
      icon: Globe,
      external: true,
      actionLabel: "Visit",
    },
  ];

  return (
    <section aria-labelledby="contact-info-heading" className="space-y-3">
      <h3
        id="contact-info-heading"
        className="font-accent text-xs font-semibold tracking-[0.12em] text-[#6D91AD] uppercase"
      >
        Contact Information
      </h3>

      <div className="divide-y divide-[#EDF1F5] overflow-hidden rounded-xl border border-[#DCE3EA] bg-[#FFFFFF]">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="group flex min-h-[56px] items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-[#F7F9FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#164B78]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE3EA] bg-[#EAF2F9] text-[#164B78] transition-colors group-hover:border-[#286B9A]/40">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#718096]">{item.label}</p>
                  <p className="truncate text-sm font-semibold text-[#182B3D] group-hover:text-[#164B78]">
                    {item.value}
                  </p>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#DCE3EA] bg-[#F7F9FC] px-2.5 py-1 text-xs font-semibold text-[#164B78] transition-colors group-hover:border-[#286B9A] group-hover:bg-[#EAF2F9]">
                <span>{item.actionLabel}</span>
                {item.external ? <ExternalLink className="h-3 w-3" aria-hidden="true" /> : null}
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}

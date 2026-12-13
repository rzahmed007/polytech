import { useState } from "react";
import { UserPlus, Check } from "lucide-react";
import {
  BUSINESS_PROFILE,
  type BusinessProfileConfig,
} from "@/features/qr-portal/config/businessProfile";

function escapeVCard(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,");
}

export function buildVCardString(profile: BusinessProfileConfig): string {
  const nameParts = profile.contactPerson.trim().split(/\s+/);
  const firstName = nameParts[0] ?? "";
  const lastName = nameParts.slice(1).join(" ");

  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeVCard(lastName)};${escapeVCard(firstName)};;;`,
    `FN:${escapeVCard(profile.contactPerson)}`,
    `ORG:${escapeVCard(profile.companyName)};${escapeVCard(profile.legalEntity)}`,
    `TITLE:${escapeVCard(profile.designation)}`,
    `TEL;TYPE=CELL,VOICE:${profile.phonePrimary.replace(/[^\d+]/g, "")}`,
    `TEL;TYPE=WORK,VOICE:${profile.phoneSecondary.replace(/[^\d+]/g, "")}`,
    `EMAIL;TYPE=WORK,INTERNET:${profile.email}`,
    `URL:${profile.website}`,
    `ADR;TYPE=WORK:;;${escapeVCard(profile.address.line1)};${escapeVCard(profile.address.city)};${escapeVCard(profile.address.state)};${escapeVCard(profile.address.postalCode)};${escapeVCard(profile.address.country)}`,
    `NOTE:${escapeVCard(`${profile.tagline} | ${profile.description}`)}`,
    "END:VCARD",
  ];

  return lines.join("\r\n");
}

export function downloadVCard(profile: BusinessProfileConfig = BUSINESS_PROFILE): void {
  const vcfContent = buildVCardString(profile);
  const blob = new Blob([vcfContent], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = `${profile.companyName}-${profile.contactPerson.replace(/\s+/g, "-")}.vcf`;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1500);
}

interface DownloadVCardProps {
  variant?: "primary" | "secondary";
  className?: string;
}

export function DownloadVCard({ variant = "primary", className = "" }: DownloadVCardProps) {
  const [saved, setSaved] = useState(false);

  const handleClick = () => {
    downloadVCard(BUSINESS_PROFILE);
    setSaved(true);
    setTimeout(() => setSaved(false), 2600);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] focus-visible:ring-offset-2 active:scale-[0.99] ${
        variant === "primary"
          ? "bg-[#102B4C] text-[#FFFFFF] shadow-sm hover:bg-[#164B78]"
          : "border border-[#DCE3EA] bg-[#FFFFFF] text-[#102B4C] hover:border-[#286B9A] hover:bg-[#EAF2F9]"
      } ${className}`}
      aria-label="Save contact to phone (.vcf)"
    >
      {saved ? (
        <>
          <Check className="h-4 w-4 shrink-0 text-[#3A9D78]" aria-hidden="true" />
          <span>Contact File Saved (.vcf)</span>
        </>
      ) : (
        <>
          <UserPlus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Save to Contacts</span>
        </>
      )}
    </button>
  );
}

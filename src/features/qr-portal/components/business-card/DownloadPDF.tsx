import { useState } from "react";
import { Download, Loader2, Check } from "lucide-react";
import {
  BUSINESS_PROFILE,
  type BusinessProfileConfig,
} from "@/features/qr-portal/config/businessProfile";

async function loadImageDataUrl(
  src: string,
): Promise<{ dataUrl: string; width: number; height: number } | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const baseW = img.naturalWidth || 473;
      const baseH = img.naturalHeight || 176;
      const scale = src.toLowerCase().endsWith(".svg") ? 2 : 1;
      const canvas = document.createElement("canvas");
      canvas.width = baseW * scale;
      canvas.height = baseH * scale;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(null);
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve({
        dataUrl: canvas.toDataURL("image/png"),
        width: canvas.width,
        height: canvas.height,
      });
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function generateBusinessCardPDF(
  profile: BusinessProfileConfig = BUSINESS_PROFILE,
): Promise<void> {
  const [{ jsPDF }, QRCode] = await Promise.all([import("jspdf"), import("qrcode")]);

  // A4 Portrait clean corporate dossier-style digital card sheet (210 x 297 mm)
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageW = 210;
  const margin = 18;
  const contentW = pageW - margin * 2;

  // Top Deep Corporate Navy Header Band (#102B4C)
  doc.setFillColor(16, 43, 76);
  doc.rect(0, 0, pageW, 52, "F");

  // Subtle accent strip (#3A9D78 Sustainable Green)
  doc.setFillColor(58, 157, 120);
  doc.rect(0, 52, pageW, 1.8, "F");

  const [logoImg, avatarImg, qrDataUrl] = await Promise.all([
    loadImageDataUrl(profile.logoLight),
    loadImageDataUrl(profile.profilePhoto),
    QRCode.toDataURL(profile.businessCardDestinationUrl, {
      width: 240,
      margin: 1,
      color: { dark: "#102B4C", light: "#FFFFFF" },
    }),
  ]);

  if (logoImg) {
    const ratio = logoImg.width / logoImg.height;
    const maxW = 42;
    const maxH = 18;
    let w = maxW;
    let h = w / ratio;
    if (h > maxH) {
      h = maxH;
      w = h * ratio;
    }
    doc.addImage(logoImg.dataUrl, "PNG", margin, 16 + (18 - h) / 2, w, h);
  }

  // Company Title & Tagline in Header
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text(profile.companyName, margin + 48, 21);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(220, 227, 234);
  doc.text(profile.tagline, margin + 48, 28);
  doc.setFontSize(8.5);
  doc.text(profile.legalEntity.toUpperCase(), margin + 48, 34);

  // Executive Profile Card Block
  let y = 66;
  doc.setFillColor(247, 249, 252);
  doc.setDrawColor(220, 227, 234);
  doc.roundedRect(margin, y, contentW, 44, 3, 3, "FD");

  if (avatarImg) {
    doc.addImage(avatarImg.dataUrl, "PNG", margin + 6, y + 5, 28, 34);
  }

  const execX = margin + 40;
  doc.setTextColor(22, 75, 120);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.text("OFFICIAL DIGITAL BUSINESS CARD", execX, y + 11);

  doc.setTextColor(16, 43, 76);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text(profile.contactPerson, execX, y + 20);

  doc.setTextColor(22, 75, 120);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text(profile.designation, execX, y + 27);

  doc.setTextColor(113, 128, 150);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text(`${profile.companyName} (${profile.legalEntity})`, execX, y + 34);

  // Business Description
  y += 52;
  doc.setTextColor(24, 43, 61);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10.5);
  const descLines = doc.splitTextToSize(profile.description, contentW);
  doc.text(descLines, margin, y);
  y += descLines.length * 5.2 + 8;

  // Divider
  doc.setDrawColor(220, 227, 234);
  doc.line(margin, y, pageW - margin, y);
  y += 10;

  // Contact Details & QR Code Two-Column Section
  const leftColW = 112;
  const qrBoxX = margin + leftColW + 8;
  const qrBoxW = contentW - leftColW - 8;

  doc.setTextColor(16, 43, 76);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("Direct Contact Information", margin, y);

  const contactRows: Array<{ label: string; value: string; url?: string }> = [
    {
      label: "Primary Phone",
      value: profile.phonePrimary,
      url: `tel:${profile.phonePrimary.replace(/[^\d+]/g, "")}`,
    },
    {
      label: "Secondary Phone",
      value: profile.phoneSecondary,
      url: `tel:${profile.phoneSecondary.replace(/[^\d+]/g, "")}`,
    },
    {
      label: "WhatsApp",
      value: profile.whatsapp,
      url: `https://wa.me/${profile.whatsapp.replace(/\D/g, "")}`,
    },
    { label: "Official Email", value: profile.email, url: `mailto:${profile.email}` },
    { label: "Official Website", value: profile.website, url: profile.website },
  ];

  let rowY = y + 8;
  for (const row of contactRows) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(113, 128, 150);
    doc.text(row.label.toUpperCase(), margin, rowY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10.5);
    doc.setTextColor(22, 75, 120);
    if (row.url) {
      doc.textWithLink(row.value, margin, rowY + 5, { url: row.url });
    } else {
      doc.text(row.value, margin, rowY + 5);
    }
    rowY += 13;
  }

  // QR Box on Right
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(220, 227, 234);
  doc.roundedRect(qrBoxX, y - 2, qrBoxW, 66, 3, 3, "FD");
  if (qrDataUrl) {
    const qrSize = 42;
    doc.addImage(qrDataUrl, "PNG", qrBoxX + (qrBoxW - qrSize) / 2, y + 4, qrSize, qrSize);
  }
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(16, 43, 76);
  doc.text("Scan Digital Card", qrBoxX + qrBoxW / 2, y + 53, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(113, 128, 150);
  doc.text("qlumix.com", qrBoxX + qrBoxW / 2, y + 58, { align: "center" });

  // Address Box
  y = Math.max(rowY, y + 72) + 4;
  doc.setFillColor(234, 242, 249);
  doc.setDrawColor(220, 227, 234);
  doc.roundedRect(margin, y, contentW, 28, 3, 3, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.setTextColor(16, 43, 76);
  doc.text("Plant & Corporate Headquarters", margin + 5, y + 8);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(24, 43, 61);
  const addrLines = doc.splitTextToSize(profile.address.full, contentW - 10);
  doc.text(addrLines, margin + 5, y + 14.5);

  doc.setFontSize(8.5);
  doc.setTextColor(22, 75, 120);
  doc.textWithLink("Open in Google Maps ->", margin + 5, y + 24, {
    url: profile.address.googleMapsUrl,
  });

  // Social Channels
  y += 38;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(16, 43, 76);
  doc.text("Connect Online", margin, y);

  y += 7;
  const socialRows = [
    { label: "LinkedIn", url: profile.socials.linkedin },
    { label: "Instagram", url: profile.socials.instagram },
    { label: "Facebook", url: profile.socials.facebook },
  ];
  for (const social of socialRows) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(24, 43, 61);
    doc.text(`${social.label}:`, margin, y);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(22, 75, 120);
    doc.textWithLink(social.url, margin + 22, y, { url: social.url });
    y += 6.5;
  }

  // Footer strip
  doc.setDrawColor(220, 227, 234);
  doc.line(margin, 275, pageW - margin, 275);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(113, 128, 150);
  doc.text(
    `${profile.companyName} (${profile.legalEntity}) — Sustainable Polymer Engineering`,
    margin,
    281,
  );
  doc.text(profile.website, pageW - margin, 281, { align: "right" });

  const fileName = `${profile.companyName}-${profile.contactPerson.replace(/\s+/g, "-")}-Business-Card.pdf`;
  doc.save(fileName);
}

interface DownloadPDFProps {
  className?: string;
}

export function DownloadPDF({ className = "" }: DownloadPDFProps) {
  const [status, setStatus] = useState<"idle" | "generating" | "done">("idle");

  const handleDownload = async () => {
    if (status === "generating") return;
    setStatus("generating");
    try {
      await generateBusinessCardPDF(BUSINESS_PROFILE);
      setStatus("done");
      setTimeout(() => setStatus("idle"), 2600);
    } catch {
      setStatus("idle");
    }
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={status === "generating"}
      className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#DCE3EA] bg-[#FFFFFF] px-4 py-3 text-sm font-semibold text-[#102B4C] transition-all duration-200 hover:border-[#286B9A] hover:bg-[#EAF2F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] focus-visible:ring-offset-2 active:scale-[0.99] disabled:opacity-70 ${className}`}
      aria-label="Download PDF Business Card"
    >
      {status === "generating" ? (
        <>
          <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#164B78]" aria-hidden="true" />
          <span>Preparing PDF...</span>
        </>
      ) : status === "done" ? (
        <>
          <Check className="h-4 w-4 shrink-0 text-[#3A9D78]" aria-hidden="true" />
          <span>PDF Downloaded</span>
        </>
      ) : (
        <>
          <Download className="h-4 w-4 shrink-0 text-[#164B78]" aria-hidden="true" />
          <span>Download PDF Card</span>
        </>
      )}
    </button>
  );
}

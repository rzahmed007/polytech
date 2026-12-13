import { useState } from "react";
import { Share2, Check, Copy } from "lucide-react";
import { BUSINESS_PROFILE } from "@/features/qr-portal/config/businessProfile";

interface ShareBusinessCardProps {
  compact?: boolean;
  className?: string;
}

export function ShareBusinessCard({ compact = false, className = "" }: ShareBusinessCardProps) {
  const [feedback, setFeedback] = useState<"idle" | "copied" | "shared">("idle");

  const handleShare = async () => {
    const shareUrl =
      typeof window !== "undefined"
        ? window.location.href
        : BUSINESS_PROFILE.businessCardDestinationUrl;

    const shareData = {
      title: `${BUSINESS_PROFILE.companyName} — ${BUSINESS_PROFILE.contactPerson}`,
      text: `${BUSINESS_PROFILE.contactPerson}, ${BUSINESS_PROFILE.designation} at ${BUSINESS_PROFILE.companyName}. ${BUSINESS_PROFILE.tagline}.`,
      url: shareUrl,
    };

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share(shareData);
        setFeedback("shared");
        setTimeout(() => setFeedback("idle"), 2400);
        return;
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }
      }
    }

    // Fallback to Clipboard Copy
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const input = document.createElement("input");
        input.value = shareUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
      }
      setFeedback("copied");
      setTimeout(() => setFeedback("idle"), 2500);
    } catch {
      // Ignore if clipboard is blocked
    }
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleShare}
        className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#DCE3EA] bg-[#FFFFFF] px-3.5 py-2 text-xs font-semibold text-[#102B4C] transition-colors hover:border-[#286B9A] hover:bg-[#EAF2F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] focus-visible:ring-offset-2 sm:text-sm ${className}`}
        aria-label="Share business card"
      >
        {feedback === "copied" ? (
          <>
            <Check className="h-4 w-4 text-[#3A9D78]" aria-hidden="true" />
            <span className="text-[#3A9D78]">Link Copied</span>
          </>
        ) : feedback === "shared" ? (
          <>
            <Check className="h-4 w-4 text-[#3A9D78]" aria-hidden="true" />
            <span className="text-[#3A9D78]">Shared</span>
          </>
        ) : (
          <>
            <Share2 className="h-4 w-4 text-[#164B78]" aria-hidden="true" />
            <span>Share</span>
          </>
        )}
      </button>
    );
  }

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={handleShare}
        className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-[#DCE3EA] bg-[#FFFFFF] px-4 py-3 text-sm font-semibold text-[#102B4C] transition-all duration-200 hover:border-[#286B9A] hover:bg-[#EAF2F9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164B78] focus-visible:ring-offset-2 active:scale-[0.99] ${className}`}
        aria-label="Share business card link"
      >
        {feedback === "copied" ? (
          <>
            <Check className="h-4 w-4 shrink-0 text-[#3A9D78]" aria-hidden="true" />
            <span className="text-[#3A9D78]">Link Copied to Clipboard</span>
          </>
        ) : feedback === "shared" ? (
          <>
            <Check className="h-4 w-4 shrink-0 text-[#3A9D78]" aria-hidden="true" />
            <span className="text-[#3A9D78]">Card Shared</span>
          </>
        ) : (
          <>
            <Share2 className="h-4 w-4 shrink-0 text-[#164B78]" aria-hidden="true" />
            <span>Share Business Card</span>
          </>
        )}
      </button>
      {feedback === "copied" ? (
        <p
          role="status"
          aria-live="polite"
          className="mt-1.5 flex items-center justify-center gap-1.5 text-xs font-medium text-[#3A9D78]"
        >
          <Copy className="h-3 w-3" aria-hidden="true" />
          <span>Business card URL copied for sharing</span>
        </p>
      ) : null}
    </div>
  );
}

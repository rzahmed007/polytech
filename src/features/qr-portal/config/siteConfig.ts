/**
 * Centralized Qlumix Portal & Exhibition Registration Configuration.
 *
 * To connect the live Google Form later, replace GOOGLE_FORM_URL below
 * with the live Google Forms "viewform" URL. No UI changes are required.
 */
export const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSefEr1i2ss-07d6Vx4RJRHVr6Sdf8OI3cNp9oMluTVT5wCaiw/viewform?usp=dialog";

export const SITE_CONFIG = {
  portalDescriptor: "DIGITAL BUSINESS & EXHIBITION PORTAL",
  qrEntryUrl: "https://qlumix.com/qr-code",
  routes: {
    home: "/qr-code",
    businessCard: "/business-card",
    businessCardLegacy: "/bussiness-card",
    exhibitionRegistration: "/exhibition-registration",
  },
  landing: {
    headline: "Let's Connect with Qlumix.",
    supportingText:
      "Explore our business profile or connect with our team through our exhibition registration portal.",
    cards: {
      businessCard: {
        title: "Digital Business Card",
        description:
          "Explore our company profile, connect with our leadership team, and access our official contact information.",
        cta: "Explore Business Card →",
      },
      exhibitionRegistration: {
        title: "Exhibition Registration",
        description:
          "Interested in our products? Register your interest and share your business requirements with our team.",
        cta: "Register Your Interest →",
      },
    },
  },
  exhibition: {
    heading: "Exhibition Registration",
    supportingHeading: "Let's Build Something Sustainable Together.",
    description:
      "Thank you for your interest in Qlumix. Complete our exhibition registration form to tell us about your company, product interests, and specific requirements.",
    primaryCta: "Continue to Registration →",
    secondaryCta: "Back to Home",
    unconfiguredMessage: "Our registration form will be available shortly. Please check back soon.",
    helperNote:
      "You will be redirected seamlessly to our official Google Form to share your requirements with Qlumix.",
  },
  footer: {
    shortDescription:
      "Sustainable polymer engineering, recycled polymer granules, and customized polypropylene compounds.",
    copyright: `© ${new Date().getFullYear()} Qlumix (PCR Polymers LLP). All rights reserved.`,
  },
} as const;

const PLACEHOLDER_TOKENS = ["YOUR_FORM_ID", "PLACEHOLDER", "EXAMPLE", "CHANGE_ME"];

/**
 * Verifies that GOOGLE_FORM_URL has been replaced with a valid, live URL
 * before redirecting visitors.
 */
export function isGoogleFormConfigured(url: string = GOOGLE_FORM_URL): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;

  const upper = trimmed.toUpperCase();
  if (PLACEHOLDER_TOKENS.some((token) => upper.includes(token))) {
    return false;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export interface SocialLinksConfig {
  linkedin: string;
  instagram: string;
  facebook: string;
}

export interface AddressConfig {
  line1: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  full: string;
  googleMapsUrl: string;
}

export interface BusinessProfileConfig {
  companyName: string;
  legalEntity: string;
  tagline: string;
  description: string;
  logo: string;
  logoLight: string;
  contactPerson: string;
  designation: string;
  profilePhoto: string;
  phonePrimary: string;
  phoneSecondary: string;
  whatsapp: string;
  email: string;
  website: string;
  businessCardDestinationUrl: string;
  address: AddressConfig;
  socials: SocialLinksConfig;
  specializations: string[];
  certifications: string[];
}

const FULL_ADDRESS =
  "Plot No. 111-114, Tasnim Nagar, Unn Industrial Estate, Sachin Naka, Surat, Gujarat, 394210, India.";

export const BUSINESS_PROFILE: BusinessProfileConfig = {
  companyName: "Qlumix",
  legalEntity: "PCR Polymers LLP",
  tagline: "Sustainable Polymer Engineering & Customized PP Compounds",
  description:
    "Engineered sustainable polymer granules & customized polypropylene compounds for global industrial, automotive, and rigid packaging manufacturing.",
  logo: "/qr-assets/logo/qlumix-logo-dark.svg",
  logoLight: "/qr-assets/logo/qlumix-logo-light.svg",
  contactPerson: "Mohsin Memon",
  designation: "Founder & CEO",
  profilePhoto: "/qr-assets/leaders/mohsin-memon.png",
  phonePrimary: "+91 9033118051",
  phoneSecondary: "+91 8675278692",
  whatsapp: "+91 9033118051",
  email: "info@qlumix.com",
  website: "https://qlumix.com/",
  businessCardDestinationUrl: "https://qlumix.com/bussiness-card",
  address: {
    line1: "Plot No. 111-114, Tasnim Nagar, Unn Industrial Estate, Sachin Naka",
    city: "Surat",
    state: "Gujarat",
    postalCode: "394210",
    country: "India",
    full: FULL_ADDRESS,
    googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(FULL_ADDRESS)}`,
  },
  socials: {
    linkedin: "https://www.linkedin.com/company/pcrpolymersllp/",
    instagram: "https://www.instagram.com/qlumix_polymers",
    facebook: "https://www.facebook.com/qlumixpolymers",
  },
  specializations: [
    "PCR PP Homopolymer (PPHP) Granules",
    "PCR PP Copolymer (PPCP) Impact Grades",
    "Customized Polypropylene Compounds",
    "PCR HDPE Blow Moulding & Extrusion Grades",
  ],
  certifications: [
    "ISO 9001:2015 Quality Management",
    "RoHS & REACH Compliant Formulations",
    "Traceable PCR Polymer Supply Chain",
  ],
};

export function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function toWhatsAppHref(phone: string, prefillMessage?: string): string {
  const digits = phone.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  if (!prefillMessage) return base;
  return `${base}?text=${encodeURIComponent(prefillMessage)}`;
}

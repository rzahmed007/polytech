import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { BusinessCardPage } from "@/features/qr-portal/pages/BusinessCardPage";

export const Route = createFileRoute("/business-card")({
  head: () => ({
    meta: [
      { title: "Digital Business Card — Qlumix" },
      {
        name: "description",
        content:
          "Official Qlumix digital business card for Mohsin Memon. Download vCard, PDF card, or connect directly with our team.",
      },
    ],
  }),
  component: BusinessCardRoute,
});

function BusinessCardRoute() {
  return (
    <MotionConfig reducedMotion="user">
      <BusinessCardPage />
    </MotionConfig>
  );
}

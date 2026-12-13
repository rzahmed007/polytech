import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { LandingPage } from "@/features/qr-portal/pages/LandingPage";

export const Route = createFileRoute("/qr-code")({
  head: () => ({
    meta: [
      { title: "Qlumix — Digital Business & Exhibition Portal" },
      {
        name: "description",
        content:
          "Qlumix specializes in sustainable polymer engineering, recycled polymer granules, and customized polypropylene compounds. Access our digital business card or exhibition registration.",
      },
    ],
  }),
  component: QrCodeLandingRoute,
});

function QrCodeLandingRoute() {
  return (
    <MotionConfig reducedMotion="user">
      <LandingPage />
    </MotionConfig>
  );
}

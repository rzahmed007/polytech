import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "framer-motion";
import { ExhibitionRegistrationPage } from "@/features/qr-portal/pages/ExhibitionRegistrationPage";

export const Route = createFileRoute("/exhibition-registration")({
  head: () => ({
    meta: [
      { title: "Exhibition Registration — Qlumix" },
      {
        name: "description",
        content:
          "Register your interest with Qlumix and share your polymer engineering requirements with our team.",
      },
    ],
  }),
  component: ExhibitionRegistrationRoute,
});

function ExhibitionRegistrationRoute() {
  return (
    <MotionConfig reducedMotion="user">
      <ExhibitionRegistrationPage />
    </MotionConfig>
  );
}

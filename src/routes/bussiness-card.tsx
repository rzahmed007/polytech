import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/bussiness-card")({
  component: RedirectToBusinessCard,
});

function RedirectToBusinessCard() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate({ to: "/business-card", replace: true });
  }, [navigate]);
  return null;
}

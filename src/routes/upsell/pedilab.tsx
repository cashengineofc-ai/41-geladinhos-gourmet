import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/upsell/pedilab")({
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true });
  },
});

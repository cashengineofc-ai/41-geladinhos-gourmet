import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/cardioatlaspro")({
  beforeLoad: () => {
    throw redirect({ to: "/", replace: true });
  },
});

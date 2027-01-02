import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/mosques-around")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { handleAround } = await import("@/lib/mosque-list.server");
        return handleAround(request);
      },
    },
  },
});

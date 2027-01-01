import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/mosques")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const { handleList } = await import("@/lib/mosque-share.server");
        return handleList(request);
      },
      POST: async ({ request }) => {
        const { handleShare } = await import("@/lib/mosque-share.server");
        return handleShare(request);
      },
    },
  },
});

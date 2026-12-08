import { createFileRoute } from "@tanstack/react-router";
import { llmsResponse } from "@/lib/discovery.server";

export const Route = createFileRoute("/llms.txt")({
  server: { handlers: { GET: () => llmsResponse(false) } },
});

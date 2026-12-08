import { createFileRoute } from "@tanstack/react-router";
import { llmsResponse } from "@/lib/discovery.server";

export const Route = createFileRoute("/llms-full.txt")({
  server: { handlers: { GET: () => llmsResponse(true) } },
});

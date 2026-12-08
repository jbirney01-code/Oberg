import { createFileRoute } from "@tanstack/react-router";
import { LegalView } from "@/components/site/legal-view";
import { getLegal } from "@/lib/legal";

const doc = getLegal("/terms-of-use")!;

export const Route = createFileRoute("/terms-of-use")({
  head: () => ({
    meta: [
      { title: `${doc.title} | Oberg & Co.` },
      { name: "description", content: doc.description },
    ],
    links: [{ rel: "canonical", href: "https://www.obergcpa.com/terms-of-use" }],
  }),
  component: () => <LegalView path="/terms-of-use" />,
});

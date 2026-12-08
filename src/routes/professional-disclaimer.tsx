import { createFileRoute } from "@tanstack/react-router";
import { LegalView } from "@/components/site/legal-view";
import { getLegal } from "@/lib/legal";

const doc = getLegal("/professional-disclaimer")!;

export const Route = createFileRoute("/professional-disclaimer")({
  head: () => ({
    meta: [
      { title: `${doc.title} | Oberg & Co.` },
      { name: "description", content: doc.description },
    ],
    links: [{ rel: "canonical", href: "https://www.obergcpa.com/professional-disclaimer" }],
  }),
  component: () => <LegalView path="/professional-disclaimer" />,
});

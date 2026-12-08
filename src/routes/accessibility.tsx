import { createFileRoute } from "@tanstack/react-router";
import { LegalView } from "@/components/site/legal-view";
import { getLegal } from "@/lib/legal";

const doc = getLegal("/accessibility")!;

export const Route = createFileRoute("/accessibility")({
  head: () => ({
    meta: [
      { title: `${doc.title} | Oberg & Co.` },
      { name: "description", content: doc.description },
    ],
    links: [{ rel: "canonical", href: "https://www.obergcpa.com/accessibility" }],
  }),
  component: () => <LegalView path="/accessibility" />,
});

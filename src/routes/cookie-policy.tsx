import { createFileRoute } from "@tanstack/react-router";
import { LegalView } from "@/components/site/legal-view";
import { getLegal } from "@/lib/legal";

const doc = getLegal("/cookie-policy")!;

export const Route = createFileRoute("/cookie-policy")({
  head: () => ({
    meta: [
      { title: `${doc.title} | Oberg & Co.` },
      { name: "description", content: doc.description },
    ],
    links: [{ rel: "canonical", href: "https://www.obergcpa.com/cookie-policy" }],
  }),
  component: () => <LegalView path="/cookie-policy" />,
});

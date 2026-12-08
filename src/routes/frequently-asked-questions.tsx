import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHero, Shell } from "@/components/site/shell";
import { FAQS } from "@/lib/firm-data";

export const Route = createFileRoute("/frequently-asked-questions")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions | Oberg & Co." },
      {
        name: "description",
        content:
          "Answers about consultations, services, fees, remote work, and how Oberg & Co. handles confidential documents.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.obergcpa.com/frequently-asked-questions" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<string | null>(FAQS[0]?.q ?? null);
  const items = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return FAQS;
    return FAQS.filter((item) => `${item.q} ${item.a} ${item.topic}`.toLowerCase().includes(needle));
  }, [query]);
  return (
    <Shell>
      <PageHero
        eyebrow="Questions"
        title="Frequently asked questions."
        lede="Where a service has not been confirmed, the answer says so. A question on this page is not an engagement."
        crumbs={[{ label: "Frequently Asked Questions" }]}
      />
      <section className="mx-auto max-w-3xl px-5 py-12">
        <label className="block text-sm text-navy">
          Search questions
          <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" className="mt-2 w-full border border-navy/20 bg-white px-3 py-3" />
        </label>
        <div className="mt-8 divide-y divide-navy/10 border-y border-navy/10">
          {items.map((item) => {
            const expanded = open === item.q;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  className="flex min-h-11 w-full items-start justify-between gap-4 py-4 text-left"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : item.q)}
                >
                  <span>
                    <span className="block text-xs tracking-widest text-brass uppercase">{item.topic}</span>
                    <span className="mt-1 block font-medium text-navy">{item.q}</span>
                  </span>
                  <span aria-hidden="true" className="text-navy">
                    {expanded ? "–" : "+"}
                  </span>
                </button>
                {expanded ? <p className="pb-4 leading-relaxed text-charcoal/85">{item.a}</p> : null}
              </div>
            );
          })}
        </div>
        {items.length === 0 ? <p className="mt-6 text-charcoal/70">No questions match that search.</p> : null}
      </section>
    </Shell>
  );
}

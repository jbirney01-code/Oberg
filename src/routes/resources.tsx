import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Shell } from "@/components/site/shell";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources | Oberg & Co." },
      {
        name: "description",
        content:
          "Where clients of Oberg & Co. can find current tax forms, rates, and dates. This site does not republish figures that expire.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.obergcpa.com/resources" }],
  }),
  component: ResourcesPage,
});

const LINKS = [
  {
    title: "Internal Revenue Service",
    href: "https://www.irs.gov/",
    text: "Current federal forms, instructions, and due dates.",
  },
  {
    title: "Pennsylvania Department of Revenue",
    href: "https://www.revenue.pa.gov/",
    text: "Current Pennsylvania forms and state guidance.",
  },
  {
    title: "IRS recordkeeping",
    href: "https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records",
    text: "The agency’s own guidance on how long to keep records. A general article on this site is not a retention opinion for your facts.",
  },
];

function ResourcesPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Resources"
        title="Current forms live with the agencies that issue them."
        lede="The prior site published tax calendars, rate tables, calculators, and a newsletter archive. Those pages go stale. This firm will not reprint a rate or a deadline that can change without the site changing with it."
        crumbs={[{ label: "Resources" }]}
      />
      <section className="mx-auto max-w-3xl space-y-8 px-5 py-16">
        {LINKS.map((item) => (
          <article key={item.href} className="border-t border-brass pt-4">
            <h2 className="font-serif text-2xl text-navy">
              <a href={item.href} className="underline decoration-brass underline-offset-4" rel="noreferrer">
                {item.title}
              </a>
            </h2>
            <p className="mt-3 leading-relaxed text-charcoal/80">{item.text}</p>
          </article>
        ))}
        <p className="leading-relaxed text-charcoal/80">
          Calculators are not offered here. A general calculator is not advice, and it is not a return. If you need a figure applied to your facts, that is a conversation and, if the firm accepts it, an engagement.
        </p>
      </section>
    </Shell>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { ClosingCta, PageHero, Shell } from "@/components/site/shell";
import { AUDIENCES, FIT } from "@/lib/firm-data";

export const Route = createFileRoute("/who-we-serve/")({
  head: () => ({
    meta: [
      { title: "Who We Serve | Oberg & Co." },
      {
        name: "description",
        content:
          "Oberg & Co. speaks with business owners, established companies, professional firms, entrepreneurs, and families. The page also says who is not a fit.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.obergcpa.com/who-we-serve" }],
  }),
  component: WhoPage,
});

function WhoPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Who we serve"
        title="Professional guidance for different financial needs."
        lede="Business owners, professional firms, families, and the industries the Willow Grove practice has long served. Fit is still confirmed in conversation."
        crumbs={[{ label: "Who We Serve" }]}
      />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {AUDIENCES.filter((audience) => audience.kind !== "industry").map((audience) => (
            <Link key={audience.slug} to="/who-we-serve/$slug" params={{ slug: audience.slug }} className="border border-navy/10 bg-white p-6 hover:border-navy/30">
              <h2 className="font-serif text-2xl text-navy">{audience.title}</h2>
              <p className="mt-3 leading-relaxed text-charcoal/80">{audience.summary}</p>
            </Link>
          ))}
        </div>
        <div className="mt-16">
          <h2 className="font-serif text-3xl text-navy">Industries</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/75">
            These are the industries listed by the Willow Grove practice this site replaces. The work is still a defined engagement. No page promises a result for a sector.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {AUDIENCES.filter((audience) => audience.kind === "industry").map((audience) => (
              <Link key={audience.slug} to="/who-we-serve/$slug" params={{ slug: audience.slug }} className="border border-navy/10 bg-white p-6 hover:border-navy/30">
                <h3 className="font-serif text-2xl text-navy">{audience.title}</h3>
                <p className="mt-3 leading-relaxed text-charcoal/80">{audience.summary}</p>
              </Link>
            ))}
          </div>
        </div>
        <div className="mt-10 max-w-3xl border-t border-brass pt-6">
          <h2 className="font-serif text-2xl text-navy">Specialized clients</h2>
          <p className="mt-3 leading-relaxed text-charcoal/80">
            The industries above are the ones the predecessor practice published. If your situation is more specific than that list, say so. We will tell you whether it is work the firm should accept.
          </p>
        </div>
      </section>
      <section id="fit" className="border-t border-navy/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl text-navy">A sound fit</h2>
            <ul className="mt-6 space-y-3">
              {FIT.suited.map((item) => (
                <li key={item} className="border-l-2 border-brass pl-4 leading-relaxed text-charcoal/85">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-3xl text-navy">Not the right firm</h2>
            <ul className="mt-6 space-y-3">
              {FIT.notSuited.map((item) => (
                <li key={item} className="border-l-2 border-navy/20 pl-4 leading-relaxed text-charcoal/85">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <ClosingCta />
    </Shell>
  );
}

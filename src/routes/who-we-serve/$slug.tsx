import { createFileRoute, Link } from "@tanstack/react-router";
import { ClosingCta, PageHero, Shell } from "@/components/site/shell";
import { AUDIENCES, getAudience } from "@/lib/firm-data";

export const Route = createFileRoute("/who-we-serve/$slug")({
  head: ({ params }) => {
    const audience = getAudience(params.slug);
    return {
      meta: [
        { title: audience ? `${audience.title} | Oberg & Co.` : "Who We Serve | Oberg & Co." },
        { name: "description", content: audience?.summary ?? "Who Oberg & Co. is prepared to speak with." },
      ],
      links: audience ? [{ rel: "canonical", href: `https://www.obergcpa.com/who-we-serve/${audience.slug}` }] : [],
    };
  },
  component: AudiencePage,
});

function AudiencePage() {
  const { slug } = Route.useParams();
  const audience = getAudience(slug);
  if (!audience) {
    return (
      <Shell>
        <PageHero title="We could not find that page." crumbs={[{ to: "/who-we-serve", label: "Who We Serve" }, { label: "Not found" }]} />
      </Shell>
    );
  }
  const others = AUDIENCES.filter((item) => item.slug !== audience.slug);
  return (
    <Shell>
      <PageHero
        eyebrow="Who we serve"
        title={audience.headline}
        lede={audience.summary}
        crumbs={[{ to: "/who-we-serve", label: "Who We Serve" }, { label: audience.title }]}
      />
      <article className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-12">
        <div className="space-y-4 leading-relaxed text-charcoal/85 lg:col-span-8">
          {audience.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <h2 className="pt-4 font-serif text-2xl text-navy">Matters that often come up</h2>
          <ul className="space-y-3">
            {audience.matters.map((matter) => (
              <li key={matter} className="border-l-2 border-brass pl-4">
                {matter}
              </li>
            ))}
          </ul>
        </div>
        <aside className="lg:col-span-4">
          <div className="border border-navy/10 bg-white p-6">
            <h2 className="font-serif text-xl text-navy">Also</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link to="/who-we-serve/$slug" params={{ slug: item.slug }} className="text-navy underline decoration-brass underline-offset-4">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </article>
      <ClosingCta />
    </Shell>
  );
}

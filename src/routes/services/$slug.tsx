import { createFileRoute, Link } from "@tanstack/react-router";
import { ClosingCta, DisclaimerNote, PageHero, Shell, useSettings } from "@/components/site/shell";
import { getService, phoneHref, SERVICES } from "@/lib/firm-data";

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const service = getService(params.slug);
    const hidden = !service;
    return {
      meta: [
        { title: service ? `${service.title} | Oberg & Co.` : "Services | Oberg & Co." },
        { name: "description", content: service?.excerpt ?? "Practice areas of Oberg & Co." },
        ...(hidden ? [{ name: "robots", content: "noindex,follow" }] : []),
      ],
      links: service ? [{ rel: "canonical", href: `https://www.obergcpa.com/services/${service.slug}` }] : [],
      scripts:
        service && !service.attest
          ? [
              {
                type: "application/ld+json",
                children: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: service.faqs.map((faq) => ({
                    "@type": "Question",
                    name: faq.q,
                    acceptedAnswer: { "@type": "Answer", text: faq.a },
                  })),
                }),
              },
            ]
          : [],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const { slug } = Route.useParams();
  const settings = useSettings();
  const service = getService(slug);
  if (!service || !settings.publishedServices.includes(service.slug)) {
    return (
      <Shell>
        <PageHero
          title="This practice area is not published."
          lede="Oberg & Co. does not offer a service merely because a draft exists. Audit and other attest work, in particular, wait on licensing and a decision that the firm is equipped to perform it."
          crumbs={[{ to: "/services", label: "Services" }, { label: "Unpublished" }]}
        />
      </Shell>
    );
  }
  const related = service.related
    .map((item) => SERVICES.find((entry) => entry.slug === item))
    .filter((entry) => entry && settings.publishedServices.includes(entry.slug));
  return (
    <Shell>
      <PageHero
        eyebrow="Services"
        title={service.headline}
        lede={service.lede}
        crumbs={[{ to: "/services", label: "Services" }, { label: service.title }]}
      />
      <article className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <List title="Questions this work addresses" items={service.problems} />
          <List title="Who it is for" items={service.who} />
          <List title="What an engagement may include" items={service.includes} />
          <List title="What you provide" items={service.youProvide} />
          <List title="What this page does not include" items={service.outside} />
          <List title="How we approach it" items={service.approach} />
          {service.sections?.length ? (
            <div className="space-y-8">
              <h2 className="font-serif text-2xl text-navy">What this covers</h2>
              {service.sections.map((section) => (
                <section key={section.title}>
                  <h3 className="font-serif text-xl text-navy">{section.title}</h3>
                  <p className="mt-2 leading-relaxed text-charcoal/85">{section.text}</p>
                </section>
              ))}
            </div>
          ) : null}
          <div>
            <h2 className="font-serif text-2xl text-navy">Questions we hear</h2>
            <div className="mt-4 space-y-6">
              {service.faqs.map((faq) => (
                <div key={faq.q}>
                  <h3 className="text-base font-medium text-navy">{faq.q}</h3>
                  <p className="mt-2 leading-relaxed text-charcoal/80">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
          <DisclaimerNote />
        </div>
        <aside className="space-y-6 lg:col-span-4">
          <div className="border border-navy/10 bg-white p-6">
            <h2 className="font-serif text-2xl text-navy">Before any work</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
              Fees, timing, and exclusions are stated in a written engagement. This page is not a quote, and it does not start an engagement.
            </p>
            {settings.phone ? (
              <a className="mt-4 block text-sm text-navy" href={phoneHref(settings.phone)}>
                {settings.phone}
              </a>
            ) : null}
            <Link to="/our-approach" className="mt-4 inline-flex text-sm text-navy underline decoration-brass underline-offset-4">
              How an engagement starts
            </Link>
          </div>
          <div className="border border-navy/10 bg-white p-6">
            <h2 className="font-serif text-2xl text-navy">Related</h2>
            <ul className="mt-4 space-y-3">
              {related.map((entry) =>
                entry ? (
                  <li key={entry.slug}>
                    <Link to="/services/$slug" params={{ slug: entry.slug }} className="text-navy underline decoration-brass underline-offset-4">
                      {entry.title}
                    </Link>
                  </li>
                ) : null,
              )}
              <li>
                <Link to="/who-we-serve" hash="fit" className="text-navy underline decoration-brass underline-offset-4">
                  Who the practice is for
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </article>
      <ClosingCta title="Discuss whether this is the right engagement." />
    </Shell>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h2 className="font-serif text-2xl text-navy">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="border-l-2 border-brass pl-4 leading-relaxed text-charcoal/85">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

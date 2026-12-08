import { createFileRoute, Link } from "@tanstack/react-router";
import { ClosingCta, PageHero, Shell, useSettings } from "@/components/site/shell";
import { groupOf, SERVICE_GROUPS } from "@/lib/catalog";
import { SERVICES, STARTING_QUESTIONS } from "@/lib/firm-data";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Services | Oberg & Co." },
      {
        name: "description",
        content:
          "Tax, accounting, reporting, bookkeeping support, and advisory from Oberg & Co. Every service is defined in a written engagement. Attest services are not currently offered.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.obergcpa.com/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const settings = useSettings();
  const published = SERVICES.filter((service) => settings.publishedServices.includes(service.slug));
  const questions = STARTING_QUESTIONS.filter((item) => settings.publishedServices.includes(item.slug));
  return (
    <Shell>
      <PageHero
        eyebrow="Services"
        title="Professional accounting services. Experienced perspective."
        lede="The Willow Grove practice continues here: tax, accounting, payroll, assurance, planning, and QuickBooks. Every service still begins with a written engagement."
        crumbs={[{ label: "Services" }]}
      />
      {questions.length > 0 ? (
        <section className="border-b border-navy/10 bg-white">
          <div className="mx-auto max-w-6xl px-5 py-12">
            <h2 className="font-serif text-2xl text-navy">Start from the question</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {questions.map((item) => (
                <Link
                  key={item.slug}
                  to="/services/$slug"
                  params={{ slug: item.slug }}
                  className="border border-navy/10 p-5 hover:border-navy/30"
                >
                  <h3 className="font-serif text-xl text-navy">{item.label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{item.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
      <section className="mx-auto max-w-6xl space-y-16 px-5 py-16">
        {SERVICE_GROUPS.map((group) => {
          const items = published.filter((service) => (service.group ?? groupOf(service.slug)) === group.id);
          if (items.length === 0) return null;
          return (
            <div key={group.id} id={group.id}>
              <h2 className="font-serif text-3xl text-navy">{group.title}</h2>
              <p className="mt-3 max-w-3xl leading-relaxed text-charcoal/75">{group.lede}</p>
              <div className="mt-8 space-y-6">
                {items.map((service) => (
                  <article key={service.slug} className="grid gap-4 border-t border-navy/10 py-8 md:grid-cols-12">
                    <h3 className="font-serif text-2xl text-navy md:col-span-4">{service.title}</h3>
                    <div className="md:col-span-8">
                      <p className="leading-relaxed text-charcoal/85">{service.excerpt}</p>
                      <Link
                        to="/services/$slug"
                        params={{ slug: service.slug }}
                        className="mt-4 inline-flex min-h-11 items-center text-sm text-navy underline decoration-brass underline-offset-4"
                      >
                        Read about {service.nav.toLowerCase()}
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          );
        })}
        <p className="text-sm leading-relaxed text-charcoal/70">
          These are the services clients of the Willow Grove practice have been able to discuss. Fees are stated in the engagement, not on a rate card. An audit, review, or compilation is accepted only when the firm is authorized and independent for that work. Tax rates and filing calendars are not printed here, because they change.
        </p>
        <p className="text-sm leading-relaxed text-charcoal/70">
          <Link to="/resources" className="text-navy underline decoration-brass underline-offset-4">
            Where to find current forms, rates, and dates
          </Link>
        </p>
      </section>
      <ClosingCta />
    </Shell>
  );
}

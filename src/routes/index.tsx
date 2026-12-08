import { createFileRoute, Link } from "@tanstack/react-router";
import { ClosingCta, ConsultLink, Shell, useSettings } from "@/components/site/shell";
import { FEATURED_SERVICES } from "@/lib/catalog";
import { APPROACH, ARTICLES, DIFFERENTIATORS, FIRM, PRACTICE_FACTS, SERVICES, START_PATHS } from "@/lib/firm-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Oberg & Co. | Certified Public Accountants in Willow Grove" },
      {
        name: "description",
        content:
          "Oberg & Co. is a certified public accounting firm in Willow Grove, Pennsylvania. Accounting, tax, and financial guidance for clients who need a firm they can reach.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.obergcpa.com/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": ["AccountingService", "ProfessionalService"],
          name: "Oberg & Co.",
          description: FIRM.position,
          url: "https://www.obergcpa.com/",
          telephone: "+1-215-657-0200",
          email: "bill.oberg@obergcpa.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "319 Easton Rd",
            addressLocality: "Willow Grove",
            addressRegion: "PA",
            postalCode: "19090",
            addressCountry: "US",
          },
          areaServed: "Pennsylvania",
          founder: {
            "@type": "Person",
            name: "Bill Oberg",
            jobTitle: "Founder and President",
            alumniOf: "The Pennsylvania State University",
          },
        }),
      },
    ],
  }),
  component: Home,
});

function Home() {
  const settings = useSettings();
  const services = FEATURED_SERVICES.map((slug) => SERVICES.find((service) => service.slug === slug)).filter(
    (service): service is NonNullable<typeof service> => Boolean(service && settings.publishedServices.includes(service.slug)),
  );
  return (
    <Shell>
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
          <div>
            <p className="text-xs tracking-widest text-brass uppercase">{FIRM.tagline}</p>
            <h1 className="mt-4 font-serif text-4xl leading-tight text-navy md:text-6xl">{FIRM.hero}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-charcoal/80">
              {settings.tradeName} is a certified public accounting firm. We provide accounting, tax, and financial
              guidance for clients who need to navigate complexity and make informed decisions.
            </p>
            <p className="mt-4 font-serif text-xl text-navy">{FIRM.position}</p>
            <p className="mt-3 text-sm tracking-wide text-navy/70">
              {[settings.city, settings.region].filter(Boolean).join(", ")}
              <span className="text-charcoal/60"> · In person or remotely</span>
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ConsultLink />
              <Link
                to="/services"
                className="inline-flex min-h-11 items-center justify-center border border-navy/25 px-5 py-3 text-sm font-medium tracking-wide text-navy"
              >
                Explore our services
              </Link>
            </div>
          </div>
          <figure>
            <img
              src="/images/bill-office.jpg"
              alt="Bill Oberg, CPA, seated in the Oberg & Co. office"
              className="aspect-[4/3] w-full object-cover"
              width={1600}
              height={1200}
            />
            <figcaption className="mt-3 text-sm text-charcoal/70">{settings.tradeName}, Willow Grove</figcaption>
          </figure>
        </div>
      </section>

      <section className="border-y border-navy/10 bg-navy text-ivory">
        <ul className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-5 py-4">
          {PRACTICE_FACTS.map((fact) => (
            <li key={fact.title} className="text-xs tracking-widest uppercase">
              {fact.title}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-serif text-3xl text-navy md:text-4xl">Start with the situation you are actually in.</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {START_PATHS.map((path) => (
            <Link
              key={path.title}
              to={path.to}
              hash={"hash" in path ? path.hash : undefined}
              className="border border-navy/10 bg-white p-6 hover:border-navy/30"
            >
              <h3 className="font-serif text-2xl text-navy">{path.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">{path.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-12">
          <h2 className="font-serif text-3xl text-navy md:col-span-5 md:text-4xl">A different perspective on public accounting.</h2>
          <div className="space-y-4 text-base leading-relaxed text-charcoal/85 md:col-span-7">
            <p>
              Accounting is more than numbers and compliance. It is understanding the picture behind them, recognizing
              the real question, and helping a client decide with better information.
            </p>
            <p>
              The firm brings the standards of a long public-accounting career into an independent practice. The
              technical experience stays. The distance does not. Clients work with Oberg & Co., not with a logo that
              hands them off.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-navy/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs tracking-widest text-brass uppercase">Practice</p>
              <h2 className="mt-2 font-serif text-3xl text-navy md:text-4xl">Accounting expertise. Practical guidance.</h2>
            </div>
            <Link to="/services" className="text-sm text-navy underline decoration-brass underline-offset-4">
              All services
            </Link>
          </div>
          <div className="mt-10 grid gap-px bg-navy/10 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link key={service.slug} to="/services/$slug" params={{ slug: service.slug }} className="bg-white p-6 transition hover:bg-ivory">
                <h3 className="font-serif text-2xl text-navy">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/75">{service.excerpt}</p>
                <span className="mt-5 inline-block text-sm text-navy">Learn more</span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-charcoal/70">
            Each area is offered only under a written engagement, including audits, reviews, and compilations.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
        <img
          src="/images/bill-portrait.jpg"
          alt="Portrait of Bill Oberg, CPA"
          className="aspect-square w-full max-w-md object-cover"
          width={384}
          height={390}
        />
        <div>
          <p className="text-xs tracking-widest text-brass uppercase">Leadership</p>
          <h2 className="mt-2 font-serif text-3xl text-navy md:text-4xl">A firm with experienced leadership.</h2>
          <p className="mt-5 leading-relaxed text-charcoal/85">
            {settings.tradeName} is led by Bill Oberg, CPA, Founder and President. Twenty-five years in public
            accounting, including senior leadership at KPMG, informs how the firm approaches accounting, reporting,
            and complex questions.
          </p>
          <p className="mt-4 leading-relaxed text-charcoal/85">
            That career is the foundation. The client relationship is with the firm: defined engagements, direct
            access, and work that stays inside what was agreed.
          </p>
          <Link to="/about" className="mt-6 inline-flex min-h-11 items-center text-sm font-medium text-navy underline decoration-brass underline-offset-8">
            About the firm
          </Link>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-3xl text-navy md:text-4xl">Experience that makes a difference.</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {DIFFERENTIATORS.map((item) => (
              <article key={item.title} className="border-t border-brass pt-4">
                <h3 className="font-serif text-2xl text-navy">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-charcoal/80">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex items-end justify-between gap-6">
          <h2 className="font-serif text-3xl text-navy md:text-4xl">A clear, thoughtful approach.</h2>
          <Link to="/our-approach" className="hidden text-sm text-navy underline decoration-brass underline-offset-4 md:inline">
            Learn about our approach
          </Link>
        </div>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {APPROACH.slice(0, 3).map((step, index) => (
            <li key={step.title}>
              <p className="font-serif text-3xl text-brass">0{index + 1}</p>
              <h3 className="mt-2 font-serif text-xl text-navy">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/80">{step.text}</p>
            </li>
          ))}
        </ol>
        <Link to="/our-approach" className="mt-8 inline-flex min-h-11 items-center text-sm text-navy underline decoration-brass underline-offset-4 md:hidden">
          Learn about our approach
        </Link>
      </section>

      {settings.acquisitionPublished ? (
        <section className="border-y border-navy/10 bg-white">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-2">
            <h2 className="font-serif text-3xl text-navy md:text-4xl">A new firm. An established foundation.</h2>
            <div className="space-y-4 leading-relaxed text-charcoal/85">
              <p>
                {settings.tradeName} was established following the December 1, 2026 acquisition of Narcisi & Company,
                P.C. The practice brings a new independent identity together with experienced professional leadership.
              </p>
              <p>
                If you were a client of Narcisi & Company, you are welcome to call. An acquisition does not, by itself,
                transfer every prior client, employee, or engagement. Continuity is discussed individually, in writing,
                and with confidentiality intact.
              </p>
            </div>
          </div>
        </section>
      ) : null}

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl text-navy">From the desk</h2>
          <Link to="/insights" className="text-sm text-navy underline decoration-brass underline-offset-4">
            All insights
          </Link>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {ARTICLES.slice(0, 3).map((article) => (
            <Link key={article.slug} to="/insights/$slug" params={{ slug: article.slug }} className="border border-navy/10 bg-white p-5">
              <p className="text-xs tracking-widest text-brass uppercase">{article.category}</p>
              <h3 className="mt-3 font-serif text-xl text-navy">{article.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">{article.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
      <ClosingCta />
    </Shell>
  );
}

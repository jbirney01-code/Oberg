import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, Shell, useSettings } from "@/components/site/shell";
import { phoneHref, CLIENT_EXCHANGE } from "@/lib/firm-data";

export const Route = createFileRoute("/clients")({
  head: () => ({
    meta: [
      { title: "Existing Clients | Oberg & Co." },
      {
        name: "description",
        content:
          "Existing clients of Oberg & Co. can reach the designated client portal here once it is connected. This website does not store tax returns.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.obergcpa.com/clients" }],
  }),
  component: ClientsPage,
});

function ClientsPage() {
  const settings = useSettings();
  const portal = safeHttp(settings.portalUrl);
  return (
    <Shell>
      <PageHero
        eyebrow="Existing clients"
        title="A secure place for existing clients."
        lede="Oberg & Co. uses a designated professional portal for document exchange. This website is not that portal, and it does not keep tax returns or financial statements."
        crumbs={[{ label: "Existing Clients" }]}
      />
      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-2">
        <div className="border border-navy/10 bg-white p-8">
          <h2 className="font-serif text-3xl text-navy">Client portal</h2>
          <p className="mt-4 leading-relaxed text-charcoal/80">
            When the firm’s portal provider and address are confirmed, the button below opens that site in a new window. There is no password stored here, and no imitation of a login.
          </p>
          {portal ? (
            <a href={portal} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-11 items-center bg-navy px-5 text-sm text-white">
              Client portal login
            </a>
          ) : (
            <p className="mt-6 border border-brass/40 bg-ivory px-4 py-3 text-sm leading-relaxed">
              The portal address has not been connected yet. Please call {settings.phone ? settings.phone : "the office"} or email {settings.email} and we will tell you how to send documents today.
            </p>
          )}
        </div>
        <div className="space-y-8 leading-relaxed text-charcoal/85">
          <div>
            <h2 className="font-serif text-2xl text-navy">Do this</h2>
            <ul className="mt-4 space-y-3">
              {CLIENT_EXCHANGE.doThis.map((item) => (
                <li key={item} className="border-l-2 border-brass pl-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-navy">Please don’t</h2>
            <ul className="mt-4 space-y-3">
              {CLIENT_EXCHANGE.avoid.map((item) => (
                <li key={item} className="border-l-2 border-navy/20 pl-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <p>
            Questions:{" "}
            {settings.phone ? <a className="text-navy underline decoration-brass underline-offset-4" href={phoneHref(settings.phone)}>{settings.phone}</a> : null}{" "}
            {settings.email ? (
              <a className="text-navy underline decoration-brass underline-offset-4" href={`mailto:${settings.email}`}>
                {settings.email}
              </a>
            ) : null}
          </p>
          <p>
            Read the <Link to="/security" className="text-navy underline decoration-brass underline-offset-4">security note</Link> before you send anything sensitive.
          </p>
        </div>
      </section>
    </Shell>
  );
}

function safeHttp(value: string) {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.toString();
  } catch {
    return "";
  }
  return "";
}

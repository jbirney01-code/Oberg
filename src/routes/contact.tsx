import { createFileRoute } from "@tanstack/react-router";
import { ContactForm } from "@/components/site/contact-form";
import { PageHero, Shell, useSettings } from "@/components/site/shell";
import { AFTER_INQUIRY, OFFICE_FAX, addressLines, phoneHref } from "@/lib/firm-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Oberg & Co." },
      {
        name: "description",
        content:
          "Request a consultation with Oberg & Co. in Willow Grove, Pennsylvania. The form does not create a client relationship. Do not send confidential tax documents.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.obergcpa.com/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const settings = useSettings();
  const lines = addressLines(settings);
  return (
    <Shell>
      <PageHero
        eyebrow="Contact"
        title="Let’s start a conversation."
        lede="Every professional relationship starts with a conversation. Tell us a little about your needs, and we will follow up to discuss whether Oberg & Co. may be an appropriate fit."
        crumbs={[{ label: "Contact" }]}
      />
      <section className="border-b border-navy/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-12">
          <h2 className="font-serif text-3xl text-navy">What happens after you send the form</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {AFTER_INQUIRY.map((step, index) => (
              <li key={step.title}>
                <p className="font-serif text-3xl text-brass">0{index + 1}</p>
                <h3 className="mt-2 font-serif text-xl text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/80">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
        <aside className="space-y-6 lg:col-span-5">
          <div className="border border-navy/10 bg-white p-6">
            <h2 className="font-serif text-2xl text-navy">Office</h2>
            <address className="mt-4 space-y-2 text-sm not-italic leading-relaxed text-charcoal/85">
              {lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              {settings.phone ? (
                <a className="block text-navy" href={phoneHref(settings.phone)}>
                  {settings.phone}
                </a>
              ) : null}
              <span className="block">Fax {OFFICE_FAX}</span>
              {settings.email ? (
                <a className="block text-navy" href={`mailto:${settings.email}`}>
                  {settings.email}
                </a>
              ) : null}
              {settings.hours ? <span className="block">{settings.hours}</span> : <span className="block">Call or write to arrange a time. Office hours are confirmed when you speak with the firm.</span>}
            </address>
          </div>
          <img src="/images/bill-consult.jpg" alt="A consultation at Oberg & Co." className="aspect-[4/3] w-full object-cover" />
          {settings.bookingUrl ? (
            <a href={settings.bookingUrl} className="inline-flex min-h-11 items-center bg-navy px-5 text-sm text-white" rel="noreferrer">
              Open the scheduling page
            </a>
          ) : (
            <p className="text-sm leading-relaxed text-charcoal/70">
              A scheduling provider is not connected. This form is how you request a consultation. It does not display or reserve appointment times.
            </p>
          )}
        </aside>
      </section>
    </Shell>
  );
}

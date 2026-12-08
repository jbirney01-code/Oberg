import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ClosingCta, PageHero, Shell, useSettings } from "@/components/site/shell";
import { PEOPLE } from "@/lib/catalog";
import { VALUES } from "@/lib/firm-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Oberg & Co." },
      {
        name: "description",
        content:
          "Oberg & Co. continues the Willow Grove practice of Narcisi & Company. Bill Oberg, CPA, is Founder and President. The firm’s professionals and the services clients have used are on this site.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.obergcpa.com/about" }],
  }),
  component: About,
});

function About() {
  const settings = useSettings();
  return (
    <Shell>
      <PageHero
        eyebrow="About the firm"
        title="Experience built over 25 years. A personal approach to every relationship."
        lede={`${settings.tradeName} continues the Willow Grove accounting practice, led by Bill Oberg, CPA. The relationship clients have had with the office is with the firm.`}
        crumbs={[{ label: "About Us" }]}
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
        <img
          src="/images/bill-consult.jpg"
          alt="Bill Oberg in conversation with a client at the office"
          className="aspect-[4/3] w-full object-cover"
          width={1600}
          height={1200}
        />
        <div className="space-y-4 leading-relaxed text-charcoal/85">
          <h2 className="font-serif text-3xl text-navy">Our philosophy</h2>
          <p>Good accounting is built on more than technical knowledge. It requires understanding the people, the business, and the decision sitting behind a number.</p>
          <p>
            The philosophy is professional judgment, clear communication, careful detail, and enough patience to learn what this client actually needs. Confidence, without the performance of a national firm or the shortcuts of a storefront tax shop.
          </p>
          <p>Mission, as the practice states it: deliver precise accounting and insightful advisory with confidence. The preferred relationship is one that lasts because it stays useful.</p>
        </div>
      </section>
      <section className="border-y border-navy/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <img src="/images/bill-portrait.jpg" alt="Bill Oberg, CPA" className="aspect-square w-full object-cover" width={384} height={390} />
            <p className="mt-4 font-serif text-2xl text-navy">Bill Oberg, CPA</p>
            <p className="text-sm text-charcoal/70">Founder and President, {settings.legalName}</p>
          </div>
          <div className="space-y-8 md:col-span-8">
            <Block title="Professional overview">
              Twenty-five years of public accounting experience, with a focus on leading large teams through performing and advising on complex client projects around regulatory matters in accounting.
            </Block>
            <Block title="Education and licensing">
              B.S. in Accounting, The Pennsylvania State University (Smeal), 2002. Certified Public Accountant, licensed in Pennsylvania. The individual license number is not published on this website. Firm registration, where required, is confirmed separately and is not implied by this biography.
            </Block>
            <Block title="Professional experience">
              Founder and President, {settings.legalName} (2026–present). The firm was established following the December 1, 2026 acquisition of Narcisi & Company, P.C. That transaction is not a statement that every former client, employee, or open engagement transferred.
            </Block>
            <Block title="Leadership experience">
              Audit Partner, KPMG LLP (2018–2025). Led SEC audit clients and served as engagement partner for three clients with over $8 billion in combined revenue. At KPMG from 2001 to 2018, including as Audit Managing Director from 2015 to 2018, after earlier managerial and junior roles. Prior employment is biographical. It is not a current affiliation and not a guarantee of any result.
            </Block>
            <Block title="Personal">
              Bill is married and has two sons. The detail is offered only so the person is not a résumé. The work of the firm stays professional.
              {settings.founderNote ? ` ${settings.founderNote}` : ""}
            </Block>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-serif text-3xl text-navy">The people of the practice</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-charcoal/80">
          Oberg & Co. is the firm that now stands behind the Willow Grove practice. These are the professionals clients have known, with the roles published by that practice. If you are in the middle of an engagement, call the office and we will tell you who is responsible for it.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {PEOPLE.map((person) => (
            <article key={person.name} className="border-t border-brass pt-4">
              <h3 className="font-serif text-2xl text-navy">{person.name}</h3>
              <p className="mt-1 text-sm tracking-wide text-charcoal/70">{person.role}</p>
              {person.facts.map((fact) => (
                <p key={fact} className="mt-3 text-sm leading-relaxed text-charcoal/80">
                  {fact}
                </p>
              ))}
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-serif text-3xl text-navy">Our values</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {VALUES.map((value) => (
            <article key={value.title}>
              <h3 className="font-serif text-xl text-navy">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{value.text}</p>
            </article>
          ))}
        </div>
      </section>
      <ClosingCta title="Work with an experienced professional." text="A consultation is a conversation about fit. It is not yet an engagement." />
    </Shell>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-serif text-2xl text-navy">{title}</h2>
      <p className="mt-2 leading-relaxed text-charcoal/85">{children}</p>
    </div>
  );
}

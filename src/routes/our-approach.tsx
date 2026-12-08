import { createFileRoute, Link } from "@tanstack/react-router";
import { ClosingCta, PageHero, Shell } from "@/components/site/shell";
import { AFTER_INQUIRY, APPROACH, CHANGING_FIRMS, RESPONSIBILITIES, SEPARATE_ENGAGEMENTS } from "@/lib/firm-data";

export const Route = createFileRoute("/our-approach")({
  head: () => ({
    meta: [
      { title: "Our Approach | Oberg & Co." },
      {
        name: "description",
        content:
          "How an Oberg & Co. engagement starts: a conversation, a written scope and fee, and no filing until you authorize it. Includes what to know when changing accountants.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.obergcpa.com/our-approach" }],
  }),
  component: ApproachPage,
});

function ApproachPage() {
  return (
    <Shell>
      <PageHero
        eyebrow="Our approach"
        title="A more personal approach to professional accounting."
        lede="A useful professional relationship begins with understanding. We listen, decide whether the work fits the firm, set expectations in writing, and then do the work that was agreed."
        crumbs={[{ label: "Our Approach" }]}
      />
      <ol className="mx-auto max-w-3xl space-y-10 px-5 py-16">
        {APPROACH.map((step, index) => (
          <li key={step.title} className="grid grid-cols-[auto_1fr] gap-6">
            <span className="font-serif text-3xl text-brass">0{index + 1}</span>
            <div>
              <h2 className="font-serif text-2xl text-navy">{step.title}</h2>
              <p className="mt-2 leading-relaxed text-charcoal/85">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <section className="border-y border-navy/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-serif text-3xl text-navy md:text-4xl">What happens after you write.</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-charcoal/80">
            The first message should not feel like a black box. It also should not feel like you have already hired the firm.
          </p>
          <ol className="mt-10 grid gap-8 md:grid-cols-3">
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

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-2">
        <div>
          <h2 className="font-serif text-3xl text-navy">What we need from you</h2>
          <ul className="mt-6 space-y-3">
            {RESPONSIBILITIES.yours.map((item) => (
              <li key={item} className="border-l-2 border-brass pl-4 leading-relaxed text-charcoal/85">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-3xl text-navy">What you should expect from us</h2>
          <ul className="mt-6 space-y-3">
            {RESPONSIBILITIES.ours.map((item) => (
              <li key={item} className="border-l-2 border-brass pl-4 leading-relaxed text-charcoal/85">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-navy/10 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-3xl text-navy">How fees are set</h2>
            <p className="mt-4 leading-relaxed text-charcoal/85">
              This site does not publish a rate card. A number without a scope would be a guess, and a guess is not a quote.
            </p>
          </div>
          <div className="space-y-4 leading-relaxed text-charcoal/85 lg:col-span-7">
            <p>
              Fees follow the work: what is included, the condition of the records, and the time that work reasonably takes. The engagement states the fee arrangement before anything starts. Work outside that letter is quoted on its own, not absorbed quietly.
            </p>
            <p>
              The firm does not charge a fee calculated as a percentage of tax saved, and it does not promise a refund or a savings figure. If a matter should be declined, that is the answer you will get.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-serif text-3xl text-navy">Work that needs its own engagement</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-charcoal/80">
          A bookkeeping letter is not a tax return. A tax return is not a planning memo. None of the following is included unless a separate writing says so.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {SEPARATE_ENGAGEMENTS.map((item) => (
            <li key={item} className="border border-navy/10 bg-white px-5 py-4 text-navy">
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section id="changing-firms" className="border-t border-navy/10 bg-white">
        <div className="mx-auto max-w-3xl px-5 py-16">
          <p className="text-xs tracking-widest text-brass uppercase">Changing firms</p>
          <h2 className="mt-2 font-serif text-3xl text-navy md:text-4xl">What actually moves when you change accountants.</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-charcoal/85">
            {CHANGING_FIRMS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-charcoal/70">
            A longer note is in{" "}
            <Link to="/insights/$slug" params={{ slug: "evaluating-your-accounting-relationship" }} className="text-navy underline decoration-brass underline-offset-4">
              what to consider when evaluating your accounting relationship
            </Link>
            . It is educational, not advice for your facts.
          </p>
        </div>
      </section>

      <ClosingCta title="Begin with a conversation." text="Tell us what you need. We will tell you whether Oberg & Co. is the right firm, and what an engagement would cover." />
    </Shell>
  );
}

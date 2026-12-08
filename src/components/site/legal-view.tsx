import { PageHero, Shell } from "@/components/site/shell";
import { getLegal } from "@/lib/legal";

export function LegalView({ path }: { path: string }) {
  const doc = getLegal(path);
  if (!doc) return null;
  return (
    <Shell>
      <PageHero eyebrow={doc.kicker} title={doc.title} crumbs={[{ label: doc.title }]} />
      <article className="mx-auto max-w-3xl space-y-8 px-5 py-12">
        {doc.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-serif text-2xl text-navy">{section.heading}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-charcoal/85">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </article>
    </Shell>
  );
}

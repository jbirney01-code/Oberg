import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero, Shell } from "@/components/site/shell";
import { ARTICLES, getArticle } from "@/lib/firm-data";

export const Route = createFileRoute("/insights/$slug")({
  head: ({ params }) => {
    const article = getArticle(params.slug);
    return {
      meta: [
        { title: article ? `${article.title} | Oberg & Co.` : "Insights | Oberg & Co." },
        { name: "description", content: article?.excerpt ?? "Educational notes from Oberg & Co." },
      ],
      links: article ? [{ rel: "canonical", href: `https://www.obergcpa.com/insights/${article.slug}` }] : [],
    };
  },
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const article = getArticle(slug);
  const [copied, setCopied] = useState(false);
  if (!article) {
    return (
      <Shell>
        <PageHero title="That note is not on the site." crumbs={[{ to: "/insights", label: "Insights" }, { label: "Not found" }]} />
      </Shell>
    );
  }
  const related = ARTICLES.filter((item) => item.slug !== article.slug && item.category === article.category).slice(0, 2);
  const more = related.length ? related : ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 2);
  const share = () => {
    const url = window.location.href;
    void navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
    });
  };
  return (
    <Shell>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        lede={article.excerpt}
        crumbs={[{ to: "/insights", label: "Insights" }, { label: article.title }]}
      />
      <article className="mx-auto max-w-3xl px-5 py-12">
        <p className="text-sm text-charcoal/60">
          {new Date(`${article.date}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} · Bill Oberg, CPA
        </p>
        <div className="mt-8 space-y-5 text-base leading-relaxed text-charcoal/90">
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={share} className="min-h-11 border border-navy/20 px-4 text-sm text-navy">
            {copied ? "Link copied" : "Copy link"}
          </button>
          <a
            className="inline-flex min-h-11 items-center border border-navy/20 px-4 text-sm text-navy"
            href={`mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(`https://www.obergcpa.com/insights/${article.slug}`)}`}
          >
            Email this note
          </a>
        </div>
        <p className="mt-8 border-t border-navy/10 pt-4 text-sm leading-relaxed text-charcoal/70">
          This article is general education. It is not tax, accounting, legal, or investment advice, and it is not a description of any client’s results. Laws change. Please do not rely on it as a filing position.
        </p>
        <h2 className="mt-10 font-serif text-2xl text-navy">Related</h2>
        <ul className="mt-4 space-y-3">
          {more.map((item) => (
            <li key={item.slug}>
              <Link to="/insights/$slug" params={{ slug: item.slug }} className="text-navy underline decoration-brass underline-offset-4">
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </article>
    </Shell>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHero, Shell } from "@/components/site/shell";
import { ARTICLE_CATEGORIES, ARTICLES } from "@/lib/firm-data";

export const Route = createFileRoute("/insights/")({
  head: () => ({
    meta: [
      { title: "Insights | Oberg & Co." },
      {
        name: "description",
        content:
          "Educational notes from Oberg & Co. on tax planning, financial reporting, and the accounting relationship. Not a substitute for advice on your facts.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.obergcpa.com/insights" }],
  }),
  component: InsightsPage,
});

function InsightsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const articles = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return ARTICLES.filter((article) => {
      const inCategory = category === "All" || article.category === category;
      const inText = !needle || `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(needle);
      return inCategory && inText;
    });
  }, [query, category]);

  return (
    <Shell>
      <PageHero
        eyebrow="Insights"
        title="Perspective, information, and accounting notes."
        lede="These articles are original educational drafts. They are not advice for your return, and they do not quote tax rates or filing deadlines."
        crumbs={[{ label: "Insights" }]}
      />
      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <label className="block text-sm text-navy">
            Search
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="mt-2 w-full border border-navy/20 bg-white px-3 py-3 md:w-80"
              type="search"
            />
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Categories">
            {["All", ...ARTICLE_CATEGORIES].map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
                className={`min-h-11 px-3 text-sm ${category === item ? "bg-navy text-white" : "border border-navy/15 bg-white text-navy"}`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <Link key={article.slug} to="/insights/$slug" params={{ slug: article.slug }} className="border border-navy/10 bg-white p-6">
              <p className="text-xs tracking-widest text-brass uppercase">{article.category}</p>
              <h2 className="mt-3 font-serif text-2xl text-navy">{article.title}</h2>
              <p className="mt-2 text-sm text-charcoal/60">{formatDate(article.date)} · Bill Oberg, CPA</p>
              <p className="mt-3 leading-relaxed text-charcoal/80">{article.excerpt}</p>
            </Link>
          ))}
        </div>
        {articles.length === 0 ? <p className="mt-8 text-charcoal/70">No notes match that search.</p> : null}
        <p className="mt-10 text-sm leading-relaxed text-charcoal/70">
          A newsletter is not offered. One will be added only when an email platform and a proper consent process are in place.
        </p>
      </section>
    </Shell>
  );
}

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

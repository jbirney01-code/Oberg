import { o as __toESM } from "./_runtime.mjs";
import { n as ARTICLES, p as getArticle } from "./_ssr/firm-data-Cbxd8bvX.mjs";
import { C as require_jsx_runtime, X as require_react, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as Route$4 } from "./_ssr/router-BunXSyAC.mjs";
import { a as Shell, i as PageHero } from "./_ssr/shell-DW6cRq9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-D63ZlbMv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ArticlePage() {
	const { slug } = Route$4.useParams();
	const article = getArticle(slug);
	const [copied, setCopied] = (0, import_react.useState)(false);
	if (!article) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		title: "That note is not on the site.",
		crumbs: [{
			to: "/insights",
			label: "Insights"
		}, { label: "Not found" }]
	}) });
	const related = ARTICLES.filter((item) => item.slug !== article.slug && item.category === article.category).slice(0, 2);
	const more = related.length ? related : ARTICLES.filter((item) => item.slug !== article.slug).slice(0, 2);
	const share = () => {
		const url = window.location.href;
		navigator.clipboard.writeText(url).then(() => {
			setCopied(true);
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		eyebrow: article.category,
		title: article.title,
		lede: article.excerpt,
		crumbs: [{
			to: "/insights",
			label: "Insights"
		}, { label: article.title }]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "mx-auto max-w-3xl px-5 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-charcoal/60",
				children: [(/* @__PURE__ */ new Date(`${article.date}T12:00:00`)).toLocaleDateString("en-US", {
					month: "long",
					day: "numeric",
					year: "numeric"
				}), " · Bill Oberg, CPA"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 space-y-5 text-base leading-relaxed text-charcoal/90",
				children: article.paragraphs.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph }, paragraph.slice(0, 32)))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-wrap gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: share,
					className: "min-h-11 border border-navy/20 px-4 text-sm text-navy",
					children: copied ? "Link copied" : "Copy link"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "inline-flex min-h-11 items-center border border-navy/20 px-4 text-sm text-navy",
					href: `mailto:?subject=${encodeURIComponent(article.title)}&body=${encodeURIComponent(`https://www.obergcpa.com/insights/${article.slug}`)}`,
					children: "Email this note"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 border-t border-navy/10 pt-4 text-sm leading-relaxed text-charcoal/70",
				children: "This article is general education. It is not tax, accounting, legal, or investment advice, and it is not a description of any client’s results. Laws change. Please do not rely on it as a filing position."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-10 font-serif text-2xl text-navy",
				children: "Related"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 space-y-3",
				children: more.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/insights/$slug",
					params: { slug: item.slug },
					className: "text-navy underline decoration-brass underline-offset-4",
					children: item.title
				}) }, item.slug))
			})
		]
	})] });
}
//#endregion
export { ArticlePage as component };

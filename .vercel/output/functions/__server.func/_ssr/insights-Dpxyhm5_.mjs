import { o as __toESM } from "../_runtime.mjs";
import { n as ARTICLES, r as ARTICLE_CATEGORIES } from "./firm-data-Cbxd8bvX.mjs";
import { C as require_jsx_runtime, X as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Shell, i as PageHero } from "./shell-DW6cRq9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/insights-Dpxyhm5_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function InsightsPage() {
	const [query, setQuery] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("All");
	const articles = (0, import_react.useMemo)(() => {
		const needle = query.trim().toLowerCase();
		return ARTICLES.filter((article) => {
			const inCategory = category === "All" || article.category === category;
			const inText = !needle || `${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(needle);
			return inCategory && inText;
		});
	}, [query, category]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		eyebrow: "Insights",
		title: "Perspective, information, and accounting notes.",
		lede: "These articles are original educational drafts. They are not advice for your return, and they do not quote tax rates or filing deadlines.",
		crumbs: [{ label: "Insights" }]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-6xl px-5 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 md:flex-row md:items-center md:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "block text-sm text-navy",
					children: ["Search", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: query,
						onChange: (event) => setQuery(event.target.value),
						className: "mt-2 w-full border border-navy/20 bg-white px-3 py-3 md:w-80",
						type: "search"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					role: "group",
					"aria-label": "Categories",
					children: ["All", ...ARTICLE_CATEGORIES].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-pressed": category === item,
						onClick: () => setCategory(item),
						className: `min-h-11 px-3 text-sm ${category === item ? "bg-navy text-white" : "border border-navy/15 bg-white text-navy"}`,
						children: item
					}, item))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-6 md:grid-cols-2",
				children: articles.map((article) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/insights/$slug",
					params: { slug: article.slug },
					className: "border border-navy/10 bg-white p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-widest text-brass uppercase",
							children: article.category
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-serif text-2xl text-navy",
							children: article.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 text-sm text-charcoal/60",
							children: [formatDate(article.date), " · Bill Oberg, CPA"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 leading-relaxed text-charcoal/80",
							children: article.excerpt
						})
					]
				}, article.slug))
			}),
			articles.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-8 text-charcoal/70",
				children: "No notes match that search."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-10 text-sm leading-relaxed text-charcoal/70",
				children: "A newsletter is not offered. One will be added only when an email platform and a proper consent process are in place."
			})
		]
	})] });
}
function formatDate(iso) {
	return (/* @__PURE__ */ new Date(`${iso}T12:00:00`)).toLocaleDateString("en-US", {
		month: "long",
		day: "numeric",
		year: "numeric"
	});
}
//#endregion
export { InsightsPage as component };

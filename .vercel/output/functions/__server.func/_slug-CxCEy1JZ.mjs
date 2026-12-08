import { h as getService, u as SERVICES } from "./_ssr/firm-data-Cbxd8bvX.mjs";
import { C as require_jsx_runtime, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { r as Route$2 } from "./_ssr/router-BunXSyAC.mjs";
import { a as Shell, i as PageHero, o as useSettings, r as DisclaimerNote, t as ClosingCta } from "./_ssr/shell-DW6cRq9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-CxCEy1JZ.js
var import_jsx_runtime = require_jsx_runtime();
function ServicePage() {
	const { slug } = Route$2.useParams();
	const settings = useSettings();
	const service = getService(slug);
	if (!service || !settings.publishedServices.includes(service.slug)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		title: "This practice area is not published.",
		lede: "Oberg & Co. does not offer a service merely because a draft exists. Audit and other attest work, in particular, wait on licensing and a decision that the firm is equipped to perform it.",
		crumbs: [{
			to: "/services",
			label: "Services"
		}, { label: "Unpublished" }]
	}) });
	const related = service.related.map((item) => SERVICES.find((entry) => entry.slug === item)).filter((entry) => entry && settings.publishedServices.includes(entry.slug));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Services",
			title: service.headline,
			lede: service.lede,
			crumbs: [{
				to: "/services",
				label: "Services"
			}, { label: service.title }]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-10 lg:col-span-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
						title: "Questions this work addresses",
						items: service.problems
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
						title: "Who it is for",
						items: service.who
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
						title: "What an engagement may include",
						items: service.includes
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
						title: "How we approach it",
						items: service.approach
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-2xl text-navy",
						children: "Questions we hear"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-6",
						children: service.faqs.map((faq) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-base font-medium text-navy",
							children: faq.q
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 leading-relaxed text-charcoal/80",
							children: faq.a
						})] }, faq.q))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DisclaimerNote, {})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "lg:col-span-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border border-navy/10 bg-white p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-2xl text-navy",
						children: "Related"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4 space-y-3",
						children: [related.map((entry) => entry ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/services/$slug",
							params: { slug: entry.slug },
							className: "text-navy underline decoration-brass underline-offset-4",
							children: entry.title
						}) }, entry.slug) : null), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/our-approach",
							className: "text-navy underline decoration-brass underline-offset-4",
							children: "Our approach"
						}) })]
					})]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClosingCta, { title: "Discuss whether this is the right engagement." })
	] });
}
function List({ title, items }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "font-serif text-2xl text-navy",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "mt-4 space-y-3",
		children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
			className: "border-l-2 border-brass pl-4 leading-relaxed text-charcoal/85",
			children: item
		}, item))
	})] });
}
//#endregion
export { ServicePage as component };

import { i as AUDIENCES, m as getAudience } from "./_ssr/firm-data-Cbxd8bvX.mjs";
import { C as require_jsx_runtime, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as Route$1 } from "./_ssr/router-BunXSyAC.mjs";
import { a as Shell, i as PageHero, t as ClosingCta } from "./_ssr/shell-DW6cRq9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-B3t5wf9u.js
var import_jsx_runtime = require_jsx_runtime();
function AudiencePage() {
	const { slug } = Route$1.useParams();
	const audience = getAudience(slug);
	if (!audience) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		title: "We could not find that page.",
		crumbs: [{
			to: "/who-we-serve",
			label: "Who We Serve"
		}, { label: "Not found" }]
	}) });
	const others = AUDIENCES.filter((item) => item.slug !== audience.slug);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Who we serve",
			title: audience.headline,
			lede: audience.summary,
			crumbs: [{
				to: "/who-we-serve",
				label: "Who We Serve"
			}, { label: audience.title }]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 leading-relaxed text-charcoal/85 lg:col-span-8",
				children: [
					audience.paragraphs.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph }, paragraph)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "pt-4 font-serif text-2xl text-navy",
						children: "Matters that often come up"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-3",
						children: audience.matters.map((matter) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "border-l-2 border-brass pl-4",
							children: matter
						}, matter))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "lg:col-span-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border border-navy/10 bg-white p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-xl text-navy",
						children: "Also"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-4 space-y-3 text-sm",
						children: others.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/who-we-serve/$slug",
							params: { slug: item.slug },
							className: "text-navy underline decoration-brass underline-offset-4",
							children: item.title
						}) }, item.slug))
					})]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClosingCta, {})
	] });
}
//#endregion
export { AudiencePage as component };

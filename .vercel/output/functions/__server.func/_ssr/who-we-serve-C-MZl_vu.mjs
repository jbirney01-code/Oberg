import { i as AUDIENCES } from "./firm-data-Cbxd8bvX.mjs";
import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Shell, i as PageHero, t as ClosingCta } from "./shell-DW6cRq9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/who-we-serve-C-MZl_vu.js
var import_jsx_runtime = require_jsx_runtime();
function WhoPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Who we serve",
			title: "Professional guidance for different financial needs.",
			lede: "The useful first step is understanding the circumstances, not forcing a client into a category. These are the conversations the practice is prepared to have.",
			crumbs: [{ label: "Who We Serve" }]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-5 py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 md:grid-cols-2",
				children: AUDIENCES.map((audience) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/who-we-serve/$slug",
					params: { slug: audience.slug },
					className: "border border-navy/10 bg-white p-6 hover:border-navy/30",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-2xl text-navy",
						children: audience.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 leading-relaxed text-charcoal/80",
						children: audience.summary
					})]
				}, audience.slug))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 max-w-3xl border-t border-brass pt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl text-navy",
					children: "Specialized clients"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 leading-relaxed text-charcoal/80",
					children: "Additional industries will be named only when the firm has confirmed that experience. Until then, we do not decorate the site with sectors we have not agreed to claim. If your situation is specific, say so in the consultation and we will tell you whether it is work we should accept."
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClosingCta, {})
	] });
}
//#endregion
export { WhoPage as component };

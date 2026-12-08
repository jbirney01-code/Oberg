import { u as SERVICES } from "./firm-data-Cbxd8bvX.mjs";
import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Shell, i as PageHero, o as useSettings, t as ClosingCta } from "./shell-DW6cRq9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/services-DwxjGwAn.js
var import_jsx_runtime = require_jsx_runtime();
function ServicesPage() {
	const settings = useSettings();
	const published = SERVICES.filter((service) => settings.publishedServices.includes(service.slug));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Services",
			title: "Professional accounting services. Experienced perspective.",
			lede: "Every business and household arrives with different facts. The practice is designed to provide thoughtful accounting services based on those facts — and only after the scope is written down.",
			crumbs: [{ label: "Services" }]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl space-y-6 px-5 py-16",
			children: [published.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "grid gap-4 border-t border-navy/10 py-8 md:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-3xl text-navy md:col-span-4",
					children: service.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "leading-relaxed text-charcoal/85",
							children: service.lede
						}),
						service.attest ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm text-charcoal/70",
							children: "This page describes professional background. It is not an offer of attest services."
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/services/$slug",
							params: { slug: service.slug },
							className: "mt-4 inline-flex min-h-11 items-center text-sm text-navy underline decoration-brass underline-offset-4",
							children: ["Read about ", service.nav.toLowerCase()]
						})
					]
				})]
			}, service.slug)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm leading-relaxed text-charcoal/70",
				children: "Unpublished drafts, including audit and assurance, stay off this list until the firm confirms it is authorized and equipped to perform them. No page is a representation that every visitor is a suitable client."
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClosingCta, {})
	] });
}
//#endregion
export { ServicesPage as component };

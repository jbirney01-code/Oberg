import { g as phoneHref } from "./firm-data-Cbxd8bvX.mjs";
import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Shell, i as PageHero, o as useSettings } from "./shell-DW6cRq9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/clients-Cz5fYbJu.js
var import_jsx_runtime = require_jsx_runtime();
function ClientsPage() {
	const settings = useSettings();
	const portal = safeHttp(settings.portalUrl);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		eyebrow: "Existing clients",
		title: "A secure place for existing clients.",
		lede: "Oberg & Co. uses a designated professional portal for document exchange. This website is not that portal, and it does not keep tax returns or financial statements.",
		crumbs: [{ label: "Existing Clients" }]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "border border-navy/10 bg-white p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-3xl text-navy",
					children: "Client portal"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 leading-relaxed text-charcoal/80",
					children: "When the firm’s portal provider and address are confirmed, the button below opens that site in a new window. There is no password stored here, and no imitation of a login."
				}),
				portal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: portal,
					target: "_blank",
					rel: "noreferrer",
					className: "mt-6 inline-flex min-h-11 items-center bg-navy px-5 text-sm text-white",
					children: "Client portal login"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-6 border border-brass/40 bg-ivory px-4 py-3 text-sm leading-relaxed",
					children: [
						"The portal address has not been connected yet. Please call ",
						settings.phone ? settings.phone : "the office",
						" or email ",
						settings.email,
						" and we will tell you how to send documents today."
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5 leading-relaxed text-charcoal/85",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl text-navy",
					children: "What belongs in the portal"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Document exchange for an accepted engagement, including organizers when your engagement uses them, and invoices if your portal supports payment. Those features depend on the provider, not on this website." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "If you were a client of Narcisi & Company, P.C., do not assume a file moved automatically. Call and we will sort out what continues, under a current engagement." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Questions:",
					" ",
					settings.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "text-navy underline decoration-brass underline-offset-4",
						href: phoneHref(settings.phone),
						children: settings.phone
					}) : null,
					" ",
					settings.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "text-navy underline decoration-brass underline-offset-4",
						href: `mailto:${settings.email}`,
						children: settings.email
					}) : null
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Read the ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/security",
						className: "text-navy underline decoration-brass underline-offset-4",
						children: "security note"
					}),
					" before you send anything sensitive."
				] })
			]
		})]
	})] });
}
function safeHttp(value) {
	try {
		const url = new URL(value);
		if (url.protocol === "https:" || url.protocol === "http:") return url.toString();
	} catch {
		return "";
	}
	return "";
}
//#endregion
export { ClientsPage as component };

import { o as __toESM } from "../_runtime.mjs";
import { s as FAQS } from "./firm-data-Cbxd8bvX.mjs";
import { C as require_jsx_runtime, X as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Shell, i as PageHero } from "./shell-DW6cRq9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/frequently-asked-questions-vBkaH-tZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function FaqPage() {
	const [query, setQuery] = (0, import_react.useState)("");
	const [open, setOpen] = (0, import_react.useState)(FAQS[0]?.q ?? null);
	const items = (0, import_react.useMemo)(() => {
		const needle = query.trim().toLowerCase();
		if (!needle) return FAQS;
		return FAQS.filter((item) => `${item.q} ${item.a} ${item.topic}`.toLowerCase().includes(needle));
	}, [query]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		eyebrow: "Questions",
		title: "Frequently asked questions.",
		lede: "Where a service has not been confirmed, the answer says so. A question on this page is not an engagement.",
		crumbs: [{ label: "Frequently Asked Questions" }]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto max-w-3xl px-5 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm text-navy",
				children: ["Search questions", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: query,
					onChange: (event) => setQuery(event.target.value),
					type: "search",
					className: "mt-2 w-full border border-navy/20 bg-white px-3 py-3"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 divide-y divide-navy/10 border-y border-navy/10",
				children: items.map((item) => {
					const expanded = open === item.q;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "flex min-h-11 w-full items-start justify-between gap-4 py-4 text-left",
						"aria-expanded": expanded,
						onClick: () => setOpen(expanded ? null : item.q),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs tracking-widest text-brass uppercase",
							children: item.topic
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block font-medium text-navy",
							children: item.q
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							className: "text-navy",
							children: expanded ? "–" : "+"
						})]
					}), expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "pb-4 leading-relaxed text-charcoal/85",
						children: item.a
					}) : null] }, item.q);
				})
			}),
			items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-charcoal/70",
				children: "No questions match that search."
			}) : null
		]
	})] });
}
//#endregion
export { FaqPage as component };

import { t as APPROACH } from "./firm-data-Cbxd8bvX.mjs";
import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Shell, i as PageHero, t as ClosingCta } from "./shell-DW6cRq9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/our-approach-CMp0fjDG.js
var import_jsx_runtime = require_jsx_runtime();
function ApproachPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Our approach",
			title: "A more personal approach to professional accounting.",
			lede: "A useful professional relationship begins with understanding. We listen, decide whether the work fits the firm, set expectations in writing, and then do the work that was agreed.",
			crumbs: [{ label: "Our Approach" }]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
			className: "mx-auto max-w-3xl space-y-10 px-5 py-16",
			children: APPROACH.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "grid grid-cols-[auto_1fr] gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-serif text-3xl text-brass",
					children: ["0", index + 1]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-2xl text-navy",
					children: step.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 leading-relaxed text-charcoal/85",
					children: step.text
				})] })]
			}, step.title))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClosingCta, {
			title: "Begin with a conversation.",
			text: "Tell us what you need. We will tell you whether Oberg & Co. is the right firm, and what an engagement would cover."
		})
	] });
}
//#endregion
export { ApproachPage as component };

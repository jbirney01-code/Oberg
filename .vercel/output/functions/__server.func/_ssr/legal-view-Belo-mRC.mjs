import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as getLegal } from "./router-BunXSyAC.mjs";
import { a as Shell, i as PageHero } from "./shell-DW6cRq9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/legal-view-Belo-mRC.js
var import_jsx_runtime = require_jsx_runtime();
function LegalView({ path }) {
	const doc = getLegal(path);
	if (!doc) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		eyebrow: doc.kicker,
		title: doc.title,
		crumbs: [{ label: doc.title }]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className: "mx-auto max-w-3xl space-y-8 px-5 py-12",
		children: doc.sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-serif text-2xl text-navy",
			children: section.heading
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-3 space-y-3 leading-relaxed text-charcoal/85",
			children: section.paragraphs.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph }, paragraph.slice(0, 40)))
		})] }, section.heading))
	})] });
}
//#endregion
export { LegalView as t };

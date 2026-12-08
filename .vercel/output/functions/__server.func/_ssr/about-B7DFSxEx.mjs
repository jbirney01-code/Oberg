import { d as VALUES } from "./firm-data-Cbxd8bvX.mjs";
import { C as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Shell, i as PageHero, o as useSettings, t as ClosingCta } from "./shell-DW6cRq9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-B7DFSxEx.js
var import_jsx_runtime = require_jsx_runtime();
function About() {
	const settings = useSettings();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "About the firm",
			title: "Experience built over 25 years. A personal approach to every relationship.",
			lede: `${settings.tradeName} was founded by Bill Oberg, CPA, to bring a long public-accounting career into a more personal, independent practice.`,
			crumbs: [{ label: "About Us" }]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/images/bill-consult.jpg",
				alt: "Bill Oberg in conversation with a client at the office",
				className: "aspect-[4/3] w-full object-cover",
				width: 1600,
				height: 1200
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4 leading-relaxed text-charcoal/85",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-3xl text-navy",
						children: "Our philosophy"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Good accounting is built on more than technical knowledge. It requires understanding the people, the business, and the decision sitting behind a number." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The philosophy is professional judgment, clear communication, careful detail, and enough patience to learn what this client actually needs. Confidence, without the performance of a national firm or the shortcuts of a storefront tax shop." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Mission, as the practice states it: deliver precise accounting and insightful advisory with confidence. The preferred relationship is one that lasts because it stays useful." })
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-y border-navy/10 bg-white",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/images/bill-portrait.jpg",
							alt: "Bill Oberg, CPA",
							className: "aspect-square w-full object-cover",
							width: 384,
							height: 390
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 font-serif text-2xl text-navy",
							children: "Bill Oberg, CPA"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-charcoal/70",
							children: ["Founder and President, ", settings.legalName]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-8 md:col-span-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Block, {
							title: "Professional overview",
							children: "Twenty-five years of public accounting experience, with a focus on leading large teams through performing and advising on complex client projects around regulatory matters in accounting."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Block, {
							title: "Education and licensing",
							children: "B.S. in Accounting, The Pennsylvania State University (Smeal), 2002. Certified Public Accountant, licensed in Pennsylvania. The individual license number is not published on this website. Firm registration, where required, is confirmed separately and is not implied by this biography."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Block, {
							title: "Professional experience",
							children: [
								"Founder and President, ",
								settings.legalName,
								" (2026–present). The firm was established following the December 1, 2026 acquisition of Narcisi & Company, P.C. That transaction is not a statement that every former client, employee, or open engagement transferred."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Block, {
							title: "Leadership experience",
							children: "Audit Partner, KPMG LLP (2018–2025). Led SEC audit clients and served as engagement partner for three clients with over $8 billion in combined revenue. At KPMG from 2001 to 2018, including as Audit Managing Director from 2015 to 2018, after earlier managerial and junior roles. Prior employment is biographical. It is not a current affiliation and not a guarantee of any result."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Block, {
							title: "Personal",
							children: ["Bill is married and has two sons. The detail is offered only so the person is not a résumé. The work of the firm stays professional.", settings.founderNote ? ` ${settings.founderNote}` : ""]
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-5 py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-serif text-3xl text-navy",
				children: "Our values"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-5",
				children: VALUES.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "font-serif text-xl text-navy",
					children: value.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-charcoal/75",
					children: value.text
				})] }, value.title))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClosingCta, {
			title: "Work with an experienced professional.",
			text: "A consultation is a conversation about fit. It is not yet an engagement."
		})
	] });
}
function Block({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "font-serif text-2xl text-navy",
		children: title
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "mt-2 leading-relaxed text-charcoal/85",
		children
	})] });
}
//#endregion
export { About as component };

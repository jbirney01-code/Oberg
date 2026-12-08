import { c as FIRM, n as ARTICLES, o as DIFFERENTIATORS, t as APPROACH, u as SERVICES } from "./firm-data-Cbxd8bvX.mjs";
import { C as require_jsx_runtime, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Shell, n as ConsultLink, o as useSettings, t as ClosingCta } from "./shell-DW6cRq9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BbxWSbIO.js
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const settings = useSettings();
	const services = SERVICES.filter((service) => settings.publishedServices.includes(service.slug) && !service.attest);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-white",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-widest text-brass uppercase",
						children: FIRM.tagline
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 font-serif text-4xl leading-tight text-navy md:text-6xl",
						children: FIRM.hero
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-5 max-w-xl text-lg leading-relaxed text-charcoal/80",
						children: [settings.tradeName, " brings extensive public accounting experience to a practice where you can actually reach the CPA. Led by Bill Oberg, we provide thoughtful accounting, tax, and financial guidance for clients who need to navigate complexity and make informed decisions."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 font-serif text-xl text-navy",
						children: FIRM.position
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-col gap-3 sm:flex-row",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsultLink, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/services",
							className: "inline-flex min-h-11 items-center justify-center border border-navy/25 px-5 py-3 text-sm font-medium tracking-wide text-navy",
							children: "Explore our services"
						})]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/images/bill-office.jpg",
					alt: "Bill Oberg, CPA, seated in the Oberg & Co. office",
					className: "aspect-[4/3] w-full object-cover",
					width: 1600,
					height: 1200
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
					className: "mt-3 text-sm text-charcoal/70",
					children: "Bill Oberg, CPA, Founder and President"
				})] })]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "mx-auto max-w-6xl px-5 py-16 md:py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-10 md:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-3xl text-navy md:col-span-5 md:text-4xl",
					children: "A different perspective on public accounting."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 text-base leading-relaxed text-charcoal/85 md:col-span-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Accounting is more than numbers and compliance. It is understanding the picture behind them, recognizing the real question, and helping a client decide with better information." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "With 25 years in public accounting, Bill Oberg brings the standards of a large-firm career into an independent practice. The technical experience stays. The distance does not. You work with the person whose name is on the door." })]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-y border-navy/10 bg-white",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-5 py-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col justify-between gap-4 md:flex-row md:items-end",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-widest text-brass uppercase",
							children: "Practice"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 font-serif text-3xl text-navy md:text-4xl",
							children: "Accounting expertise. Practical guidance."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/services",
							className: "text-sm text-navy underline decoration-brass underline-offset-4",
							children: "All services"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10 grid gap-px bg-navy/10 sm:grid-cols-2 lg:grid-cols-3",
						children: services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/services/$slug",
							params: { slug: service.slug },
							className: "bg-white p-6 transition hover:bg-ivory",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-serif text-2xl text-navy",
									children: service.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm leading-relaxed text-charcoal/75",
									children: service.excerpt
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-5 inline-block text-sm text-navy",
									children: "Learn more"
								})
							]
						}, service.slug))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-sm leading-relaxed text-charcoal/70",
						children: "Each area is offered only under a written engagement. Audit and other attest services are not published until the firm confirms it is authorized to perform them."
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/images/bill-portrait.jpg",
				alt: "Portrait of Bill Oberg, CPA",
				className: "aspect-square w-full max-w-md object-cover",
				width: 384,
				height: 390
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-brass uppercase",
					children: "The founder"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 font-serif text-3xl text-navy md:text-4xl",
					children: "Experienced leadership. Personal commitment."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-5 leading-relaxed text-charcoal/85",
					children: [
						"Meet Bill Oberg, CPA, Founder and President of ",
						settings.tradeName,
						". A career of 25 years in public accounting, including senior leadership at KPMG, gives the practice its foundation in accounting, audit, regulatory matters, and complex engagements."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 leading-relaxed text-charcoal/85",
					children: "Leading significant audit engagements and large professional teams is the background. The practice itself is the point: a relationship in which an experienced CPA stays involved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/about",
					className: "mt-6 inline-flex min-h-11 items-center text-sm font-medium text-navy underline decoration-brass underline-offset-8",
					children: "Meet Bill Oberg"
				})
			] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-white",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-5 py-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-3xl text-navy md:text-4xl",
					children: "Experience that makes a difference."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-8 md:grid-cols-2",
					children: DIFFERENTIATORS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "border-t border-brass pt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-serif text-2xl text-navy",
							children: item.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 leading-relaxed text-charcoal/80",
							children: item.text
						})]
					}, item.title))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-5 py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-3xl text-navy md:text-4xl",
						children: "A clear, thoughtful approach."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/our-approach",
						className: "hidden text-sm text-navy underline decoration-brass underline-offset-4 md:inline",
						children: "Learn about our approach"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-10 grid gap-6 md:grid-cols-3",
					children: APPROACH.slice(0, 3).map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-serif text-3xl text-brass",
							children: ["0", index + 1]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-2 font-serif text-xl text-navy",
							children: step.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-charcoal/80",
							children: step.text
						})
					] }, step.title))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/our-approach",
					className: "mt-8 inline-flex min-h-11 items-center text-sm text-navy underline decoration-brass underline-offset-4 md:hidden",
					children: "Learn about our approach"
				})
			]
		}),
		settings.acquisitionPublished ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-y border-navy/10 bg-white",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-3xl text-navy md:text-4xl",
					children: "A new firm. An established foundation."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 leading-relaxed text-charcoal/85",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [settings.tradeName, " was established following the December 1, 2026 acquisition of Narcisi & Company, P.C. The practice brings a new independent identity together with experienced professional leadership."] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "If you were a client of Narcisi & Company, you are welcome to call. An acquisition does not, by itself, transfer every prior client, employee, or engagement. Continuity is discussed individually, in writing, and with confidentiality intact." })]
				})]
			})
		}) : null,
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-5 py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-3xl text-navy",
					children: "From the desk"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/insights",
					className: "text-sm text-navy underline decoration-brass underline-offset-4",
					children: "All insights"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-6 md:grid-cols-3",
				children: ARTICLES.slice(0, 3).map((article) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/insights/$slug",
					params: { slug: article.slug },
					className: "border border-navy/10 bg-white p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs tracking-widest text-brass uppercase",
							children: article.category
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-3 font-serif text-xl text-navy",
							children: article.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-charcoal/75",
							children: article.excerpt
						})
					]
				}, article.slug))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClosingCta, {})
	] });
}
//#endregion
export { Home as component };

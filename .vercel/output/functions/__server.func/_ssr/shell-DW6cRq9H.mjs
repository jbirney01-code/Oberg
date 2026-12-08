import { o as __toESM } from "../_runtime.mjs";
import { a as DEFAULT_SETTINGS, c as FIRM, f as addressLines, g as phoneHref, u as SERVICES } from "./firm-data-Cbxd8bvX.mjs";
import { C as require_jsx_runtime, X as require_react, b as Link, p as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as getPublicSettings } from "./firm-api-B432KjJK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-DW6cRq9H.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SettingsContext = (0, import_react.createContext)(DEFAULT_SETTINGS);
function useSettings() {
	return (0, import_react.useContext)(SettingsContext);
}
var primary = "inline-flex min-h-11 items-center justify-center bg-navy px-5 py-3 text-sm font-medium tracking-wide text-white transition hover:bg-navy/90";
var secondary = "inline-flex min-h-11 items-center justify-center border border-navy/25 bg-white px-5 py-3 text-sm font-medium tracking-wide text-navy transition hover:border-navy";
function ConsultLink({ children = "Schedule a Consultation", variant = "primary", className = "" }) {
	const settings = useSettings();
	const cls = variant === "secondary" ? secondary : variant === "inverse" ? "inline-flex min-h-11 items-center justify-center border border-ivory/40 px-5 py-3 text-sm font-medium tracking-wide text-ivory transition hover:border-ivory" : primary;
	if (settings.bookingUrl) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		className: `${cls} ${className}`,
		href: settings.bookingUrl,
		rel: "noreferrer",
		children
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/contact",
		hash: "consult",
		className: `${cls} ${className}`,
		children
	});
}
var NAV = [
	{
		to: "/about",
		label: "About Us"
	},
	{
		to: "/services",
		label: "Services"
	},
	{
		to: "/who-we-serve",
		label: "Who We Serve"
	},
	{
		to: "/our-approach",
		label: "Our Approach"
	},
	{
		to: "/insights",
		label: "Insights"
	},
	{
		to: "/contact",
		label: "Contact"
	}
];
function Shell({ children }) {
	const [settings, setSettings] = (0, import_react.useState)(DEFAULT_SETTINGS);
	(0, import_react.useEffect)(() => {
		let live = true;
		getPublicSettings().then((next) => {
			if (live && next) setSettings(next);
		}).catch(() => {});
		return () => {
			live = false;
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SettingsContext.Provider, {
		value: settings,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-h-screen bg-ivory text-charcoal",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#main",
					className: "sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-3 focus:text-navy",
					children: "Skip to content"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					id: "main",
					children
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
			]
		})
	});
}
function Header() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const [open, setOpen] = (0, import_react.useState)(false);
	const settings = useSettings();
	(0, import_react.useEffect)(() => {
		setOpen(false);
	}, [pathname]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (event) => {
			if (event.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);
	const active = (to) => pathname === to || to !== "/" && pathname.startsWith(to);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40 border-b border-navy/10 bg-ivory/95 backdrop-blur",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-3",
					"aria-label": `${settings.tradeName} home`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/images/mark.png",
						alt: "",
						className: "h-11 w-11 object-contain"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "leading-tight",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block font-serif text-xl text-navy",
							children: settings.tradeName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block whitespace-nowrap text-xs tracking-wide text-navy/70 uppercase",
							children: FIRM.descriptor
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden items-center gap-5 xl:flex",
					"aria-label": "Primary",
					children: NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						className: `whitespace-nowrap text-sm tracking-wide ${active(item.to) ? "text-navy underline decoration-brass decoration-2 underline-offset-8" : "text-charcoal/80 hover:text-navy"}`,
						"aria-current": active(item.to) ? "page" : void 0,
						children: item.label
					}, item.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hidden items-center gap-2 xl:flex",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/clients",
						className: `${secondary} whitespace-nowrap px-4`,
						children: "Existing Clients"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsultLink, { className: "whitespace-nowrap px-4" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "inline-flex min-h-11 items-center border border-navy/20 px-4 text-sm text-navy xl:hidden",
					"aria-expanded": open,
					"aria-controls": "mobile-nav",
					onClick: () => setOpen((v) => !v),
					children: open ? "Close" : "Menu"
				})
			]
		}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			id: "mobile-nav",
			className: "border-t border-navy/10 bg-ivory px-5 py-4 xl:hidden",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex flex-col",
				"aria-label": "Mobile",
				children: [
					NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: item.to,
						className: "min-h-11 py-3 text-base text-navy",
						children: item.label
					}, item.to)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/clients",
						className: "min-h-11 py-3 text-base text-navy",
						children: "Existing Clients"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-3",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsultLink, { className: "w-full" })
					})
				]
			})
		}) : null]
	});
}
function Footer() {
	const settings = useSettings();
	const lines = addressLines(settings);
	const published = SERVICES.filter((s) => settings.publishedServices.includes(s.slug));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "bg-navy text-ivory",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-serif text-2xl",
							children: settings.tradeName
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm tracking-widest text-brass uppercase",
							children: FIRM.descriptor
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 max-w-xs text-sm leading-relaxed text-ivory/80",
							children: [FIRM.position, " A Pennsylvania practice led by Bill Oberg, CPA."]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-brass uppercase",
					children: "Visit"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 space-y-2 text-sm",
					children: [
						NAV.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: item.to,
							className: "text-ivory/85 hover:text-white",
							children: item.label
						}) }, item.to)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/clients",
							className: "text-ivory/85 hover:text-white",
							children: "Client portal"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/frequently-asked-questions",
							className: "text-ivory/85 hover:text-white",
							children: "Frequently asked questions"
						}) })
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-brass uppercase",
					children: "Practice areas"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-2 text-sm",
					children: published.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/services/$slug",
						params: { slug: service.slug },
						className: "text-ivory/85 hover:text-white",
						children: service.nav
					}) }, service.slug))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-brass uppercase",
					children: "Office"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("address", {
					className: "mt-4 space-y-2 text-sm text-ivory/85 not-italic",
					children: [
						lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block",
							children: line
						}, line)),
						settings.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "block hover:text-white",
							href: phoneHref(settings.phone),
							children: settings.phone
						}) : null,
						settings.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "block hover:text-white",
							href: `mailto:${settings.email}`,
							children: settings.email
						}) : null,
						settings.hours ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block",
							children: settings.hours
						}) : null
					]
				})] })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-ivory/15",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 text-xs leading-relaxed text-ivory/70 md:flex-row md:flex-wrap md:gap-x-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/privacy-policy",
						className: "hover:text-white",
						children: "Privacy Policy"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/terms-of-use",
						className: "hover:text-white",
						children: "Terms of Use"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/professional-disclaimer",
						className: "hover:text-white",
						children: "Professional Disclaimer"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/accessibility",
						className: "hover:text-white",
						children: "Accessibility"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/cookie-policy",
						className: "hover:text-white",
						children: "Cookie Policy"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/security",
						className: "hover:text-white",
						children: "Security"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/admin",
						className: "hover:text-white",
						children: "Firm desk"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "md:ml-auto md:max-w-md",
						children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" ",
							settings.tradeName,
							". Legal pages are drafts pending Pennsylvania counsel. Services are provided only under a written engagement. Submitting a form does not create a client relationship."
						]
					})
				]
			})
		})]
	});
}
function PageHero({ eyebrow, title, lede, crumbs }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-b border-navy/10 bg-white",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-5 py-16 md:py-20",
			children: [
				crumbs && crumbs.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					"aria-label": "Breadcrumb",
					className: "mb-6 text-sm text-charcoal/70",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "hover:text-navy",
							children: "Home"
						}) }), crumbs.map((crumb) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "/"
							}), crumb.to ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: crumb.to,
								className: "hover:text-navy",
								children: crumb.label
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-navy",
								children: crumb.label
							})]
						}, crumb.label))]
					})
				}) : null,
				eyebrow ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-brass uppercase",
					children: eyebrow
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-3 max-w-3xl font-serif text-4xl leading-tight text-navy md:text-5xl",
					children: title
				}),
				lede ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-2xl text-lg leading-relaxed text-charcoal/80",
					children: lede
				}) : null
			]
		})
	});
}
function ClosingCta({ title = "Let’s start a conversation.", text = "Whether you are evaluating your accounting needs or looking for experienced guidance, we welcome the chance to learn what you are trying to decide." }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-navy text-ivory",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-serif text-3xl",
					children: title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 leading-relaxed text-ivory/80",
					children: text
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConsultLink, { variant: "inverse" })]
		})
	});
}
function DisclaimerNote() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "border-t border-navy/10 pt-4 text-sm leading-relaxed text-charcoal/70",
		children: [
			"Services are provided only under a written engagement. Nothing on this page is individualized advice or a promise of a result.",
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/professional-disclaimer",
				className: "text-navy underline decoration-brass underline-offset-4",
				children: "Read the professional disclaimer"
			}),
			"."
		]
	});
}
//#endregion
export { Shell as a, PageHero as i, ConsultLink as n, useSettings as o, DisclaimerNote as r, ClosingCta as t };

import { o as __toESM } from "../_runtime.mjs";
import { f as addressLines, g as phoneHref } from "./firm-data-Cbxd8bvX.mjs";
import { C as require_jsx_runtime, X as require_react, b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { o as submitInquiry } from "./firm-api-B432KjJK.mjs";
import { a as Shell, i as PageHero, o as useSettings } from "./shell-DW6cRq9H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-CU0EfUbE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TYPES = [
	"New client consultation",
	"Existing client",
	"General question",
	"Other"
];
var METHODS = ["Email", "Telephone"];
function ContactForm() {
	const [startedAt] = (0, import_react.useState)(() => Date.now());
	const [pending, setPending] = (0, import_react.useState)(false);
	const [done, setDone] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	async function onSubmit(event) {
		event.preventDefault();
		setError("");
		const form = new FormData(event.currentTarget);
		setPending(true);
		try {
			const result = await submitInquiry({ data: {
				firstName: String(form.get("firstName") ?? ""),
				lastName: String(form.get("lastName") ?? ""),
				company: String(form.get("company") ?? ""),
				email: String(form.get("email") ?? ""),
				phone: String(form.get("phone") ?? ""),
				inquiryType: String(form.get("inquiryType") ?? ""),
				contactMethod: String(form.get("contactMethod") ?? ""),
				message: String(form.get("message") ?? ""),
				consent: form.get("consent") === "on",
				privacy: form.get("privacy") === "on",
				relationship: form.get("relationship") === "on",
				website: String(form.get("website") ?? ""),
				startedAt
			} });
			if (!result.ok) {
				setError(result.error);
				setPending(false);
				return;
			}
			setDone(true);
		} catch {
			setError("We could not send that message. Please call the office or try again.");
			setPending(false);
		}
	}
	if (done) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "border border-navy/15 bg-white p-8",
		role: "status",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "font-serif text-3xl text-navy",
			children: "Thank you. We have your note."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-4 leading-relaxed text-charcoal/80",
			children: "Someone from the firm will follow up using the method you preferred. This submission does not create an accountant-client relationship and does not reserve a meeting time."
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		id: "consult",
		onSubmit,
		className: "space-y-5 border border-navy/15 bg-white p-6 md:p-8",
		noValidate: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-5 md:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "First name",
						name: "firstName",
						required: true,
						autoComplete: "given-name"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Last name",
						name: "lastName",
						required: true,
						autoComplete: "family-name"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Company name",
						name: "company",
						autoComplete: "organization"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Email address",
						name: "email",
						type: "email",
						required: true,
						autoComplete: "email"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Telephone number",
						name: "phone",
						type: "tel",
						autoComplete: "tel"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "block text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-navy",
							children: "Type of inquiry"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							name: "inquiryType",
							required: true,
							defaultValue: "",
							className: inputClass,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: "",
								disabled: true,
								children: "Select one"
							}), TYPES.map((type) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: type }, type))]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "md:col-span-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "text-sm text-navy",
							children: "Preferred contact method"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 flex flex-wrap gap-4",
							children: METHODS.map((method) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "inline-flex min-h-11 items-center gap-2 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "radio",
									name: "contactMethod",
									value: method,
									required: true,
									className: "size-4 accent-navy"
								}), method]
							}, method))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "block text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-navy",
					children: "Brief description of your needs"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					name: "message",
					required: true,
					rows: 6,
					className: inputClass
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "border border-brass/50 bg-ivory px-4 py-3 text-sm leading-relaxed text-charcoal/80",
				children: "Do not send Social Security numbers, tax identification numbers, bank details, tax returns, or other confidential financial documents through this form."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-3 text-sm leading-relaxed",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					name: "relationship",
					required: true,
					className: "mt-1 size-4 accent-navy"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I understand that submitting this form does not establish an accountant-client relationship." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-3 text-sm leading-relaxed",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					name: "privacy",
					required: true,
					className: "mt-1 size-4 accent-navy"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"I have read the",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/privacy-policy",
						className: "text-navy underline decoration-brass underline-offset-4",
						children: "Privacy Policy"
					}),
					" ",
					"and agree to be contacted about this inquiry."
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "flex items-start gap-3 text-sm leading-relaxed",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "checkbox",
					name: "consent",
					required: true,
					className: "mt-1 size-4 accent-navy"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "I consent to Oberg & Co. contacting me by the method I selected." })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute -left-[9999px] h-0 w-0 overflow-hidden",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Website", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					name: "website",
					tabIndex: -1,
					autoComplete: "off"
				})] })
			}),
			error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "text-sm text-navy",
				children: error
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				disabled: pending,
				className: "inline-flex min-h-11 items-center bg-navy px-6 text-sm font-medium tracking-wide text-white disabled:opacity-60",
				children: pending ? "Sending…" : "Send message"
			})
		]
	});
}
var inputClass = "mt-2 w-full border border-navy/20 bg-ivory px-3 py-3 text-base text-charcoal outline-none focus:border-navy";
function Field({ label, name, type = "text", required, autoComplete }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "text-navy",
			children: [label, required ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-brass",
				children: " *"
			}) : null]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			name,
			type,
			required,
			autoComplete,
			className: inputClass
		})]
	});
}
function ContactPage() {
	const settings = useSettings();
	const lines = addressLines(settings);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		eyebrow: "Contact",
		title: "Let’s start a conversation.",
		lede: "Every professional relationship starts with a conversation. Tell us a little about your needs, and we will follow up to discuss whether Oberg & Co. may be an appropriate fit.",
		crumbs: [{ label: "Contact" }]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "lg:col-span-7",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactForm, {})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "space-y-6 lg:col-span-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border border-navy/10 bg-white p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-2xl text-navy",
						children: "Office"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("address", {
						className: "mt-4 space-y-2 text-sm not-italic leading-relaxed text-charcoal/85",
						children: [
							lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block",
								children: line
							}, line)),
							settings.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "block text-navy",
								href: phoneHref(settings.phone),
								children: settings.phone
							}) : null,
							settings.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "block text-navy",
								href: `mailto:${settings.email}`,
								children: settings.email
							}) : null,
							settings.hours ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block",
								children: settings.hours
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block",
								children: "Call or write to arrange a time. Office hours are confirmed when you speak with the firm."
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/images/bill-consult.jpg",
					alt: "A consultation at Oberg & Co.",
					className: "aspect-[4/3] w-full object-cover"
				}),
				settings.bookingUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: settings.bookingUrl,
					className: "inline-flex min-h-11 items-center bg-navy px-5 text-sm text-white",
					rel: "noreferrer",
					children: "Open the scheduling page"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-charcoal/70",
					children: "A scheduling provider is not connected. This form is how you request a consultation. It does not display or reserve appointment times."
				})
			]
		})]
	})] });
}
//#endregion
export { ContactPage as component };

import { o as __toESM } from "../_runtime.mjs";
import { l as LAUNCH_CHECKLIST, u as SERVICES } from "./firm-data-Cbxd8bvX.mjs";
import { a as hasGateSessionMarker } from "./server-D9PzeEqs.mjs";
import { C as require_jsx_runtime, X as require_react, x as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as saveSettings, n as claimDesk, r as getDesk, t as addAdmin } from "./firm-api-B432KjJK.mjs";
import { i as signOut, t as authClient } from "./client-IWHfIGH2.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-ThFY8UQd.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	return useSessionUserState();
}
function useSessionUserState() {
	const { data, isPending } = authClient.useSession();
	const id = data?.user.id;
	const displayName = data?.user.name ?? null;
	const primaryEmail = data?.user.email ?? null;
	const profileImageUrl = data?.user.image ?? null;
	const user = (0, import_react.useMemo)(() => id ? {
		id,
		displayName,
		primaryEmail,
		profileImageUrl,
		isDevFallback: false
	} : null, [
		id,
		displayName,
		primaryEmail,
		profileImageUrl
	]);
	return (0, import_react.useMemo)(() => ({
		user,
		isPending
	}), [user, isPending]);
}
/**
* Convenience view of `useCurrentUserState().user` for display (e.g.
* `user?.displayName ?? "Guest"`). NOTE: `null` means *loading OR signed out* —
* for redirects/guards use `useCurrentUserState()` and check `isPending`.
*/
function useCurrentUser() {
	return useCurrentUserState().user;
}
var subscribeToNothing = () => () => {};
var noGateSessionOnServer = () => false;
/**
* Auth state components — plain wrappers around `useCurrentUserState()`.
*
* With auth on, visitors are signed out until they authenticate — in the sandbox
* live preview too, which does real sign-in. The shared dev user appears only
* when auth is disabled (`VITE_AUTH_ENABLED=false`, the shipped default).
* While the session is still resolving, gates that care about signed-out state
* render nothing so there's no signed-out flash on hard reload.
*/
/** Where `RedirectToSignIn` sends signed-out visitors. Create this route. */
var SIGN_IN_PATH = "/login";
/**
* Client-side redirect to the sign-in route (TanStack `<Navigate>` — NOT a full
* `window.location` reload). A hard navigation re-bootstraps the SPA and re-runs
* session loading, which feels like a second "Loading…" on /login.
*
* Guard routes by waiting out `isPending` first (see `use-current-user`), then
* render this.
*/
function RedirectToSignIn({ to = SIGN_IN_PATH }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to });
}
/**
* Minimal signed-in identity chip + sign-out. Restyle freely (see the
* `design-ui` skill). Sign-out is only shown when auth is enabled (the
* disabled-auth dev user has nothing to sign out of) and the session is not
* gate-materialized — behind the gate the next request signs the viewer
* straight back in, so a sign-out control there is a broken loop.
*/
function UserButton() {
	const user = useCurrentUser();
	const [signingOut, setSigningOut] = (0, import_react.useState)(false);
	const gateSession = (0, import_react.useSyncExternalStore)(subscribeToNothing, hasGateSessionMarker, noGateSessionOnServer);
	if (!user) return null;
	const label = user.displayName ?? user.primaryEmail ?? "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [
			user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: user.profileImageUrl,
				alt: "",
				className: "h-8 w-8 rounded-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-8 w-8 place-items-center rounded-full bg-black/10 text-sm font-medium dark:bg-white/20",
				children: label.charAt(0).toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium",
				children: label
			}),
			!gateSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: signingOut,
				onClick: () => {
					setSigningOut(true);
					signOut().catch(() => setSigningOut(false));
				},
				className: "cursor-pointer text-sm underline-offset-4 opacity-70 hover:underline disabled:cursor-wait disabled:no-underline",
				children: signingOut ? "Signing out…" : "Sign out"
			})
		]
	});
}
function AdminPage() {
	const { user, isPending } = useCurrentUserState();
	if (isPending) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-screen bg-ivory px-6 py-16 text-navy",
		children: "Opening the firm desk…"
	});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RedirectToSignIn, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Desk, {});
}
function Desk() {
	const [tab, setTab] = (0, import_react.useState)("inquiries");
	const [email, setEmail] = (0, import_react.useState)("");
	const [needsClaim, setNeedsClaim] = (0, import_react.useState)(false);
	const [authorized, setAuthorized] = (0, import_react.useState)(false);
	const [settings, setSettings] = (0, import_react.useState)(null);
	const [inquiries, setInquiries] = (0, import_react.useState)([]);
	const [admins, setAdmins] = (0, import_react.useState)([]);
	const [message, setMessage] = (0, import_react.useState)("");
	const [newAdmin, setNewAdmin] = (0, import_react.useState)("");
	async function refresh() {
		const desk = await getDesk();
		setEmail(desk.email);
		setNeedsClaim(desk.needsClaim);
		setAuthorized(desk.authorized);
		setSettings(desk.settings);
		setInquiries(desk.inquiries);
		setAdmins(desk.admins);
	}
	(0, import_react.useEffect)(() => {
		let live = true;
		getDesk().then((desk) => {
			if (!live) return;
			setEmail(desk.email);
			setNeedsClaim(desk.needsClaim);
			setAuthorized(desk.authorized);
			setSettings(desk.settings);
			setInquiries(desk.inquiries);
			setAdmins(desk.admins);
		}).catch(() => setMessage("The desk could not be opened. Sign in again if this persists."));
		return () => {
			live = false;
		};
	}, []);
	async function claim() {
		const result = await claimDesk();
		if (!result.ok) {
			setMessage(result.error);
			return;
		}
		setMessage("This account is now the firm administrator. Add Bill’s address before anyone else can sign in.");
		await refresh();
	}
	async function persist(event) {
		event.preventDefault();
		if (!settings) return;
		const result = await saveSettings({ data: settings });
		setMessage(result.ok ? "Saved." : result.error);
		if (result.ok) await refresh();
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-screen bg-ivory text-charcoal",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "border-b border-navy/10 bg-white",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs tracking-widest text-brass uppercase",
					children: "Firm desk"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "font-serif text-3xl text-navy",
					children: "Oberg & Co."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-5xl px-5 py-8",
			children: [message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-4 border border-brass/40 bg-white px-4 py-3 text-sm",
				children: message
			}) : null, !authorized ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "max-w-xl border border-navy/10 bg-white p-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-serif text-2xl text-navy",
						children: needsClaim ? "Establish firm access" : "Not authorized"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-charcoal/80",
						children: needsClaim ? `Signed in as ${email || "this account"}. The first account to claim the desk becomes the administrator. Do this from the account that should control inquiries and published services.` : `${email || "This account"} is not on the administrator list.`
					}),
					needsClaim ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => void claim(),
						className: "mt-5 min-h-11 bg-navy px-5 text-sm text-white",
						children: "Claim firm desk"
					}) : null
				]
			}) : settings ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex flex-wrap gap-2",
					role: "tablist",
					children: [
						["inquiries", "Inquiries"],
						["details", "Practice details"],
						["publishing", "Publishing"],
						["launch", "Before launch"]
					].map(([id, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"aria-selected": tab === id,
						onClick: () => setTab(id),
						className: `min-h-11 px-4 text-sm ${tab === id ? "bg-navy text-white" : "border border-navy/15 bg-white text-navy"}`,
						children: label
					}, id))
				}),
				tab === "inquiries" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-6 space-y-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-charcoal/70",
							children: "Messages stay in this desk. They are not emailed until a mail provider is connected, and they are not shown on the public site."
						}),
						inquiries.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "border border-navy/10 bg-white p-6 text-sm",
							children: "No inquiries yet."
						}) : null,
						inquiries.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "border border-navy/10 bg-white p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "font-medium text-navy",
									children: [
										item.firstName,
										" ",
										item.lastName,
										item.company ? ` · ${item.company}` : ""
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1 text-sm text-charcoal/70",
									children: [
										item.inquiryType,
										" · prefers ",
										item.contactMethod,
										" · ",
										item.email,
										item.phone ? ` · ${item.phone}` : "",
										" · ",
										item.createdAt
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 whitespace-pre-wrap text-sm leading-relaxed",
									children: item.message
								})
							]
						}, item.id))
					]
				}) : null,
				tab === "details" || tab === "publishing" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: (event) => void persist(event),
					className: "mt-6 space-y-4 border border-navy/10 bg-white p-6",
					children: [tab === "details" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 md:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Trade name",
								value: settings.tradeName,
								onChange: (value) => setSettings({
									...settings,
									tradeName: value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Legal entity name",
								value: settings.legalName,
								onChange: (value) => setSettings({
									...settings,
									legalName: value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Email",
								value: settings.email,
								onChange: (value) => setSettings({
									...settings,
									email: value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Telephone",
								value: settings.phone,
								onChange: (value) => setSettings({
									...settings,
									phone: value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Street",
								value: settings.street,
								onChange: (value) => setSettings({
									...settings,
									street: value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "City",
								value: settings.city,
								onChange: (value) => setSettings({
									...settings,
									city: value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "State",
								value: settings.region,
								onChange: (value) => setSettings({
									...settings,
									region: value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Postal code",
								value: settings.postalCode,
								onChange: (value) => setSettings({
									...settings,
									postalCode: value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Office hours",
								value: settings.hours,
								onChange: (value) => setSettings({
									...settings,
									hours: value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Public site origin",
								value: settings.siteOrigin,
								onChange: (value) => setSettings({
									...settings,
									siteOrigin: value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Client portal URL",
								value: settings.portalUrl,
								onChange: (value) => setSettings({
									...settings,
									portalUrl: value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Consultation booking URL",
								value: settings.bookingUrl,
								onChange: (value) => setSettings({
									...settings,
									bookingUrl: value
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block text-sm md:col-span-2",
								children: ["Founder note added to the biography", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: settings.founderNote,
									onChange: (event) => setSettings({
										...settings,
										founderNote: event.target.value
									}),
									rows: 4,
									className: "mt-2 w-full border border-navy/20 px-3 py-3"
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "font-serif text-2xl text-navy",
						children: "Published practice areas"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 space-y-3",
						children: [SERVICES.map((service) => {
							const checked = settings.publishedServices.includes(service.slug);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-start gap-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "checkbox",
									className: "mt-1 size-4 accent-navy",
									checked,
									onChange: () => {
										const next = checked ? settings.publishedServices.filter((slug) => slug !== service.slug) : [...settings.publishedServices, service.slug];
										setSettings({
											...settings,
											publishedServices: next
										});
									}
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [service.title, service.attest ? " — attest, leave off until licensing is confirmed" : ""] })]
							}, service.slug);
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-start gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								className: "mt-1 size-4 accent-navy",
								checked: settings.acquisitionPublished,
								onChange: () => setSettings({
									...settings,
									acquisitionPublished: !settings.acquisitionPublished
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Publish the Narcisi & Company acquisition note" })]
						})]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "min-h-11 bg-navy px-5 text-sm text-white",
						children: "Save"
					})]
				}) : null,
				tab === "details" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-6 border border-navy/10 bg-white p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-serif text-2xl text-navy",
							children: "Administrators"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 text-sm",
							children: admins.map((admin) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: admin }, admin))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "mt-4 flex flex-col gap-3 sm:flex-row",
							onSubmit: async (event) => {
								event.preventDefault();
								const result = await addAdmin({ data: newAdmin });
								setMessage(result.ok ? "Administrator added." : result.error);
								if (result.ok) {
									setNewAdmin("");
									await refresh();
								}
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex-1 text-sm",
								children: ["Add an email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									value: newAdmin,
									onChange: (event) => setNewAdmin(event.target.value),
									className: "mt-2 w-full border border-navy/20 px-3 py-3"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "min-h-11 self-end border border-navy px-4 text-sm text-navy",
								children: "Add"
							})]
						})
					]
				}) : null,
				tab === "launch" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "mt-6 space-y-4",
					children: [LAUNCH_CHECKLIST.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "border border-navy/10 bg-white p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-baseline justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-medium text-navy",
								children: row.item
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs tracking-widest text-brass uppercase",
								children: row.state
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-charcoal/80",
							children: row.detail
						})]
					}, row.item)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm leading-relaxed text-charcoal/70",
						children: "References for counsel: the Pennsylvania State Board of Accountancy, the Pennsylvania CPA Law, and IRS Circular 230. This desk does not print a firm license number that was never supplied."
					})]
				}) : null
			] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Loading the desk…" })]
		})]
	});
}
function Field({ label, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block text-sm",
		children: [label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			value,
			onChange: (event) => onChange(event.target.value),
			className: "mt-2 w-full border border-navy/20 px-3 py-3"
		})]
	});
}
//#endregion
export { AdminPage as component };

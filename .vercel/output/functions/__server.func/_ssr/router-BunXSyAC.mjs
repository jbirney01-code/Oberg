import { o as __toESM } from "../_runtime.mjs";
import { a as DEFAULT_SETTINGS, c as FIRM, h as getService, i as AUDIENCES, m as getAudience, n as ARTICLES, p as getArticle } from "./firm-data-Cbxd8bvX.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { L as string, N as number, P as object, R as union, j as literal } from "../_libs/@better-auth/core+[...].mjs";
import { n as auth } from "./server-D9PzeEqs.mjs";
import { C as require_jsx_runtime, S as useRouter, X as require_react, _ as lazyRouteComponent, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, v as createFileRoute, y as createRootRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as TriangleAlert } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BunXSyAC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var styles_default = "/assets/styles-kgk5bEEJ.css";
var Route$23 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Oberg & Co. | Certified Public Accountants" },
			{
				name: "description",
				content: "Oberg & Co. is a Pennsylvania CPA practice led by Bill Oberg, CPA. Big-firm experience, personal attention, and an independent perspective."
			},
			{
				name: "theme-color",
				content: "#0A2540"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,500;0,600;1,500&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$19 = () => import("./routes-BbxWSbIO.mjs");
var Route$22 = createFileRoute("/")({
	head: () => ({
		meta: [{ title: "Oberg & Co. | Certified Public Accountants in Willow Grove" }, {
			name: "description",
			content: "Bill Oberg, CPA — 25 years in public accounting, including KPMG audit leadership — founded Oberg & Co. in Willow Grove, Pennsylvania. Personal attention. Independent perspective."
		}],
		links: [{
			rel: "canonical",
			href: "https://www.obergcpa.com/"
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": ["AccountingService", "ProfessionalService"],
				name: "Oberg & Co.",
				description: FIRM.position,
				url: "https://www.obergcpa.com/",
				telephone: "+1-215-657-0200",
				email: "bill.oberg@obergcpa.com",
				address: {
					"@type": "PostalAddress",
					streetAddress: "319 Easton Rd",
					addressLocality: "Willow Grove",
					addressRegion: "PA",
					postalCode: "19090",
					addressCountry: "US"
				},
				areaServed: "Pennsylvania",
				founder: {
					"@type": "Person",
					name: "Bill Oberg",
					jobTitle: "Founder and President",
					alumniOf: "The Pennsylvania State University"
				}
			})
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$19, "component")
});
var $$splitComponentImporter$18 = () => import("./about-B7DFSxEx.mjs");
var Route$21 = createFileRoute("/about")({
	head: () => ({
		meta: [{ title: "About Us | Oberg & Co." }, {
			name: "description",
			content: "Bill Oberg, CPA, founded Oberg & Co. after 25 years in public accounting, including service as a KPMG Audit Partner and Audit Managing Director."
		}],
		links: [{
			rel: "canonical",
			href: "https://www.obergcpa.com/about"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$18, "component")
});
var DRAFT = "This page is an initial draft for review by qualified Pennsylvania counsel and by the firm’s professional-liability or compliance advisors. It is not a representation that the website or the firm is compliant with every applicable rule. Details that were not supplied — including a firm license number — are omitted rather than invented.";
var LEGAL = [
	{
		path: "/privacy-policy",
		title: "Privacy Policy",
		description: "How Oberg & Co. handles information collected through this website.",
		kicker: "Draft for counsel review",
		sections: [
			{
				heading: "Status of this policy",
				paragraphs: [DRAFT, "Effective date: a final effective date will be inserted when this draft is approved. Until then, the practices below describe how this website is actually built."]
			},
			{
				heading: "Who this policy covers",
				paragraphs: ["This policy describes the public website of Oberg & Co. (the trade name used with the Heritage Circle lockup). The legal entity is expected to be Oberg & Co. Corp., subject to confirmation of the registered name. It does not describe the privacy practices of a client portal, a bank, or any other site we link to.", "Questions about this policy may be sent to bill.oberg@obergcpa.com or by mail to 319 Easton Rd, Willow Grove, PA 19090, until a different privacy contact is designated."]
			},
			{
				heading: "Information you submit",
				paragraphs: ["The contact form asks for your name, company if you have one, email address, telephone number, the type of inquiry, how you prefer to be contacted, and a short description of your needs. It also records that you acknowledged the privacy policy and that a form submission does not create an accountant-client relationship.", "Do not submit Social Security numbers, employer identification numbers, bank account numbers, tax returns, or other sensitive financial records through the form. If a message appears to contain a Social Security number, it is refused. The form is a way to request a conversation, not a way to transmit a file."]
			},
			{
				heading: "Information collected automatically",
				paragraphs: ["Like most websites, the host may process an IP address, browser type, and similar technical data in server logs in order to deliver the pages and to protect the form from abuse. This site does not install advertising cookies or a third-party analytics product. If that changes, this policy and the cookie notice will be updated first, and consent will be requested where it is required.", "If you sign in to the firm desk, the authentication system may store a session cookie or, in some embedded previews, a session token, so that an authorized person stays signed in. That is an essential function of the desk, not a marketing tool."]
			},
			{
				heading: "How information is used",
				paragraphs: ["Inquiry information is used to respond to you, to decide whether the firm can accept an engagement, and to keep an ordinary record of that correspondence. It is not used to build a marketing profile, and it is not sold.", "Firm-desk sign-in information is used only to control access to inquiries and to the editable practice details."]
			},
			{
				heading: "How information is shared",
				paragraphs: ["Inquiry records are visible to people the firm has authorized on the firm desk. They may also be stored by the hosting and database providers that operate this website, solely so the site can function. We do not authorize those providers to use inquiry content for their own marketing.", "We may disclose information if a law, a professional standard, or a legal process requires it, or if disclosure is needed to protect the firm, a client, or the public from harm. A professional engagement, once accepted, is governed by its own confidentiality terms, which are stricter than this website policy and are not created by it."]
			},
			{
				heading: "Storage, security, and retention",
				paragraphs: ["When the site is served over HTTPS, information you submit is encrypted in transit. Stored records are kept in the site database, which is not a public page. We do not claim that storage is immune from unauthorized access, that every backup is encrypted, or that records are automatically deleted on a fixed date.", "A formal retention schedule has not been adopted. Inquiry records are kept long enough to respond and to maintain an ordinary business record of the contact, and then for any longer period a professional or legal requirement imposes. A specific period will be added here after counsel review. You may ask us to correct a contact record you submitted; whether a record can be deleted depends on whether we still need it."]
			},
			{
				heading: "Accounting and tax information",
				paragraphs: ["Information you eventually provide under an engagement — returns, workpapers, identification — is confidential professional information. It is not collected by this marketing site. It should move only through a method the firm designates, typically a client portal operated by a specialist provider. That provider’s terms will govern the portal. This website does not store those files."]
			},
			{
				heading: "Children",
				paragraphs: ["This website is not directed to children under 13, and we do not knowingly collect their personal information."]
			},
			{
				heading: "Your choices and other sites",
				paragraphs: ["You may decline optional cookies by not using a future analytics tool we have not installed. You may ask questions or request a correction using the contact details above. Links to the Pennsylvania State Board of Accountancy, the IRS, or any other site leave this policy behind.", "If this policy changes, the revised draft or the approved version will be posted on this page with an updated status note."]
			}
		]
	},
	{
		path: "/terms-of-use",
		title: "Terms of Use",
		description: "The terms that apply to use of the Oberg & Co. website.",
		kicker: "Draft for counsel review",
		sections: [
			{
				heading: "Status of these terms",
				paragraphs: [DRAFT]
			},
			{
				heading: "Acceptance",
				paragraphs: ["By using this website you agree to these terms. If you do not agree, please do not use the site. We may update the terms by posting a new version. Professional services are not governed by these website terms. They are governed only by an engagement agreement the firm has accepted and you have signed."]
			},
			{
				heading: "Permitted use",
				paragraphs: ["You may use the site to learn about the practice, read educational articles, and request a consultation. You may not misuse the form, attempt to break into the firm desk, scrape the site in a way that degrades it, or present our materials as your own."]
			},
			{
				heading: "Intellectual property",
				paragraphs: ["The Heritage Circle name, logo, and the text of this website belong to the firm or are used with permission. You may share a link to an article. You may not copy the site design, logo, or articles for a commercial use without written consent. Trademarks of other firms, including KPMG, remain their owners’. Mention of prior employment is biographical and is not a suggestion of a current affiliation."]
			},
			{
				heading: "No professional relationship",
				paragraphs: ["Reading this website, creating a bookmark, or submitting the contact form does not make you a client. It does not create an accountant-client relationship, a fiduciary duty, or an obligation to monitor your affairs. A relationship begins only when the firm accepts an engagement and the applicable agreement is executed.", "Do not send confidential information through the form in the hope that sending it creates a duty. It does not, and the form is the wrong channel."]
			},
			{
				heading: "Educational information",
				paragraphs: ["Articles and service descriptions are general. They are not individualized tax, accounting, legal, or investment advice, and they are not a recommendation to take a position on a return. Tax law changes. Nothing here states a current rate, a current deadline, or a result you should expect."]
			},
			{
				heading: "Availability, links, and liability",
				paragraphs: [
					"The site is provided as available. We may change or withdraw pages, including unpublished practice areas, without notice. Links to other sites are for convenience. We do not control them.",
					"To the extent the law allows, the firm is not liable for damages arising only from your use of the public website, including reliance on a general article. This limitation does not apply where the law does not allow it to apply, and it does not limit duties that exist only under a signed engagement. You agree to indemnify the firm against claims arising from your misuse of the site or from confidential data you chose to submit through the public form, again only to the extent the law allows that agreement.",
					"These terms are drafted with the Commonwealth of Pennsylvania in mind. A final governing-law and venue clause should be settled by counsel before publication is treated as complete. We have not selected an exclusive court in this draft."
				]
			},
			{
				heading: "Contact",
				paragraphs: ["Questions about these terms: bill.oberg@obergcpa.com, or Oberg & Co., 319 Easton Rd, Willow Grove, PA 19090."]
			}
		]
	},
	{
		path: "/professional-disclaimer",
		title: "Professional Disclaimer",
		description: "Important limits on what this website is, and what it is not.",
		kicker: "Please read this",
		sections: [
			{
				heading: "General information",
				paragraphs: ["Website content is provided for general informational and educational purposes. It should not be construed as individualized accounting, tax, legal, investment, or financial advice. You should not act on an article, a headline, or a service description without advice that is based on your own facts."]
			},
			{
				heading: "No professional relationship",
				paragraphs: ["Viewing this website, submitting a general inquiry, or communicating through the website does not establish an accountant-client relationship. A professional relationship is established only through the firm’s acceptance of an engagement and execution of the applicable engagement agreement."]
			},
			{
				heading: "Tax information",
				paragraphs: ["Tax laws and regulations change. General information on this website may not reflect the latest legal or regulatory developments, and it deliberately avoids quoting rates and deadlines that would go stale. Obtain advice for your own circumstances before you file, pay, or take a position."]
			},
			{
				heading: "No guarantee of results",
				paragraphs: ["Bill Oberg’s experience, including his years at KPMG and the engagements he led there, does not guarantee any financial, tax, audit, or business outcome for a client of Oberg & Co. Past roles at another firm are not a statement of that firm’s current relationship with him, and they are not a promise that similar work will be accepted here."]
			},
			{
				heading: "Engagement scope and licensing",
				paragraphs: [
					"The specific services, responsibilities, deliverables, and limitations of professional services are governed by the applicable engagement agreement. Practice areas described on this site are not a menu that obliges the firm to accept every request.",
					"The firm does not publish a CPA-firm license number because one has not been supplied for this website. Audit and other attest services are not offered unless the firm separately confirms that it is authorized and equipped to provide them. Individual licensure in Pennsylvania is not treated as permission to advertise every public-accounting service.",
					"The Pennsylvania State Board of Accountancy regulates certified public accountants and firms. IRS Circular 230 governs practice before the Internal Revenue Service. Nothing on this website is a claim of special governmental status."
				]
			}
		]
	},
	{
		path: "/accessibility",
		title: "Accessibility Statement",
		description: "Oberg & Co.’s aim for an accessible website, and how to report a barrier.",
		kicker: "WCAG 2.2 AA is the target",
		sections: [
			{
				heading: "Our aim",
				paragraphs: ["Oberg & Co. wants this website to be usable by the widest practical range of visitors, including people with disabilities. The design and build target is the Web Content Accessibility Guidelines (WCAG) 2.2, Level AA. This statement is not a claim that an independent audit has certified full conformance. No such audit has been completed."]
			},
			{
				heading: "What we paid attention to",
				paragraphs: ["Pages use headings in order, skip to content, and buttons and links that can be reached by keyboard. Focus is visible. Form fields have labels. The mobile navigation can be closed with the Escape key. Meaningful photographs of Bill Oberg have text alternatives. Color is navy, brass, ivory, and charcoal, chosen for a document-like contrast rather than decoration. Type is set in a readable size and can be enlarged by the browser. Layouts reflow on a phone without a horizontal scrollbar as a design requirement.", "If we publish documents later, we will provide an accessible format or an alternate on request. We do not currently offer a library of downloadable PDFs as client deliverables on this site."]
			},
			{
				heading: "Report a barrier",
				paragraphs: ["If you cannot use a page, email bill.oberg@obergcpa.com with the page address and what you were trying to do. You may also call 215-657-0200. We will look at the barrier and respond with a practical alternative for the information you needed. Please do not include confidential tax records in an accessibility report."]
			}
		]
	},
	{
		path: "/cookie-policy",
		title: "Cookie Policy",
		description: "What this website does, and does not, store in cookies.",
		kicker: "No advertising cookies are installed",
		sections: [
			{
				heading: "The short version",
				paragraphs: ["The public pages do not set analytics cookies or marketing cookies. There is no cookie banner, because there is no nonessential tracker to accept or refuse. If we add one later, we will ask first where the law requires it, and we will update this page."]
			},
			{
				heading: "Essential cookies",
				paragraphs: ["If you sign in to the firm desk, the authentication provider may set a session cookie so the sign-in persists. In some embedded previews, a session token is stored by the browser for the same reason. These are essential to the desk. They are not used to advertise to you. Visitors who never open the firm desk are not asked to sign in."]
			},
			{
				heading: "What we do not use",
				paragraphs: ["We do not use advertising cookies, social pixels, or a third-party analytics suite on this site. We do not claim “we use cookies” as a generic legal habit when the public site does not.", "Your browser can block cookies. Blocking essential sign-in cookies will only affect the firm desk, not the public pages."]
			}
		]
	},
	{
		path: "/security",
		title: "Client Communication & Security",
		description: "How to send confidential documents, and how to treat unexpected messages.",
		kicker: "No channel is absolutely secure",
		sections: [
			{
				heading: "Use the channel we designate",
				paragraphs: ["Confidential tax returns, identification, bank records, and similar documents should move through the firm’s approved client portal, once that portal address is published on the Existing Clients page, or through another method named in your engagement. They should not be attached to the public contact form and should not be sent to a general email address unless the firm has expressly told you that a specific message is acceptable."]
			},
			{
				heading: "This website is not the file room",
				paragraphs: ["The website stores consultation requests for the firm to read. It is not a system for holding tax returns or financial statements. Do not create your own login expectation here. There is no client password on this site."]
			},
			{
				heading: "Recognizing the firm",
				paragraphs: ["Official contact details published on this site are the Willow Grove address, 215-657-0200, and bill.oberg@obergcpa.com, unless the firm desk is later updated and the public pages change with it. Be cautious of messages that use a similar name, pressure you to pay or to send identification immediately, or arrive from an unexpected domain.", "If a message seems wrong, do not click through and do not send documents. Call the office number you already have, not the number in the suspicious message, and tell us. We would rather confirm a false alarm than miss a real one."]
			},
			{
				heading: "What we do not promise",
				paragraphs: ["No website, email system, or portal is absolutely secure. We use ordinary professional care, including HTTPS when the site is served that way, and we choose channels that are appropriate for the sensitivity of the information. We do not promise that a transmission cannot be intercepted or that a provider cannot have an incident."]
			}
		]
	}
];
function getLegal(path) {
	return LEGAL.find((d) => d.path === path) ?? null;
}
var $$splitComponentImporter$17 = () => import("./accessibility-BHiolrgk.mjs");
var doc$5 = getLegal("/accessibility");
var Route$20 = createFileRoute("/accessibility")({
	head: () => ({
		meta: [{ title: `${doc$5.title} | Oberg & Co.` }, {
			name: "description",
			content: doc$5.description
		}],
		links: [{
			rel: "canonical",
			href: "https://www.obergcpa.com/accessibility"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./admin-ThFY8UQd.mjs");
var Route$19 = createFileRoute("/admin")({
	head: () => ({ meta: [{ title: "Firm desk | Oberg & Co." }, {
		name: "robots",
		content: "noindex,nofollow"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./clients-Cz5fYbJu.mjs");
var Route$18 = createFileRoute("/clients")({
	head: () => ({
		meta: [{ title: "Existing Clients | Oberg & Co." }, {
			name: "description",
			content: "Existing clients of Oberg & Co. can reach the designated client portal here once it is connected. This website does not store tax returns."
		}],
		links: [{
			rel: "canonical",
			href: "https://www.obergcpa.com/clients"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./contact-CU0EfUbE.mjs");
var Route$17 = createFileRoute("/contact")({
	head: () => ({
		meta: [{ title: "Contact | Oberg & Co." }, {
			name: "description",
			content: "Request a consultation with Oberg & Co. in Willow Grove, Pennsylvania. The form does not create a client relationship. Do not send confidential tax documents."
		}],
		links: [{
			rel: "canonical",
			href: "https://www.obergcpa.com/contact"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./cookie-policy-DfXgWIoo.mjs");
var doc$4 = getLegal("/cookie-policy");
var Route$16 = createFileRoute("/cookie-policy")({
	head: () => ({
		meta: [{ title: `${doc$4.title} | Oberg & Co.` }, {
			name: "description",
			content: doc$4.description
		}],
		links: [{
			rel: "canonical",
			href: "https://www.obergcpa.com/cookie-policy"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./frequently-asked-questions-vBkaH-tZ.mjs");
var Route$15 = createFileRoute("/frequently-asked-questions")({
	head: () => ({
		meta: [{ title: "Frequently Asked Questions | Oberg & Co." }, {
			name: "description",
			content: "Answers about consultations, services, fees, remote work, and how Oberg & Co. handles confidential documents."
		}],
		links: [{
			rel: "canonical",
			href: "https://www.obergcpa.com/frequently-asked-questions"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./login-BoTtlgwZ.mjs");
var Route$14 = createFileRoute("/login")({
	head: () => ({ meta: [{ title: "Firm desk sign-in | Oberg & Co." }, {
		name: "robots",
		content: "noindex,nofollow"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./our-approach-CMp0fjDG.mjs");
var Route$13 = createFileRoute("/our-approach")({
	head: () => ({
		meta: [{ title: "Our Approach | Oberg & Co." }, {
			name: "description",
			content: "Oberg & Co. begins with listening, confirms whether the work fits, and puts scope, fees, and responsibilities in an engagement agreement."
		}],
		links: [{
			rel: "canonical",
			href: "https://www.obergcpa.com/our-approach"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./privacy-policy-C4kXosX_.mjs");
var doc$3 = getLegal("/privacy-policy");
var Route$12 = createFileRoute("/privacy-policy")({
	head: () => ({
		meta: [{ title: `${doc$3.title} | Oberg & Co.` }, {
			name: "description",
			content: doc$3.description
		}],
		links: [{
			rel: "canonical",
			href: "https://www.obergcpa.com/privacy-policy"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./professional-disclaimer-DnMhxnN9.mjs");
var doc$2 = getLegal("/professional-disclaimer");
var Route$11 = createFileRoute("/professional-disclaimer")({
	head: () => ({
		meta: [{ title: `${doc$2.title} | Oberg & Co.` }, {
			name: "description",
			content: doc$2.description
		}],
		links: [{
			rel: "canonical",
			href: "https://www.obergcpa.com/professional-disclaimer"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var Route$10 = createFileRoute("/robots.txt")({ server: { handlers: { GET: ({ request }) => {
	const body = `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /login\nSitemap: ${new URL(request.url).origin}/sitemap.xml\n`;
	return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
} } } });
var $$splitComponentImporter$7 = () => import("./security-sbHgPCBK.mjs");
var doc$1 = getLegal("/security");
var Route$9 = createFileRoute("/security")({
	head: () => ({
		meta: [{ title: `${doc$1.title} | Oberg & Co.` }, {
			name: "description",
			content: doc$1.description
		}],
		links: [{
			rel: "canonical",
			href: "https://www.obergcpa.com/security"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var paths = [
	"/",
	"/about",
	"/services",
	"/who-we-serve",
	"/our-approach",
	"/insights",
	"/frequently-asked-questions",
	"/contact",
	"/clients",
	...DEFAULT_SETTINGS.publishedServices.map((slug) => `/services/${slug}`),
	...AUDIENCES.map((audience) => `/who-we-serve/${audience.slug}`),
	...ARTICLES.map((article) => `/insights/${article.slug}`),
	...LEGAL.map((doc) => doc.path)
];
var Route$8 = createFileRoute("/sitemap.xml")({ server: { handlers: { GET: ({ request }) => {
	const origin = new URL(request.url).origin;
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `<url><loc>${origin}${path}</loc></url>`).join("\n")}
</urlset>`;
	return new Response(body, { headers: { "content-type": "application/xml; charset=utf-8" } });
} } } });
var $$splitComponentImporter$6 = () => import("./terms-of-use-CD3IBbvm.mjs");
var doc = getLegal("/terms-of-use");
var Route$7 = createFileRoute("/terms-of-use")({
	head: () => ({
		meta: [{ title: `${doc.title} | Oberg & Co.` }, {
			name: "description",
			content: doc.description
		}],
		links: [{
			rel: "canonical",
			href: "https://www.obergcpa.com/terms-of-use"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./who-we-serve-C-MZl_vu.mjs");
var Route$6 = createFileRoute("/who-we-serve")({
	head: () => ({
		meta: [{ title: "Who We Serve | Oberg & Co." }, {
			name: "description",
			content: "Oberg & Co. speaks with business owners, established companies, professional firms, entrepreneurs, and families. Fit is confirmed in conversation, not assumed."
		}],
		links: [{
			rel: "canonical",
			href: "https://www.obergcpa.com/who-we-serve"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./insights-Dpxyhm5_.mjs");
var Route$5 = createFileRoute("/insights/")({
	head: () => ({
		meta: [{ title: "Insights | Oberg & Co." }, {
			name: "description",
			content: "Educational notes from Oberg & Co. on tax planning, financial reporting, and the accounting relationship. Not a substitute for advice on your facts."
		}],
		links: [{
			rel: "canonical",
			href: "https://www.obergcpa.com/insights"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("../_slug-D63ZlbMv.mjs");
var Route$4 = createFileRoute("/insights/$slug")({
	head: ({ params }) => {
		const article = getArticle(params.slug);
		return {
			meta: [{ title: article ? `${article.title} | Oberg & Co.` : "Insights | Oberg & Co." }, {
				name: "description",
				content: article?.excerpt ?? "Educational notes from Oberg & Co."
			}],
			links: article ? [{
				rel: "canonical",
				href: `https://www.obergcpa.com/insights/${article.slug}`
			}] : []
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./services-DwxjGwAn.mjs");
var Route$3 = createFileRoute("/services/")({
	head: () => ({
		meta: [{ title: "Services | Oberg & Co." }, {
			name: "description",
			content: "Tax, accounting, reporting, bookkeeping support, and advisory from Oberg & Co. Every service is defined in a written engagement. Attest services are not currently offered."
		}],
		links: [{
			rel: "canonical",
			href: "https://www.obergcpa.com/services"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("../_slug-CxCEy1JZ.mjs");
var Route$2 = createFileRoute("/services/$slug")({
	head: ({ params }) => {
		const service = getService(params.slug);
		const hidden = !service || service.attest;
		return {
			meta: [
				{ title: service ? `${service.title} | Oberg & Co.` : "Services | Oberg & Co." },
				{
					name: "description",
					content: service?.excerpt ?? "Practice areas of Oberg & Co."
				},
				...hidden ? [{
					name: "robots",
					content: "noindex,follow"
				}] : []
			],
			links: service ? [{
				rel: "canonical",
				href: `https://www.obergcpa.com/services/${service.slug}`
			}] : []
		};
	},
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("../_slug-B3t5wf9u.mjs");
var Route$1 = createFileRoute("/who-we-serve/$slug")({
	head: ({ params }) => {
		const audience = getAudience(params.slug);
		return {
			meta: [{ title: audience ? `${audience.title} | Oberg & Co.` : "Who We Serve | Oberg & Co." }, {
				name: "description",
				content: audience?.summary ?? "Who Oberg & Co. is prepared to speak with."
			}],
			links: audience ? [{
				rel: "canonical",
				href: `https://www.obergcpa.com/who-we-serve/${audience.slug}`
			}] : []
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var Route = createFileRoute("/api/auth/$")({ server: { handlers: {
	GET: ({ request }) => auth.handler(request),
	POST: ({ request }) => auth.handler(request)
} } });
var IndexRoute = Route$22.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$23
});
var AboutRoute = Route$21.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$23
});
var AccessibilityRoute = Route$20.update({
	id: "/accessibility",
	path: "/accessibility",
	getParentRoute: () => Route$23
});
var AdminRoute = Route$19.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$23
});
var ClientsRoute = Route$18.update({
	id: "/clients",
	path: "/clients",
	getParentRoute: () => Route$23
});
var ContactRoute = Route$17.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$23
});
var CookiePolicyRoute = Route$16.update({
	id: "/cookie-policy",
	path: "/cookie-policy",
	getParentRoute: () => Route$23
});
var FrequentlyAskedQuestionsRoute = Route$15.update({
	id: "/frequently-asked-questions",
	path: "/frequently-asked-questions",
	getParentRoute: () => Route$23
});
var LoginRoute = Route$14.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => Route$23
});
var OurApproachRoute = Route$13.update({
	id: "/our-approach",
	path: "/our-approach",
	getParentRoute: () => Route$23
});
var PrivacyPolicyRoute = Route$12.update({
	id: "/privacy-policy",
	path: "/privacy-policy",
	getParentRoute: () => Route$23
});
var ProfessionalDisclaimerRoute = Route$11.update({
	id: "/professional-disclaimer",
	path: "/professional-disclaimer",
	getParentRoute: () => Route$23
});
var RobotsDottxtRoute = Route$10.update({
	id: "/robots.txt",
	path: "/robots.txt",
	getParentRoute: () => Route$23
});
var SecurityRoute = Route$9.update({
	id: "/security",
	path: "/security",
	getParentRoute: () => Route$23
});
var SitemapDotxmlRoute = Route$8.update({
	id: "/sitemap.xml",
	path: "/sitemap.xml",
	getParentRoute: () => Route$23
});
var TermsOfUseRoute = Route$7.update({
	id: "/terms-of-use",
	path: "/terms-of-use",
	getParentRoute: () => Route$23
});
var WhoWeServeRoute = Route$6.update({
	id: "/who-we-serve",
	path: "/who-we-serve",
	getParentRoute: () => Route$23
});
var InsightsIndexRoute = Route$5.update({
	id: "/insights/",
	path: "/insights/",
	getParentRoute: () => Route$23
});
var InsightsSlugRoute = Route$4.update({
	id: "/insights/$slug",
	path: "/insights/$slug",
	getParentRoute: () => Route$23
});
var ServicesIndexRoute = Route$3.update({
	id: "/services/",
	path: "/services/",
	getParentRoute: () => Route$23
});
var ServicesSlugRoute = Route$2.update({
	id: "/services/$slug",
	path: "/services/$slug",
	getParentRoute: () => Route$23
});
var WhoWeServeSlugRoute = Route$1.update({
	id: "/$slug",
	path: "/$slug",
	getParentRoute: () => WhoWeServeRoute
});
var ApiAuthSplatRoute = Route.update({
	id: "/api/auth/$",
	path: "/api/auth/$",
	getParentRoute: () => Route$23
});
var WhoWeServeRouteChildren = { WhoWeServeSlugRoute };
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	AccessibilityRoute,
	AdminRoute,
	ClientsRoute,
	ContactRoute,
	CookiePolicyRoute,
	FrequentlyAskedQuestionsRoute,
	LoginRoute,
	OurApproachRoute,
	PrivacyPolicyRoute,
	ProfessionalDisclaimerRoute,
	RobotsDottxtRoute,
	SecurityRoute,
	SitemapDotxmlRoute,
	TermsOfUseRoute,
	WhoWeServeRoute: WhoWeServeRoute._addFileChildren(WhoWeServeRouteChildren),
	InsightsSlugRoute,
	ServicesSlugRoute,
	InsightsIndexRoute,
	ServicesIndexRoute,
	ApiAuthSplatRoute
};
var routeTree = Route$23._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent,
		scrollRestoration: true
	});
}
//#endregion
export { getLegal as a, Route$4 as i, Route$1 as n, Route$2 as r, router_exports as t };

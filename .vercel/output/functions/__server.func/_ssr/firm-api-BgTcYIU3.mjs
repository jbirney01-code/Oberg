import { a as DEFAULT_SETTINGS } from "./firm-data-Cbxd8bvX.mjs";
import { i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { t as authMiddleware } from "./middleware-Dkk2ZcTV.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/firm-api-BgTcYIU3.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var TYPES = [
	"New client consultation",
	"Existing client",
	"General question",
	"Other"
];
var METHODS = ["Email", "Telephone"];
function clean(value, max) {
	return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";
}
function mapSettings(row) {
	if (!row) return DEFAULT_SETTINGS;
	const published = String(row.published_services ?? "").split(",").map((s) => s.trim()).filter(Boolean);
	return {
		legalName: String(row.legal_name ?? DEFAULT_SETTINGS.legalName),
		tradeName: String(row.trade_name ?? DEFAULT_SETTINGS.tradeName),
		email: String(row.email ?? DEFAULT_SETTINGS.email),
		phone: String(row.phone ?? DEFAULT_SETTINGS.phone),
		street: String(row.street ?? DEFAULT_SETTINGS.street),
		city: String(row.city ?? DEFAULT_SETTINGS.city),
		region: String(row.region ?? DEFAULT_SETTINGS.region),
		postalCode: String(row.postal_code ?? DEFAULT_SETTINGS.postalCode),
		hours: String(row.hours ?? ""),
		portalUrl: String(row.portal_url ?? ""),
		bookingUrl: String(row.booking_url ?? ""),
		siteOrigin: String(row.site_origin ?? DEFAULT_SETTINGS.siteOrigin),
		founderNote: String(row.founder_note ?? ""),
		publishedServices: published.length ? published : DEFAULT_SETTINGS.publishedServices,
		acquisitionPublished: String(row.acquisition_published ?? "yes") !== "no"
	};
}
async function sqlClient() {
	const { getSql } = await import("./db-DZD2uisi.mjs").then((n) => n.t).then((n) => n.t);
	return getSql();
}
var getPublicSettings_createServerFn_handler = createServerRpc({
	id: "6f882896a5bcfe6cbef8e66f57183aa815d5d07fe47fc97debbfeb41b11a1f5b",
	name: "getPublicSettings",
	filename: "src/lib/firm-api.ts"
}, (opts) => getPublicSettings.__executeServer(opts));
var getPublicSettings = createServerFn({ method: "GET" }).handler(getPublicSettings_createServerFn_handler, async () => {
	try {
		return mapSettings((await (await sqlClient())`select * from firm_settings where id = 1`)[0]);
	} catch {
		return DEFAULT_SETTINGS;
	}
});
var recent = /* @__PURE__ */ new Map();
var submitInquiry_createServerFn_handler = createServerRpc({
	id: "69f9b5bac946a779a02f1712428aa342c64de97341036b0a40c8183dff0a08c2",
	name: "submitInquiry",
	filename: "src/lib/firm-api.ts"
}, (opts) => submitInquiry.__executeServer(opts));
var submitInquiry = createServerFn({ method: "POST" }).validator((data) => data).handler(submitInquiry_createServerFn_handler, async ({ data }) => {
	if (clean(data.website, 200)) return { ok: true };
	if (typeof data.startedAt === "number" && Date.now() - data.startedAt < 1500) return { ok: true };
	const firstName = clean(data.firstName, 80);
	const lastName = clean(data.lastName, 80);
	const company = clean(data.company, 120);
	const email = clean(data.email, 160).toLowerCase();
	const phone = clean(data.phone, 40);
	const inquiryType = TYPES.includes(data.inquiryType) ? data.inquiryType : "";
	const contactMethod = METHODS.includes(data.contactMethod) ? data.contactMethod : "";
	const message = typeof data.message === "string" ? data.message.trim().slice(0, 4e3) : "";
	if (!firstName || !lastName) return {
		ok: false,
		error: "Please add your first and last name."
	};
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return {
		ok: false,
		error: "Please enter a valid email address."
	};
	if (!inquiryType || !contactMethod) return {
		ok: false,
		error: "Please choose an inquiry type and a contact method."
	};
	if (message.length < 20) return {
		ok: false,
		error: "Please describe your needs in at least a sentence or two."
	};
	if (!data.consent || !data.privacy || !data.relationship) return {
		ok: false,
		error: "The acknowledgements are required before we can accept a message."
	};
	if (/\b\d{3}-\d{2}-\d{4}\b/.test(message) || /\b\d{2}-\d{7}\b/.test(message)) return {
		ok: false,
		error: "Please remove identification numbers. This form cannot accept Social Security or tax identification numbers."
	};
	const fresh = (recent.get(email) ?? []).filter((t) => Date.now() - t < 36e5);
	if (fresh.length >= 5) return {
		ok: false,
		error: "We already have several recent messages from this email. Please call the office if it is urgent."
	};
	fresh.push(Date.now());
	recent.set(email, fresh);
	await (await sqlClient())`insert into inquiries (first_name, last_name, company, email, phone, inquiry_type, contact_method, message)
      values (${firstName}, ${lastName}, ${company}, ${email}, ${phone}, ${inquiryType}, ${contactMethod}, ${message})`;
	return { ok: true };
});
async function requireAdmin(userId) {
	const sql = await sqlClient();
	const email = (await sql`select email from "user" where id = ${userId} limit 1`)[0]?.email?.toLowerCase() ?? "";
	const list = (await sql`select email from firm_admins order by email`).map((a) => a.email.toLowerCase());
	return {
		sql,
		email,
		list,
		authorized: Boolean(email) && list.includes(email)
	};
}
var getDesk_createServerFn_handler = createServerRpc({
	id: "61a0be0619fd5fceca5deff483e7c93d61471a2342237cf16406abd6440b3494",
	name: "getDesk",
	filename: "src/lib/firm-api.ts"
}, (opts) => getDesk.__executeServer(opts));
var getDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getDesk_createServerFn_handler, async ({ context }) => {
	const { email, list, authorized } = await requireAdmin(context.userId);
	const sql = await sqlClient();
	const settings = mapSettings((await sql`select * from firm_settings where id = 1`)[0]);
	if (!authorized) return {
		authorized: false,
		email,
		needsClaim: list.length === 0,
		settings,
		inquiries: [],
		admins: list
	};
	return {
		authorized: true,
		email,
		needsClaim: false,
		settings,
		admins: list,
		inquiries: (await sql`select id, first_name, last_name, company, email, phone, inquiry_type, contact_method, message, created_at::text as created_at
       from inquiries order by id desc limit 200`).map((row) => ({
			id: row.id,
			firstName: row.first_name,
			lastName: row.last_name,
			company: row.company,
			email: row.email,
			phone: row.phone,
			inquiryType: row.inquiry_type,
			contactMethod: row.contact_method,
			message: row.message,
			createdAt: row.created_at
		}))
	};
});
var claimDesk_createServerFn_handler = createServerRpc({
	id: "7e066f96713ce4dc4a0e0a3bc1ba69cc6d25141b7c5998e0542154f093fd7b50",
	name: "claimDesk",
	filename: "src/lib/firm-api.ts"
}, (opts) => claimDesk.__executeServer(opts));
var claimDesk = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(claimDesk_createServerFn_handler, async ({ context }) => {
	const { sql, email, list } = await requireAdmin(context.userId);
	if (!email) return {
		ok: false,
		error: "Your sign-in has no email address, so it cannot be authorized."
	};
	if (list.length > 0 && !list.includes(email)) return {
		ok: false,
		error: "This account is not authorized for the firm desk."
	};
	if (!list.includes(email)) await sql`insert into firm_admins (email) values (${email}) on conflict (email) do nothing`;
	return { ok: true };
});
var saveSettings_createServerFn_handler = createServerRpc({
	id: "3847e8fa74b0f9c813515145ba9db70e4d4e5ec681a6d42abd84d798b4e0a6d8",
	name: "saveSettings",
	filename: "src/lib/firm-api.ts"
}, (opts) => saveSettings.__executeServer(opts));
var saveSettings = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((data) => data).handler(saveSettings_createServerFn_handler, async ({ context, data }) => {
	const { sql, authorized } = await requireAdmin(context.userId);
	if (!authorized) return {
		ok: false,
		error: "Not authorized."
	};
	const published = (data.publishedServices ?? []).map((s) => s.trim()).filter(Boolean).join(",");
	await sql`update firm_settings set
      legal_name = ${clean(data.legalName, 160)},
      trade_name = ${clean(data.tradeName, 160)},
      email = ${clean(data.email, 160)},
      phone = ${clean(data.phone, 40)},
      street = ${clean(data.street, 160)},
      city = ${clean(data.city, 80)},
      region = ${clean(data.region, 40)},
      postal_code = ${clean(data.postalCode, 20)},
      hours = ${clean(data.hours, 160)},
      portal_url = ${clean(data.portalUrl, 300)},
      booking_url = ${clean(data.bookingUrl, 300)},
      site_origin = ${clean(data.siteOrigin, 200)},
      founder_note = ${typeof data.founderNote === "string" ? data.founderNote.slice(0, 2e3) : ""},
      published_services = ${published},
      acquisition_published = ${data.acquisitionPublished ? "yes" : "no"}
      where id = 1`;
	return { ok: true };
});
var addAdmin_createServerFn_handler = createServerRpc({
	id: "6fb92020453dc4c15ad6d560af18dbd307fd019d4cb59ec5ef3263df196cb05e",
	name: "addAdmin",
	filename: "src/lib/firm-api.ts"
}, (opts) => addAdmin.__executeServer(opts));
var addAdmin = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((email) => email).handler(addAdmin_createServerFn_handler, async ({ context, data }) => {
	const { sql, authorized } = await requireAdmin(context.userId);
	if (!authorized) return {
		ok: false,
		error: "Not authorized."
	};
	const email = clean(data, 160).toLowerCase();
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return {
		ok: false,
		error: "Enter a valid email."
	};
	await sql`insert into firm_admins (email) values (${email}) on conflict (email) do nothing`;
	return { ok: true };
});
//#endregion
export { addAdmin_createServerFn_handler, claimDesk_createServerFn_handler, getDesk_createServerFn_handler, getPublicSettings_createServerFn_handler, saveSettings_createServerFn_handler, submitInquiry_createServerFn_handler };

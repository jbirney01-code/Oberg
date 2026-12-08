import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import { DEFAULT_SETTINGS, type Settings } from "@/lib/firm-data";

export type InquiryInput = {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  inquiryType: string;
  contactMethod: string;
  message: string;
  consent: boolean;
  privacy: boolean;
  relationship: boolean;
  website: string;
  startedAt: number;
};

export type InquiryRow = {
  id: number;
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  inquiryType: string;
  contactMethod: string;
  message: string;
  createdAt: string;
};

const TYPES = ["New client consultation", "Existing client", "General question", "Other"];
const METHODS = ["Email", "Telephone"];

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";
}

function mapSettings(row: Record<string, unknown> | undefined): Settings {
  if (!row) return DEFAULT_SETTINGS;
  const published = String(row.published_services ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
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
    acquisitionPublished: String(row.acquisition_published ?? "yes") !== "no",
  };
}

async function sqlClient() {
  const { getSql } = await import("@/lib/db");
  return getSql();
}

export const getPublicSettings = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const sql = await sqlClient();
    const rows = await sql<Record<string, unknown>>`select * from firm_settings where id = 1`;
    return mapSettings(rows[0]);
  } catch {
    return DEFAULT_SETTINGS;
  }
});

const recent = new Map<string, number[]>();

export const submitInquiry = createServerFn({ method: "POST" })
  .validator((data: InquiryInput) => data)
  .handler(async ({ data }) => {
    if (clean(data.website, 200)) return { ok: true as const };
    if (typeof data.startedAt === "number" && Date.now() - data.startedAt < 1500) {
      return { ok: true as const };
    }
    const firstName = clean(data.firstName, 80);
    const lastName = clean(data.lastName, 80);
    const company = clean(data.company, 120);
    const email = clean(data.email, 160).toLowerCase();
    const phone = clean(data.phone, 40);
    const inquiryType = TYPES.includes(data.inquiryType) ? data.inquiryType : "";
    const contactMethod = METHODS.includes(data.contactMethod) ? data.contactMethod : "";
    const message = typeof data.message === "string" ? data.message.trim().slice(0, 4000) : "";
    if (!firstName || !lastName) return { ok: false as const, error: "Please add your first and last name." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return { ok: false as const, error: "Please enter a valid email address." };
    }
    if (!inquiryType || !contactMethod) {
      return { ok: false as const, error: "Please choose an inquiry type and a contact method." };
    }
    if (message.length < 20) {
      return { ok: false as const, error: "Please describe your needs in at least a sentence or two." };
    }
    if (!data.consent || !data.privacy || !data.relationship) {
      return { ok: false as const, error: "The acknowledgements are required before we can accept a message." };
    }
    if (/\b\d{3}-\d{2}-\d{4}\b/.test(message) || /\b\d{2}-\d{7}\b/.test(message)) {
      return {
        ok: false as const,
        error: "Please remove identification numbers. This form cannot accept Social Security or tax identification numbers.",
      };
    }
    const stamps = recent.get(email) ?? [];
    const fresh = stamps.filter((t) => Date.now() - t < 60 * 60 * 1000);
    if (fresh.length >= 5) {
      return { ok: false as const, error: "We already have several recent messages from this email. Please call the office if it is urgent." };
    }
    fresh.push(Date.now());
    recent.set(email, fresh);
    const sql = await sqlClient();
    await sql`insert into inquiries (first_name, last_name, company, email, phone, inquiry_type, contact_method, message)
      values (${firstName}, ${lastName}, ${company}, ${email}, ${phone}, ${inquiryType}, ${contactMethod}, ${message})`;
    return { ok: true as const };
  });

async function requireAdmin(userId: string) {
  const sql = await sqlClient();
  const users = await sql<{ email: string }>`select email from "user" where id = ${userId} limit 1`;
  const email = users[0]?.email?.toLowerCase() ?? "";
  const admins = await sql<{ email: string }>`select email from firm_admins order by email`;
  const list = admins.map((a) => a.email.toLowerCase());
  return { sql, email, list, authorized: Boolean(email) && list.includes(email) };
}

export const getDesk = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { email, list, authorized } = await requireAdmin(context.userId);
    const sql = await sqlClient();
    const settingsRows = await sql<Record<string, unknown>>`select * from firm_settings where id = 1`;
    const settings = mapSettings(settingsRows[0]);
    if (!authorized) {
      return { authorized: false as const, email, needsClaim: list.length === 0, settings, inquiries: [] as InquiryRow[], admins: list };
    }
    const inquiries = await sql<{
      id: number;
      first_name: string;
      last_name: string;
      company: string;
      email: string;
      phone: string;
      inquiry_type: string;
      contact_method: string;
      message: string;
      created_at: string;
    }>`select id, first_name, last_name, company, email, phone, inquiry_type, contact_method, message, created_at::text as created_at
       from inquiries order by id desc limit 200`;
    return {
      authorized: true as const,
      email,
      needsClaim: false,
      settings,
      admins: list,
      inquiries: inquiries.map((row) => ({
        id: row.id,
        firstName: row.first_name,
        lastName: row.last_name,
        company: row.company,
        email: row.email,
        phone: row.phone,
        inquiryType: row.inquiry_type,
        contactMethod: row.contact_method,
        message: row.message,
        createdAt: row.created_at,
      })),
    };
  });

export const claimDesk = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { sql, email, list } = await requireAdmin(context.userId);
    if (!email) return { ok: false as const, error: "Your sign-in has no email address, so it cannot be authorized." };
    if (list.length > 0 && !list.includes(email)) {
      return { ok: false as const, error: "This account is not authorized for the firm desk." };
    }
    if (!list.includes(email)) {
      await sql`insert into firm_admins (email) values (${email}) on conflict (email) do nothing`;
    }
    return { ok: true as const };
  });

export const saveSettings = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((data: Settings) => data)
  .handler(async ({ context, data }) => {
    const { sql, authorized } = await requireAdmin(context.userId);
    if (!authorized) return { ok: false as const, error: "Not authorized." };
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
      founder_note = ${typeof data.founderNote === "string" ? data.founderNote.slice(0, 2000) : ""},
      published_services = ${published},
      acquisition_published = ${data.acquisitionPublished ? "yes" : "no"}
      where id = 1`;
    return { ok: true as const };
  });

export const addAdmin = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((email: string) => email)
  .handler(async ({ context, data }) => {
    const { sql, authorized } = await requireAdmin(context.userId);
    if (!authorized) return { ok: false as const, error: "Not authorized." };
    const email = clean(data, 160).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false as const, error: "Enter a valid email." };
    await sql`insert into firm_admins (email) values (${email}) on conflict (email) do nothing`;
    return { ok: true as const };
  });

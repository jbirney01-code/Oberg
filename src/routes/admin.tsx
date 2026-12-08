import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { RedirectToSignIn, UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { addAdmin, claimDesk, getDesk, saveSettings, type InquiryRow } from "@/lib/firm-api";
import { LAUNCH_CHECKLIST, SERVICES, type Settings } from "@/lib/firm-data";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Firm desk | Oberg & Co." },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { user, isPending } = useCurrentUserState();
  if (isPending) {
    return <main className="min-h-screen bg-ivory px-6 py-16 text-navy">Opening the firm desk…</main>;
  }
  if (!user) return <RedirectToSignIn />;
  return <Desk />;
}

function Desk() {
  const [tab, setTab] = useState<"inquiries" | "details" | "publishing" | "launch">("inquiries");
  const [email, setEmail] = useState("");
  const [needsClaim, setNeedsClaim] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [admins, setAdmins] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [newAdmin, setNewAdmin] = useState("");

  async function refresh() {
    const desk = await getDesk();
    setEmail(desk.email);
    setNeedsClaim(desk.needsClaim);
    setAuthorized(desk.authorized);
    setSettings(desk.settings);
    setInquiries(desk.inquiries);
    setAdmins(desk.admins);
  }

  useEffect(() => {
    let live = true;
    getDesk()
      .then((desk) => {
        if (!live) return;
        setEmail(desk.email);
        setNeedsClaim(desk.needsClaim);
        setAuthorized(desk.authorized);
        setSettings(desk.settings);
        setInquiries(desk.inquiries);
        setAdmins(desk.admins);
      })
      .catch(() => setMessage("The desk could not be opened. Sign in again if this persists."));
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

  async function persist(event: FormEvent) {
    event.preventDefault();
    if (!settings) return;
    const result = await saveSettings({ data: settings });
    setMessage(result.ok ? "Saved." : result.error);
    if (result.ok) await refresh();
  }

  return (
    <main className="min-h-screen bg-ivory text-charcoal">
      <header className="border-b border-navy/10 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-5">
          <div>
            <p className="text-xs tracking-widest text-brass uppercase">Firm desk</p>
            <h1 className="font-serif text-3xl text-navy">Oberg & Co.</h1>
          </div>
          <UserButton />
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-5 py-8">
        {message ? <p className="mb-4 border border-brass/40 bg-white px-4 py-3 text-sm">{message}</p> : null}
        {!authorized ? (
          <section className="max-w-xl border border-navy/10 bg-white p-6">
            <h2 className="font-serif text-2xl text-navy">{needsClaim ? "Establish firm access" : "Not authorized"}</h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
              {needsClaim
                ? `Signed in as ${email || "this account"}. The first account to claim the desk becomes the administrator. Do this from the account that should control inquiries and published services.`
                : `${email || "This account"} is not on the administrator list.`}
            </p>
            {needsClaim ? (
              <button type="button" onClick={() => void claim()} className="mt-5 min-h-11 bg-navy px-5 text-sm text-white">
                Claim firm desk
              </button>
            ) : null}
          </section>
        ) : settings ? (
          <>
            <div className="flex flex-wrap gap-2" role="tablist">
              {(
                [
                  ["inquiries", "Inquiries"],
                  ["details", "Practice details"],
                  ["publishing", "Publishing"],
                  ["launch", "Before launch"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={tab === id}
                  onClick={() => setTab(id)}
                  className={`min-h-11 px-4 text-sm ${tab === id ? "bg-navy text-white" : "border border-navy/15 bg-white text-navy"}`}
                >
                  {label}
                </button>
              ))}
            </div>
            {tab === "inquiries" ? (
              <section className="mt-6 space-y-4">
                <p className="text-sm text-charcoal/70">
                  Messages stay in this desk. They are not emailed until a mail provider is connected, and they are not shown on the public site.
                </p>
                {inquiries.length === 0 ? <p className="border border-navy/10 bg-white p-6 text-sm">No inquiries yet.</p> : null}
                {inquiries.map((item) => (
                  <article key={item.id} className="border border-navy/10 bg-white p-5">
                    <h2 className="font-medium text-navy">
                      {item.firstName} {item.lastName}
                      {item.company ? ` · ${item.company}` : ""}
                    </h2>
                    <p className="mt-1 text-sm text-charcoal/70">
                      {item.inquiryType} · prefers {item.contactMethod} · {item.email}
                      {item.phone ? ` · ${item.phone}` : ""} · {item.createdAt}
                    </p>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed">{item.message}</p>
                  </article>
                ))}
              </section>
            ) : null}
            {tab === "details" || tab === "publishing" ? (
              <form onSubmit={(event) => void persist(event)} className="mt-6 space-y-4 border border-navy/10 bg-white p-6">
                {tab === "details" ? (
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field label="Trade name" value={settings.tradeName} onChange={(value) => setSettings({ ...settings, tradeName: value })} />
                    <Field label="Legal entity name" value={settings.legalName} onChange={(value) => setSettings({ ...settings, legalName: value })} />
                    <Field label="Email" value={settings.email} onChange={(value) => setSettings({ ...settings, email: value })} />
                    <Field label="Telephone" value={settings.phone} onChange={(value) => setSettings({ ...settings, phone: value })} />
                    <Field label="Street" value={settings.street} onChange={(value) => setSettings({ ...settings, street: value })} />
                    <Field label="City" value={settings.city} onChange={(value) => setSettings({ ...settings, city: value })} />
                    <Field label="State" value={settings.region} onChange={(value) => setSettings({ ...settings, region: value })} />
                    <Field label="Postal code" value={settings.postalCode} onChange={(value) => setSettings({ ...settings, postalCode: value })} />
                    <Field label="Office hours" value={settings.hours} onChange={(value) => setSettings({ ...settings, hours: value })} />
                    <Field label="Public site origin" value={settings.siteOrigin} onChange={(value) => setSettings({ ...settings, siteOrigin: value })} />
                    <Field label="Client portal URL" value={settings.portalUrl} onChange={(value) => setSettings({ ...settings, portalUrl: value })} />
                    <Field label="Consultation booking URL" value={settings.bookingUrl} onChange={(value) => setSettings({ ...settings, bookingUrl: value })} />
                    <label className="block text-sm md:col-span-2">
                      Founder note added to the biography
                      <textarea
                        value={settings.founderNote}
                        onChange={(event) => setSettings({ ...settings, founderNote: event.target.value })}
                        rows={4}
                        className="mt-2 w-full border border-navy/20 px-3 py-3"
                      />
                    </label>
                  </div>
                ) : (
                  <fieldset>
                    <legend className="font-serif text-2xl text-navy">Published practice areas</legend>
                    <div className="mt-4 space-y-3">
                      {SERVICES.map((service) => {
                        const checked = settings.publishedServices.includes(service.slug);
                        return (
                          <label key={service.slug} className="flex items-start gap-3 text-sm">
                            <input
                              type="checkbox"
                              className="mt-1 size-4 accent-navy"
                              checked={checked}
                              onChange={() => {
                                const next = checked
                                  ? settings.publishedServices.filter((slug) => slug !== service.slug)
                                  : [...settings.publishedServices, service.slug];
                                setSettings({ ...settings, publishedServices: next });
                              }}
                            />
                            <span>
                              {service.title}
                              {service.attest ? " — attest, leave off until licensing is confirmed" : ""}
                            </span>
                          </label>
                        );
                      })}
                      <label className="flex items-start gap-3 text-sm">
                        <input
                          type="checkbox"
                          className="mt-1 size-4 accent-navy"
                          checked={settings.acquisitionPublished}
                          onChange={() => setSettings({ ...settings, acquisitionPublished: !settings.acquisitionPublished })}
                        />
                        <span>Publish the Narcisi & Company acquisition note</span>
                      </label>
                    </div>
                  </fieldset>
                )}
                <button type="submit" className="min-h-11 bg-navy px-5 text-sm text-white">
                  Save
                </button>
              </form>
            ) : null}
            {tab === "details" ? (
              <section className="mt-6 border border-navy/10 bg-white p-6">
                <h2 className="font-serif text-2xl text-navy">Administrators</h2>
                <ul className="mt-3 text-sm">
                  {admins.map((admin) => (
                    <li key={admin}>{admin}</li>
                  ))}
                </ul>
                <form
                  className="mt-4 flex flex-col gap-3 sm:flex-row"
                  onSubmit={async (event) => {
                    event.preventDefault();
                    const result = await addAdmin({ data: newAdmin });
                    setMessage(result.ok ? "Administrator added." : result.error);
                    if (result.ok) {
                      setNewAdmin("");
                      await refresh();
                    }
                  }}
                >
                  <label className="flex-1 text-sm">
                    Add an email
                    <input value={newAdmin} onChange={(event) => setNewAdmin(event.target.value)} className="mt-2 w-full border border-navy/20 px-3 py-3" />
                  </label>
                  <button type="submit" className="min-h-11 self-end border border-navy px-4 text-sm text-navy">
                    Add
                  </button>
                </form>
              </section>
            ) : null}
            {tab === "launch" ? (
              <section className="mt-6 space-y-4">
                {LAUNCH_CHECKLIST.map((row) => (
                  <article key={row.item} className="border border-navy/10 bg-white p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="font-medium text-navy">{row.item}</h2>
                      <p className="text-xs tracking-widest text-brass uppercase">{row.state}</p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/80">{row.detail}</p>
                  </article>
                ))}
                <p className="text-sm leading-relaxed text-charcoal/70">
                  References for counsel: the Pennsylvania State Board of Accountancy, the Pennsylvania CPA Law, and IRS Circular 230. This desk does not print a firm license number that was never supplied.
                </p>
              </section>
            ) : null}
          </>
        ) : (
          <p>Loading the desk…</p>
        )}
      </div>
    </main>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="block text-sm">
      {label}
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full border border-navy/20 px-3 py-3" />
    </label>
  );
}

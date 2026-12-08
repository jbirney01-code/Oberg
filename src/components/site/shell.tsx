import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { SERVICE_GROUPS } from "@/lib/catalog";
import { DEFAULT_SETTINGS, FIRM, OFFICE_FAX, addressLines, phoneHref, type Settings } from "@/lib/firm-data";
import { getPublicSettings } from "@/lib/firm-api";

const SettingsContext = createContext<Settings>(DEFAULT_SETTINGS);

export function useSettings() {
  return useContext(SettingsContext);
}

const primary =
  "inline-flex min-h-11 items-center justify-center bg-navy px-5 py-3 text-sm font-medium tracking-wide text-white transition hover:bg-navy/90";
const secondary =
  "inline-flex min-h-11 items-center justify-center border border-navy/25 bg-white px-5 py-3 text-sm font-medium tracking-wide text-navy transition hover:border-navy";

export function ConsultLink({
  children = "Schedule a Consultation",
  variant = "primary",
  className = "",
}: {
  children?: ReactNode;
  variant?: "primary" | "secondary" | "inverse";
  className?: string;
}) {
  const settings = useSettings();
  const cls =
    variant === "secondary"
      ? secondary
      : variant === "inverse"
        ? "inline-flex min-h-11 items-center justify-center border border-ivory/40 px-5 py-3 text-sm font-medium tracking-wide text-ivory transition hover:border-ivory"
        : primary;
  if (settings.bookingUrl) {
    return (
      <a className={`${cls} ${className}`} href={settings.bookingUrl} rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link to="/contact" hash="consult" className={`${cls} ${className}`}>
      {children}
    </Link>
  );
}

const NAV = [
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services" },
  { to: "/who-we-serve", label: "Who We Serve" },
  { to: "/our-approach", label: "Our Approach" },
  { to: "/insights", label: "Insights" },
  { to: "/contact", label: "Contact" },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  useEffect(() => {
    let live = true;
    getPublicSettings()
      .then((next) => {
        if (live && next) setSettings(next);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);
  return (
    <SettingsContext.Provider value={settings}>
      <div className="min-h-screen bg-ivory text-charcoal">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-3 focus:text-navy"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </div>
    </SettingsContext.Provider>
  );
}

function Header() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const settings = useSettings();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const active = (to: string) => pathname === to || (to !== "/" && pathname.startsWith(to));

  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-ivory/95 backdrop-blur">
      <div className="bg-navy text-ivory">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-2 text-xs tracking-wide">
          <p className="truncate">
            {[settings.city, settings.region].filter(Boolean).join(", ") || "Pennsylvania"}
          </p>
          <div className="flex shrink-0 items-center gap-4">
            {settings.phone ? (
              <a className="whitespace-nowrap hover:text-white" href={phoneHref(settings.phone)}>
                {settings.phone}
              </a>
            ) : null}
            {settings.email ? (
              <a className="hidden hover:text-white sm:inline" href={`mailto:${settings.email}`}>
                {settings.email}
              </a>
            ) : null}
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label={`${settings.tradeName} home`}>
          <img src="/images/mark.png" alt="" className="h-11 w-11 object-contain" />
          <span className="leading-tight">
            <span className="block font-serif text-xl text-navy">{settings.tradeName}</span>
            <span className="block whitespace-nowrap text-xs tracking-wide text-navy/70 uppercase">{FIRM.descriptor}</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-4 xl:flex" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`whitespace-nowrap text-sm tracking-wide ${active(item.to) ? "text-navy underline decoration-brass decoration-2 underline-offset-8" : "text-charcoal/80 hover:text-navy"}`}
              aria-current={active(item.to) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 xl:flex">
          <Link to="/clients" className={`${secondary} whitespace-nowrap px-4`}>
            Existing Clients
          </Link>
          <ConsultLink className="whitespace-nowrap px-4" />
        </div>
        <button
          type="button"
          className="inline-flex min-h-11 items-center border border-navy/20 px-4 text-sm text-navy xl:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open ? (
        <div id="mobile-nav" className="border-t border-navy/10 bg-ivory px-5 py-4 xl:hidden">
          <nav className="flex flex-col" aria-label="Mobile">
            {NAV.map((item) => (
              <Link key={item.to} to={item.to} className="min-h-11 py-3 text-base text-navy">
                {item.label}
              </Link>
            ))}
            <Link to="/clients" className="min-h-11 py-3 text-base text-navy">
              Existing Clients
            </Link>
            <div className="pt-3">
              <ConsultLink className="w-full" />
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

function Footer() {
  const settings = useSettings();
  const lines = addressLines(settings);
  return (
    <footer className="bg-navy text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-serif text-2xl">{settings.tradeName}</p>
          <p className="mt-2 text-sm tracking-widest text-brass uppercase">{FIRM.descriptor}</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ivory/80">
            {FIRM.position} A Pennsylvania certified public accounting firm.
          </p>
        </div>
        <div>
          <p className="text-xs tracking-widest text-brass uppercase">Visit</p>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-ivory/85 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/clients" className="text-ivory/85 hover:text-white">
                Client portal
              </Link>
            </li>
            <li>
              <Link to="/resources" className="text-ivory/85 hover:text-white">
                Resources
              </Link>
            </li>
            <li>
              <Link to="/frequently-asked-questions" className="text-ivory/85 hover:text-white">
                Frequently asked questions
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-widest text-brass uppercase">Practice areas</p>
          <ul className="mt-4 space-y-2 text-sm">
            {SERVICE_GROUPS.map((group) => (
              <li key={group.id}>
                <Link to="/services" hash={group.id} className="text-ivory/85 hover:text-white">
                  {group.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs tracking-widest text-brass uppercase">Office</p>
          <address className="mt-4 space-y-2 text-sm text-ivory/85 not-italic">
            {lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            {settings.phone ? (
              <a className="block hover:text-white" href={phoneHref(settings.phone)}>
                {settings.phone}
              </a>
            ) : null}
            <span className="block">Fax {OFFICE_FAX}</span>
            {settings.email ? (
              <a className="block hover:text-white" href={`mailto:${settings.email}`}>
                {settings.email}
              </a>
            ) : null}
            {settings.hours ? <span className="block">{settings.hours}</span> : null}
          </address>
        </div>
      </div>
      <div className="border-t border-ivory/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 text-xs leading-relaxed text-ivory/70 md:flex-row md:flex-wrap md:gap-x-5">
          <Link to="/privacy-policy" className="hover:text-white">
            Privacy Policy
          </Link>
          <Link to="/terms-of-use" className="hover:text-white">
            Terms of Use
          </Link>
          <Link to="/professional-disclaimer" className="hover:text-white">
            Professional Disclaimer
          </Link>
          <Link to="/accessibility" className="hover:text-white">
            Accessibility
          </Link>
          <Link to="/cookie-policy" className="hover:text-white">
            Cookie Policy
          </Link>
          <Link to="/security" className="hover:text-white">
            Security
          </Link>
          <Link to="/admin" className="hover:text-white">
            Firm desk
          </Link>
          <p className="md:ml-auto md:max-w-md">
            © {new Date().getFullYear()} {settings.tradeName}. Legal pages are drafts pending Pennsylvania counsel. Services are provided only under a written engagement. Submitting a form does not create a client relationship.
          </p>
        </div>
      </div>
    </footer>
  );
}

export function PageHero({
  eyebrow,
  title,
  lede,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  crumbs?: { to?: string; label: string }[];
}) {
  return (
    <section className="border-b border-navy/10 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
        {crumbs && crumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-charcoal/70">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link to="/" className="hover:text-navy">
                  Home
                </Link>
              </li>
              {crumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {crumb.to ? (
                    <Link to={crumb.to} className="hover:text-navy">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-navy">{crumb.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        {eyebrow ? <p className="text-xs tracking-widest text-brass uppercase">{eyebrow}</p> : null}
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-navy md:text-5xl">{title}</h1>
        {lede ? <p className="mt-5 max-w-2xl text-lg leading-relaxed text-charcoal/80">{lede}</p> : null}
      </div>
    </section>
  );
}

export function ClosingCta({
  title = "Let’s start a conversation.",
  text = "Whether you are evaluating your accounting needs or looking for experienced guidance, we welcome the chance to learn what you are trying to decide.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-navy text-ivory">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
          <h2 className="font-serif text-3xl">{title}</h2>
          <p className="mt-3 leading-relaxed text-ivory/80">{text}</p>
        </div>
        <ConsultLink variant="inverse" />
      </div>
    </section>
  );
}

export function DisclaimerNote() {
  return (
    <p className="border-t border-navy/10 pt-4 text-sm leading-relaxed text-charcoal/70">
      Services are provided only under a written engagement. Nothing on this page is individualized advice or a promise of a result.{" "}
      <Link to="/professional-disclaimer" className="text-navy underline decoration-brass underline-offset-4">
        Read the professional disclaimer
      </Link>
      .
    </p>
  );
}

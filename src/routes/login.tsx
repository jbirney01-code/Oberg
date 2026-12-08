import { createFileRoute, Link } from "@tanstack/react-router";
import { GROK_PROVIDERS, authEnabled, signIn } from "@/lib/auth/client";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Firm desk sign-in | Oberg & Co." },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: Login,
});

function Login() {
  return (
    <main className="grid min-h-screen place-items-center bg-ivory px-6 py-16 text-charcoal">
      <div className="w-full max-w-md border border-navy/10 bg-white p-8">
        <p className="text-xs tracking-widest text-brass uppercase">Oberg & Co.</p>
        <h1 className="mt-3 font-serif text-3xl text-navy">Firm desk</h1>
        <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
          This sign-in is for the people who administer the practice website. It is not a client portal.
        </p>
        <div className="mt-6 space-y-3">
          {authEnabled ? (
            GROK_PROVIDERS.map((provider) => (
              <button
                key={provider.providerId}
                type="button"
                onClick={() => signIn(provider.providerId, { callbackURL: "/admin" })}
                className="flex min-h-11 w-full items-center justify-center border border-navy/20 px-4 text-sm text-navy hover:border-navy"
              >
                Continue with {provider.label}
              </button>
            ))
          ) : (
            <p className="text-sm text-charcoal/70">Sign-in is not enabled in this environment.</p>
          )}
        </div>
        <Link to="/" className="mt-6 inline-flex min-h-11 items-center text-sm text-navy underline decoration-brass underline-offset-4">
          Return to the website
        </Link>
      </div>
    </main>
  );
}

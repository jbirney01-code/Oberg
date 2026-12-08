import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { submitInquiry } from "@/lib/firm-api";

const TYPES = ["New client consultation", "Existing client", "General question", "Other"];
const METHODS = ["Email", "Telephone"];

export function ContactForm() {
  const [startedAt] = useState(() => Date.now());
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    setPending(true);
    try {
      const result = await submitInquiry({
        data: {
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
          startedAt,
        },
      });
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

  if (done) {
    return (
      <div className="border border-navy/15 bg-white p-8" role="status">
        <h2 className="font-serif text-3xl text-navy">Thank you. We have your note.</h2>
        <p className="mt-4 leading-relaxed text-charcoal/80">
          Someone from the firm will follow up using the method you preferred. This submission does not create an
          accountant-client relationship and does not reserve a meeting time.
        </p>
      </div>
    );
  }

  return (
    <form id="consult" onSubmit={onSubmit} className="space-y-5 border border-navy/15 bg-white p-6 md:p-8" noValidate>
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="First name" name="firstName" required autoComplete="given-name" />
        <Field label="Last name" name="lastName" required autoComplete="family-name" />
        <Field label="Company name" name="company" autoComplete="organization" />
        <Field label="Email address" name="email" type="email" required autoComplete="email" />
        <Field label="Telephone number" name="phone" type="tel" autoComplete="tel" />
        <label className="block text-sm">
          <span className="text-navy">Type of inquiry</span>
          <select name="inquiryType" required defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select one
            </option>
            {TYPES.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
        <fieldset className="md:col-span-2">
          <legend className="text-sm text-navy">Preferred contact method</legend>
          <div className="mt-2 flex flex-wrap gap-4">
            {METHODS.map((method) => (
              <label key={method} className="inline-flex min-h-11 items-center gap-2 text-sm">
                <input type="radio" name="contactMethod" value={method} required className="size-4 accent-navy" />
                {method}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <label className="block text-sm">
        <span className="text-navy">Brief description of your needs</span>
        <textarea name="message" required rows={6} className={inputClass} />
      </label>
      <p className="border border-brass/50 bg-ivory px-4 py-3 text-sm leading-relaxed text-charcoal/80">
        Do not send Social Security numbers, tax identification numbers, bank details, tax returns, or other confidential
        financial documents through this form.
      </p>
      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" name="relationship" required className="mt-1 size-4 accent-navy" />
        <span>I understand that submitting this form does not establish an accountant-client relationship.</span>
      </label>
      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" name="privacy" required className="mt-1 size-4 accent-navy" />
        <span>
          I have read the{" "}
          <Link to="/privacy-policy" className="text-navy underline decoration-brass underline-offset-4">
            Privacy Policy
          </Link>{" "}
          and agree to be contacted about this inquiry.
        </span>
      </label>
      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input type="checkbox" name="consent" required className="mt-1 size-4 accent-navy" />
        <span>I consent to Oberg & Co. contacting me by the method I selected.</span>
      </label>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {error ? (
        <p role="alert" className="text-sm text-navy">
          {error}
        </p>
      ) : null}
      <button type="submit" disabled={pending} className="inline-flex min-h-11 items-center bg-navy px-6 text-sm font-medium tracking-wide text-white disabled:opacity-60">
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

const inputClass =
  "mt-2 w-full border border-navy/20 bg-ivory px-3 py-3 text-base text-charcoal outline-none focus:border-navy";

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <label className="block text-sm">
      <span className="text-navy">
        {label}
        {required ? <span className="text-brass"> *</span> : null}
      </span>
      <input name={name} type={type} required={required} autoComplete={autoComplete} className={inputClass} />
    </label>
  );
}

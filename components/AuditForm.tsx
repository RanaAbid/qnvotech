"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { auditProblems } from "@/content/leads";
import { auditSchema } from "@/lib/validations";

type FieldErrors = Record<string, string>;

const inputClass = "field";

export function AuditForm() {
  const baseId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const submittingRef = useRef(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [problem, setProblem] = useState("");

  function focusFirstInvalid(nextErrors: FieldErrors) {
    const order = ["name", "email", "websiteUrl", "biggestProblem"];
    const first = order.find((key) => nextErrors[key]);
    if (!first || !formRef.current) return;
    formRef.current.querySelector<HTMLElement>(`#${CSS.escape(`${baseId}-${first}`)}`)?.focus();
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || submittingRef.current) return;
    submittingRef.current = true;
    setPending(true);
    setFormError("");
    setErrors({});

    const form = event.currentTarget;
    const payload = {
      name: String(new FormData(form).get("name") ?? ""),
      email: String(new FormData(form).get("email") ?? ""),
      websiteUrl: String(new FormData(form).get("websiteUrl") ?? ""),
      biggestProblem: problem,
      companyWebsite: honeypot,
      turnstileToken: "",
    };

    const local = auditSchema.safeParse(payload);
    if (!local.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of local.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      focusFirstInvalid(nextErrors);
      setPending(false);
      submittingRef.current = false;
      return;
    }

    try {
      const response = await fetch("/api/audit/", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(local.data),
      });
      const body: unknown = await response.json().catch(() => null);
      if (response.status === 503) {
        setFormError(
          typeof body === "object" && body && "error" in body && typeof (body as { error: unknown }).error === "string"
            ? (body as { error: string }).error
            : "Please email info@qnvotech.com — sending is not configured yet.",
        );
        setPending(false);
        submittingRef.current = false;
        return;
      }
      if (!response.ok) {
        const nextErrors =
          typeof body === "object" && body && "errors" in body && typeof (body as { errors: unknown }).errors === "object"
            ? ((body as { errors: FieldErrors }).errors ?? {})
            : {};
        if (Object.keys(nextErrors).length) {
          setErrors(nextErrors);
          focusFirstInvalid(nextErrors);
        } else {
          setFormError(
            typeof body === "object" && body && "error" in body && typeof (body as { error: unknown }).error === "string"
              ? (body as { error: string }).error
              : "The request could not be sent. Email info@qnvotech.com.",
          );
        }
        setPending(false);
        submittingRef.current = false;
        return;
      }
      setDone(true);
    } catch {
      setFormError("Network error. Email info@qnvotech.com instead.");
    }
    setPending(false);
    submittingRef.current = false;
  }

  if (done) {
    return (
      <div className="rounded-[1.5rem] border border-navy/10 bg-white p-6 md:p-8" role="status" aria-live="polite">
        <p className="font-display text-2xl font-bold text-navy">Audit requested</p>
        <p className="mt-3 text-lg leading-relaxed text-slate">We reply within 24–48 hours with a short written audit.</p>
        <Link href="/book-consultation/" className="btn btn-blue mt-6">
          Book a consultation instead
        </Link>
      </div>
    );
  }

  return (
    <form ref={formRef} className="contact-form grid gap-5 rounded-[1.5rem] border border-navy/10 bg-white p-6 shadow-[0_18px_40px_rgba(2,40,95,0.08)] md:p-8" onSubmit={onSubmit} noValidate>
      <div className="grid gap-2">
        <label htmlFor={`${baseId}-name`} className="font-semibold text-navy">
          Name
        </label>
        <input id={`${baseId}-name`} name="name" autoComplete="name" className={inputClass} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${baseId}-name-error` : undefined} />
        {errors.name ? (
          <p id={`${baseId}-name-error`} className="field-error" role="alert">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="grid gap-2">
        <label htmlFor={`${baseId}-email`} className="font-semibold text-navy">
          Email
        </label>
        <input id={`${baseId}-email`} name="email" type="email" autoComplete="email" className={inputClass} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? `${baseId}-email-error` : undefined} />
        {errors.email ? (
          <p id={`${baseId}-email-error`} className="field-error" role="alert">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="grid gap-2">
        <label htmlFor={`${baseId}-websiteUrl`} className="font-semibold text-navy">
          Website URL
        </label>
        <input id={`${baseId}-websiteUrl`} name="websiteUrl" type="url" inputMode="url" placeholder="https://" className={inputClass} aria-invalid={Boolean(errors.websiteUrl)} aria-describedby={errors.websiteUrl ? `${baseId}-websiteUrl-error` : undefined} />
        {errors.websiteUrl ? (
          <p id={`${baseId}-websiteUrl-error`} className="field-error" role="alert">
            {errors.websiteUrl}
          </p>
        ) : null}
      </div>

      <div className="grid gap-2">
        <label htmlFor={`${baseId}-biggestProblem`} className="font-semibold text-navy">
          Biggest problem
        </label>
        <select
          id={`${baseId}-biggestProblem`}
          className={inputClass}
          value={problem}
          onChange={(event) => setProblem(event.target.value)}
          aria-invalid={Boolean(errors.biggestProblem)}
          aria-describedby={errors.biggestProblem ? `${baseId}-biggestProblem-error` : undefined}
        >
          <option value="">Select one</option>
          {auditProblems.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
        {errors.biggestProblem ? (
          <p id={`${baseId}-biggestProblem-error`} className="field-error" role="alert">
            {errors.biggestProblem}
          </p>
        ) : null}
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${baseId}-companyWebsite`}>Company website</label>
        <input id={`${baseId}-companyWebsite`} tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
      </div>

      {formError ? (
        <p className="field-error" role="alert" aria-live="assertive">
          {formError}
        </p>
      ) : null}

      <button type="submit" className="btn btn-blue min-h-11 w-full sm:w-auto" disabled={pending}>
        {pending ? "Sending…" : "Request free audit"}
      </button>
    </form>
  );
}

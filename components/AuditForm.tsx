"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { TurnstileWidget } from "@/components/TurnstileWidget";
import { FieldMessage, FormStatus, fieldStateClass, resolveFieldState } from "@/components/FormFeedback";
import { auditProblems } from "@/content/leads";
import { trackLeadFormSubmit } from "@/lib/track-lead";
import { auditSchema } from "@/lib/validations";

type FieldErrors = Record<string, string>;

const inputClass = "field";

export function AuditForm({ siteKey }: { siteKey: string }) {
  const baseId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const submittingRef = useRef(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [problem, setProblem] = useState("");
  const [token, setToken] = useState("");
  const [valid, setValid] = useState<Record<string, boolean>>({});

  function getPayload(form?: HTMLFormElement) {
    const source = form ?? formRef.current;
    const data = source ? new FormData(source) : new FormData();
    return {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      websiteUrl: String(data.get("websiteUrl") ?? ""),
      biggestProblem: String(data.get("biggestProblem") ?? ""),
      companyWebsite: honeypot,
      turnstileToken: token,
    };
  }

  function validateField(name: string, form?: HTMLFormElement) {
    const parsed = auditSchema.safeParse(getPayload(form));
    let message = "";
    if (!parsed.success) {
      const issue = parsed.error.issues.find((item) => item.path[0] === name);
      if (issue) message = issue.message;
    }
    setErrors((current) => {
      const next = { ...current };
      if (message) next[name] = message;
      else delete next[name];
      return next;
    });
    setValid((current) => {
      const next = { ...current };
      if (message) delete next[name];
      else next[name] = true;
      return next;
    });
  }

  function inputClassFor(name: string) {
    return `${inputClass}${fieldStateClass(resolveFieldState(errors[name], valid[name]))}`;
  }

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
    setValid({});

    const form = event.currentTarget;
    const payload = getPayload(form);

    const local = auditSchema.safeParse(payload);
    if (!local.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of local.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !nextErrors[key]) nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      setValid({});
      focusFirstInvalid(nextErrors);
      setPending(false);
      submittingRef.current = false;
      return;
    }

    if (siteKey && !token) {
      setFormError("Complete the spam check before sending.");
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
      if (!response.ok || !(typeof body === "object" && body !== null && "ok" in body && body.ok === true)) {
        const nextErrors =
          typeof body === "object" && body && "errors" in body && typeof (body as { errors: unknown }).errors === "object"
            ? ((body as { errors: FieldErrors }).errors ?? {})
            : {};
        if (Object.keys(nextErrors).length) {
          setErrors(nextErrors);
          setValid({});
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
      setToken("");
      if (!honeypot.trim()) {
        trackLeadFormSubmit("free-website-audit");
      }
    } catch {
      setFormError("Network error. Email info@qnvotech.com instead.");
    }
    setPending(false);
    submittingRef.current = false;
  }

  if (done) {
    return (
      <FormStatus tone="success" className="lead-audit-form__done" title="Audit requested">
        <p className="form-status__body mt-3 text-lg leading-relaxed">
          We sent a confirmation email to you and notified the QNVO inbox. Expect the written audit within 24–48 hours.
        </p>
        <Link href="/book-consultation/" className="btn btn-blue mt-6 w-full sm:w-auto">
          Book a consultation instead
        </Link>
      </FormStatus>
    );
  }

  return (
    <form ref={formRef} className="contact-form grid gap-5 rounded-[1.5rem] border border-navy/10 bg-white p-6 shadow-[0_18px_40px_rgba(2,40,95,0.08)] md:p-8" onSubmit={onSubmit} noValidate>
      <div className="grid gap-2">
        <label htmlFor={`${baseId}-name`} className="font-semibold text-navy">
          Name
        </label>
        <input id={`${baseId}-name`} name="name" autoComplete="name" className={inputClassFor("name")} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${baseId}-name-error` : undefined} onBlur={(event) => validateField("name", event.currentTarget.form ?? undefined)} />
        {errors.name ? (
          <FieldMessage id={`${baseId}-name-error`} tone="error">
            {errors.name}
          </FieldMessage>
        ) : null}
      </div>

      <div className="grid gap-2">
        <label htmlFor={`${baseId}-email`} className="font-semibold text-navy">
          Email
        </label>
        <input id={`${baseId}-email`} name="email" type="email" autoComplete="email" className={inputClassFor("email")} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? `${baseId}-email-error` : undefined} onBlur={(event) => validateField("email", event.currentTarget.form ?? undefined)} />
        {errors.email ? (
          <FieldMessage id={`${baseId}-email-error`} tone="error">
            {errors.email}
          </FieldMessage>
        ) : null}
      </div>

      <div className="grid gap-2">
        <label htmlFor={`${baseId}-websiteUrl`} className="font-semibold text-navy">
          Website URL
        </label>
        <input id={`${baseId}-websiteUrl`} name="websiteUrl" type="url" inputMode="url" placeholder="https://" className={inputClassFor("websiteUrl")} aria-invalid={Boolean(errors.websiteUrl)} aria-describedby={errors.websiteUrl ? `${baseId}-websiteUrl-error` : undefined} onBlur={(event) => validateField("websiteUrl", event.currentTarget.form ?? undefined)} />
        {errors.websiteUrl ? (
          <FieldMessage id={`${baseId}-websiteUrl-error`} tone="error">
            {errors.websiteUrl}
          </FieldMessage>
        ) : null}
      </div>

      <div className="grid gap-2">
        <label htmlFor={`${baseId}-biggestProblem`} className="font-semibold text-navy">
          Biggest problem
        </label>
        <select
          id={`${baseId}-biggestProblem`}
          className={inputClassFor("biggestProblem")}
          name="biggestProblem"
          value={problem}
          onChange={(event) => {
            const next = event.target.value;
            setProblem(next);
            setErrors((current) => {
              const nextErrors = { ...current };
              if (next) delete nextErrors.biggestProblem;
              return nextErrors;
            });
            setValid((current) => {
              const nextValid = { ...current };
              if (next) nextValid.biggestProblem = true;
              else delete nextValid.biggestProblem;
              return nextValid;
            });
          }}
          onBlur={(event) => validateField("biggestProblem", event.currentTarget.form ?? undefined)}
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
          <FieldMessage id={`${baseId}-biggestProblem-error`} tone="error">
            {errors.biggestProblem}
          </FieldMessage>
        ) : null}
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${baseId}-companyWebsite`}>Company website</label>
        <input id={`${baseId}-companyWebsite`} tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
      </div>

      <TurnstileWidget siteKey={siteKey} onToken={setToken} />

      {formError ? (
        <FormStatus tone="error" title="Could not send request">
          {formError}
        </FormStatus>
      ) : null}

      <button type="submit" className="btn btn-blue min-h-11 w-full sm:w-auto" disabled={pending}>
        {pending ? "Sending…" : "Request free audit"}
      </button>
    </form>
  );
}

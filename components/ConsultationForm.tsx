"use client";

import Link from "next/link";
import { useId, useRef, useState, type FormEvent } from "react";
import { consultationServices } from "@/content/leads";
import { TurnstileWidget } from "@/components/TurnstileWidget";
import { FieldMessage, FormStatus, fieldStateClass, resolveFieldState } from "@/components/FormFeedback";
import { trackLeadFormSubmit } from "@/lib/track-lead";
import { consultationSchema } from "@/lib/validations";

type FieldErrors = Record<string, string>;

const inputClass = "field";

export function ConsultationForm({ siteKey }: { siteKey: string }) {
  const baseId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const submittingRef = useRef(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [service, setService] = useState("");
  const [token, setToken] = useState("");
  const [valid, setValid] = useState<Record<string, boolean>>({});

  function getPayload(form?: HTMLFormElement) {
    const source = form ?? formRef.current;
    const data = source ? new FormData(source) : new FormData();
    return {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      service: String(data.get("service") ?? ""),
      preferredSlot: String(data.get("preferredSlot") ?? ""),
      message: String(data.get("message") ?? ""),
      companyWebsite: honeypot,
      turnstileToken: token,
    };
  }

  function validateField(name: string, form?: HTMLFormElement) {
    const parsed = consultationSchema.safeParse(getPayload(form));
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
    const order = ["name", "email", "service", "preferredSlot", "message"];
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

    const payload = getPayload(event.currentTarget);

    const local = consultationSchema.safeParse(payload);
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
      const response = await fetch("/api/consultation/", {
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
        trackLeadFormSubmit("book-consultation");
      }
    } catch {
      setFormError("Network error. Email info@qnvotech.com instead.");
    }
    setPending(false);
    submittingRef.current = false;
  }

  if (done) {
    return (
      <FormStatus tone="success" className="rounded-[1.5rem] p-6 md:p-8" title="Request received">
        <p className="form-status__body mt-3 text-lg leading-relaxed">
          We sent a confirmation email to you and notified the QNVO inbox. You get the slot confirmation within 24 hours if your preferred time is free.
        </p>
        <Link href="/free-website-audit/" className="btn btn-outline mt-6">
          Prefer a free website audit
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
        <label htmlFor={`${baseId}-service`} className="font-semibold text-navy">
          Service
        </label>
        <select
          id={`${baseId}-service`}
          className={inputClassFor("service")}
          name="service"
          value={service}
          onChange={(event) => {
            const next = event.target.value;
            setService(next);
            setErrors((current) => {
              const nextErrors = { ...current };
              if (next) delete nextErrors.service;
              return nextErrors;
            });
            setValid((current) => {
              const nextValid = { ...current };
              if (next) nextValid.service = true;
              else delete nextValid.service;
              return nextValid;
            });
          }}
          onBlur={(event) => validateField("service", event.currentTarget.form ?? undefined)}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? `${baseId}-service-error` : undefined}
        >
          <option value="">Select one</option>
          {consultationServices.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
        {errors.service ? (
          <FieldMessage id={`${baseId}-service-error`} tone="error">
            {errors.service}
          </FieldMessage>
        ) : null}
      </div>

      <div className="grid gap-2">
        <label htmlFor={`${baseId}-preferredSlot`} className="font-semibold text-navy">
          Preferred day / time
        </label>
        <input
          id={`${baseId}-preferredSlot`}
          name="preferredSlot"
          className={inputClassFor("preferredSlot")}
          placeholder="e.g. Tuesday afternoon PKT"
          aria-invalid={Boolean(errors.preferredSlot)}
          aria-describedby={errors.preferredSlot ? `${baseId}-preferredSlot-error` : undefined}
          onBlur={(event) => validateField("preferredSlot", event.currentTarget.form ?? undefined)}
        />
        {errors.preferredSlot ? (
          <FieldMessage id={`${baseId}-preferredSlot-error`} tone="error">
            {errors.preferredSlot}
          </FieldMessage>
        ) : null}
      </div>

      <div className="grid gap-2">
        <label htmlFor={`${baseId}-message`} className="font-semibold text-navy">
          Message
        </label>
        <textarea
          id={`${baseId}-message`}
          name="message"
          rows={5}
          className={inputClassFor("message")}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${baseId}-message-error` : undefined}
          onBlur={(event) => validateField("message", event.currentTarget.form ?? undefined)}
        />
        {errors.message ? (
          <FieldMessage id={`${baseId}-message-error`} tone="error">
            {errors.message}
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
        {pending ? "Sending…" : "Request consultation"}
      </button>
    </form>
  );
}

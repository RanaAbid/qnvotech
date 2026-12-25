"use client";

import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from "react";
import {
  contactRegions,
  contactServiceOptions,
  countriesForRegion,
} from "@/lib/contact-options";
import { ThemedSelect } from "@/components/ThemedSelect";
import { TurnstileWidget } from "@/components/TurnstileWidget";
import { FieldMessage, FormStatus, fieldStateClass, resolveFieldState } from "@/components/FormFeedback";
import { trackLeadFormSubmit } from "@/lib/track-lead";
import type { ContactPrefill } from "@/lib/contact-links";
import { contactSchema } from "@/lib/validations";

type FieldErrors = Record<string, string>;

const inputClass = "field";
const serviceOptions = contactServiceOptions();

export function ContactForm({
  siteKey,
  prefill,
}: {
  siteKey: string;
  prefill?: ContactPrefill;
}) {
  const baseId = useId();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
  const [token, setToken] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [region, setRegion] = useState("");
  const [country, setCountry] = useState("");
  const [captchaActive, setCaptchaActive] = useState(false);
  const [serviceInterest, setServiceInterest] = useState(prefill?.serviceInterest ?? "");
  const [message, setMessage] = useState(prefill?.message ?? "");
  const [valid, setValid] = useState<Record<string, boolean>>(() =>
    prefill?.serviceInterest ? { serviceInterest: true } : ({} as Record<string, boolean>),
  );
  const formRef = useRef<HTMLFormElement>(null);
  const submittingRef = useRef(false);

  const countryOptions = useMemo(() => countriesForRegion(region), [region]);

  useEffect(() => {
    const timer = window.setTimeout(() => setCaptchaActive(true), 1600);
    return () => window.clearTimeout(timer);
  }, []);

  function armCaptcha() {
    setCaptchaActive(true);
  }

  function getPayload(form?: HTMLFormElement) {
    const source = form ?? formRef.current;
    const data = source ? new FormData(source) : new FormData();
    return {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      organization: String(data.get("organization") ?? ""),
      region: String(data.get("region") ?? ""),
      country: String(data.get("country") ?? ""),
      serviceInterest: String(data.get("serviceInterest") ?? ""),
      message: String(data.get("message") ?? ""),
      companyWebsite: honeypot,
      turnstileToken: token,
    };
  }

  function validateField(name: string, form?: HTMLFormElement) {
    const parsed = contactSchema.safeParse(getPayload(form));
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

  function focusFirstInvalid(nextErrors: FieldErrors) {
    const order = ["name", "email", "organization", "region", "country", "serviceInterest", "message"];
    const first = order.find((key) => nextErrors[key]);
    if (!first || !formRef.current) return;
    const idSuffix = first === "serviceInterest" ? "service" : first;
    formRef.current.querySelector<HTMLElement>(`#${CSS.escape(`${baseId}-${idSuffix}`)}`)?.focus();
  }

  function onRegionChange(next: string) {
    setRegion(next);
    setCountry("");
    setErrors((current) => {
      const nextErrors = { ...current };
      delete nextErrors.country;
      if (next) delete nextErrors.region;
      return nextErrors;
    });
    setValid((current) => {
      const nextValid = { ...current };
      delete nextValid.country;
      if (next) nextValid.region = true;
      else delete nextValid.region;
      return nextValid;
    });
  }

  function onCountryChange(next: string) {
    setCountry(next);
    setErrors((current) => {
      const nextErrors = { ...current };
      if (next) delete nextErrors.country;
      return nextErrors;
    });
    setValid((current) => {
      const nextValid = { ...current };
      if (next) nextValid.country = true;
      else delete nextValid.country;
      return nextValid;
    });
  }

  function onServiceChange(next: string) {
    setServiceInterest(next);
    setErrors((current) => {
      const nextErrors = { ...current };
      if (next) delete nextErrors.serviceInterest;
      return nextErrors;
    });
    setValid((current) => {
      const nextValid = { ...current };
      if (next) nextValid.serviceInterest = true;
      else delete nextValid.serviceInterest;
      return nextValid;
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || submittingRef.current) return;

    setFormError("");
    setDone(false);
    const formElement = event.currentTarget;
    const payload = getPayload(formElement);
    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setValid((current) => {
        const nextValid = { ...current };
        for (const key of Object.keys(next)) delete nextValid[key];
        return nextValid;
      });
      focusFirstInvalid(next);
      void import("@/lib/notify").then(({ notify }) =>
        notify.validation(next, {
          title: "Form needs attention",
          intro: "Fix the highlighted fields below, then submit again. Validation also runs when a field loses focus.",
        }),
      );
      return;
    }
    if (siteKey && !token) {
      setCaptchaActive(true);
      setFormError("Complete the spam check before sending.");
      void import("@/lib/notify").then(({ notify }) =>
        notify.error("Spam check required", "Complete the captcha, then submit again."),
      );
      return;
    }
    setErrors({});
    setValid({});
    submittingRef.current = true;
    setPending(true);
    try {
      const response = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const body: unknown = await response.json().catch(() => null);
      if (response.ok && typeof body === "object" && body !== null && "ok" in body && body.ok === true) {
        setDone(true);
        formElement.reset();
        setHoneypot("");
        setToken("");
        setRegion("");
        setCountry("");
        setServiceInterest("");
        setMessage("");
        setValid({});
        if (!String(payload.companyWebsite ?? "").trim()) {
          trackLeadFormSubmit("contact");
        }
        void import("@/lib/notify").then(({ notify }) =>
          notify.success(
            "Message submitted",
            "If email delivery is configured, your message is on its way to the QNVO Technologies inbox. You can also write to info@qnvotech.com.",
          ),
        );
        return;
      }
      if (body && typeof body === "object" && "errors" in body && body.errors && typeof body.errors === "object") {
        const next: FieldErrors = {};
        for (const [key, value] of Object.entries(body.errors)) {
          if (typeof value === "string") next[key] = value;
        }
        setErrors(next);
        setValid((current) => {
          const nextValid = { ...current };
          for (const key of Object.keys(next)) delete nextValid[key];
          return nextValid;
        });
        if (Object.keys(next).length) {
          focusFirstInvalid(next);
          void import("@/lib/notify").then(({ notify }) => notify.validation(next));
          return;
        }
      }
      const message =
        body && typeof body === "object" && "error" in body && typeof body.error === "string"
          ? body.error
          : "The message could not be sent. Email info@qnvotech.com instead.";
      setFormError(message);
      void import("@/lib/notify").then(({ notify }) => notify.error("Could not send message", message));
    } catch {
      const message = "The message could not be sent. Email info@qnvotech.com instead.";
      setFormError(message);
      void import("@/lib/notify").then(({ notify }) => notify.error("Could not send message", message));
    } finally {
      submittingRef.current = false;
      setPending(false);
    }
  }

  function fieldError(name: string) {
    return errors[name] ? (
      <FieldMessage id={`${baseId}-${name}-error`} tone="error">
        {errors[name]}
      </FieldMessage>
    ) : null;
  }

  function inputClassFor(name: string) {
    return `${inputClass}${fieldStateClass(resolveFieldState(errors[name], valid[name]))}`;
  }

  function describedBy(name: string, hintId?: string) {
    const parts = [hintId, errors[name] ? `${baseId}-${name}-error` : ""].filter(Boolean);
    return parts.length ? parts.join(" ") : undefined;
  }

  function RequiredMark() {
    return (
      <span className="font-normal text-slate">
        {" "}
        <span aria-hidden="true">*</span>
        <span className="sr-only">(required)</span>
      </span>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="soft-card contact-form relative space-y-5 p-6 md:p-8"
      aria-busy={pending}
      onFocusCapture={armCaptcha}
      onPointerDownCapture={armCaptcha}
    >
      {prefill?.contextLabel ? (
        <div className="form-context-banner" role="status">
          <p className="form-context-banner__eyebrow">Coming from</p>
          <p className="form-context-banner__title">{prefill.contextLabel}</p>
          <p className="form-context-banner__copy">
            Related fields are prefilled. You can still change Service interest or the message before sending.
          </p>
        </div>
      ) : null}
      <p className="text-sm text-slate">
        Required fields are marked with an asterisk (<span aria-hidden="true">*</span>). Validation messages appear when a field loses focus and on submit.
      </p>
      {formError ? (
        <FormStatus tone="error" title="Could not send message">
          {formError}
        </FormStatus>
      ) : null}
      {done ? (
        <FormStatus tone="success" title="Your message was submitted.">
          We sent a confirmation email to you and notified the QNVO inbox. You can also write to info@qnvotech.com if you need to add details.
        </FormStatus>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${baseId}-name`} className="font-semibold text-navy">
            Full name
            <RequiredMark />
          </label>
          <input
            id={`${baseId}-name`}
            name="name"
            autoComplete="name"
            required
            maxLength={80}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
            className={inputClassFor("name")}
            onBlur={(event) => validateField("name", event.currentTarget.form ?? undefined)}
          />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor={`${baseId}-email`} className="font-semibold text-navy">
            Email
            <RequiredMark />
          </label>
          <input
            id={`${baseId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={254}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
            className={inputClassFor("email")}
            onBlur={(event) => validateField("email", event.currentTarget.form ?? undefined)}
          />
          {fieldError("email")}
        </div>
      </div>

      <div>
        <label htmlFor={`${baseId}-organization`} className="font-semibold text-navy">
          Organization <span className="font-normal">(optional)</span>
        </label>
        <input
          id={`${baseId}-organization`}
          name="organization"
          autoComplete="organization"
          maxLength={120}
          aria-invalid={Boolean(errors.organization)}
          aria-describedby={describedBy("organization")}
          className={inputClassFor("organization")}
          onBlur={(event) => validateField("organization", event.currentTarget.form ?? undefined)}
        />
        {fieldError("organization")}
      </div>

      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className="sr-only">Location</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${baseId}-region`} className="font-semibold text-navy">
              Region
              <RequiredMark />
            </label>
            {/* Native select — custom combobox was dropping clicks on some browsers / live builds */}
            <select
              id={`${baseId}-region`}
              name="region"
              required
              value={region}
              aria-invalid={Boolean(errors.region)}
              aria-describedby={describedBy("region", `${baseId}-region-hint`)}
              className={`${inputClass}${fieldStateClass(resolveFieldState(errors.region, valid.region))}`}
              onChange={(event) => onRegionChange(event.target.value)}
              onBlur={() => {
                validateField("region");
                validateField("country");
              }}
            >
              <option value="">Select a region</option>
              {contactRegions.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            <p id={`${baseId}-region-hint`} className="mt-2 text-sm text-slate">
              Choose where you are based. Country options load from that region — services are available worldwide.
            </p>
            {fieldError("region")}
          </div>
          <div>
            <label htmlFor={`${baseId}-country`} className="font-semibold text-navy">
              Country
              <RequiredMark />
            </label>
            <select
              id={`${baseId}-country`}
              name="country"
              required
              value={country}
              disabled={!region}
              aria-invalid={Boolean(errors.country)}
              aria-describedby={describedBy("country")}
              autoComplete="country-name"
              className={`${inputClass}${fieldStateClass(resolveFieldState(errors.country, valid.country))}`}
              onChange={(event) => onCountryChange(event.target.value)}
              onBlur={() => validateField("country")}
            >
              <option value="">{region ? "Select a country" : "Select a region first"}</option>
              {countryOptions.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            {fieldError("country")}
          </div>
        </div>
      </fieldset>

      <div>
        <label htmlFor={`${baseId}-service`} className="font-semibold text-navy">
          Service interest
          <RequiredMark />
        </label>
        <ThemedSelect
          id={`${baseId}-service`}
          name="serviceInterest"
          label="Service interest"
          value={serviceInterest}
          onChange={onServiceChange}
          groups={serviceOptions}
          placeholder="Select a service area"
          searchPlaceholder="Search services…"
          variant="rich"
          required
          invalid={Boolean(errors.serviceInterest)}
          valid={Boolean(valid.serviceInterest) && !errors.serviceInterest}
          describedBy={describedBy("serviceInterest", `${baseId}-service-hint`)}
          onBlur={() => validateField("serviceInterest")}
        />
        <p id={`${baseId}-service-hint`} className="mt-2 text-sm text-slate">
          Choose the closest match. You can describe more than one area in the message.
        </p>
        {fieldError("serviceInterest")}
      </div>

      <div>
        <label htmlFor={`${baseId}-message`} className="font-semibold text-navy">
          Message
          <RequiredMark />
        </label>
        <textarea
          id={`${baseId}-message`}
          name="message"
          required
          minLength={20}
          maxLength={4000}
          rows={6}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy("message", `${baseId}-message-hint`)}
          className={inputClassFor("message")}
          onBlur={(event) => validateField("message", event.currentTarget.form ?? undefined)}
        />
        <p id={`${baseId}-message-hint`} className="mt-2 text-sm text-slate">
          At least 20 characters. Do not include passwords, payment cards or other secrets.
        </p>
        {fieldError("message")}
      </div>

      <div aria-hidden="true" className="absolute left-[-10000px] h-px w-px overflow-hidden">
        <label htmlFor={`${baseId}-company`}>Company website</label>
        <input
          id={`${baseId}-company`}
          name="companyWebsite"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>
      <TurnstileWidget siteKey={siteKey} onToken={setToken} active={captchaActive} />
      <button type="submit" disabled={pending} className="btn btn-blue disabled:cursor-not-allowed disabled:opacity-80">
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

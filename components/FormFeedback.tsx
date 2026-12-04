import type { ReactNode } from "react";

type FormStatusProps = {
  tone: "error" | "success";
  title?: string;
  children: ReactNode;
  className?: string;
};

export function FormStatus({ tone, title, children, className = "" }: FormStatusProps) {
  const isError = tone === "error";
  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      className={`form-status form-status--${tone}${className ? ` ${className}` : ""}`}
    >
      {title ? <p className="form-status__title">{title}</p> : null}
      {typeof children === "string" ? <p className="form-status__body">{children}</p> : children}
    </div>
  );
}

export function FieldMessage({
  id,
  tone,
  children,
}: {
  id: string;
  tone: "error" | "success";
  children: string;
}) {
  return (
    <p id={id} className={tone === "error" ? "field-error" : "field-success"} role={tone === "error" ? "alert" : "status"}>
      {children}
    </p>
  );
}

export function fieldStateClass(state: "idle" | "error" | "success") {
  if (state === "error") return " is-invalid";
  if (state === "success") return " is-valid";
  return "";
}

export function resolveFieldState(error?: string, valid?: boolean): "idle" | "error" | "success" {
  if (error) return "error";
  if (valid) return "success";
  return "idle";
}

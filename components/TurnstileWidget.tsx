"use client";

import { useEffect, useRef } from "react";

type TurnstileRenderOptions = {
  sitekey: string;
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": () => void;
};

interface TurnstileApi {
  render: (element: HTMLElement, options: TurnstileRenderOptions) => string;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export function TurnstileWidget({
  siteKey,
  onToken,
}: {
  siteKey: string;
  onToken: (token: string) => void;
}) {
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!siteKey || !widgetRef.current) return;
    const nonce = document.body.dataset.cspNonce ?? "";
    let widgetId = "";
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    if (nonce) script.nonce = nonce;
    script.onload = () => {
      if (!widgetRef.current || !window.turnstile) return;
      widgetId = window.turnstile.render(widgetRef.current, {
        sitekey: siteKey,
        callback: (value) => onToken(value),
        "expired-callback": () => onToken(""),
        "error-callback": () => onToken(""),
      });
    };
    document.head.appendChild(script);
    return () => {
      script.remove();
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, [onToken, siteKey]);

  if (!siteKey) return null;
  return <div ref={widgetRef} className="min-h-16" role="group" aria-label="Spam check" />;
}


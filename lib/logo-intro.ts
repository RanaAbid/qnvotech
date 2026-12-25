/** Shared with the home-page boot script and LogoIntro client component. */
export const LOGO_INTRO_STORAGE_KEY = "qnvo-logo-intro-v3";

/**
 * First-visit cover hid the homepage LCP image for ~3.7s. Skip it unless
 * `?intro=1` is present (preview). Lab skip below stays as a second guard.
 * Keep this logic tiny — it is also inlined into the home boot script.
 */
export function shouldSkipLogoIntroForLab(): boolean {
  if (typeof navigator === "undefined") return false;
  if (navigator.webdriver) return true;
  const ua = navigator.userAgent || "";
  if (/Chrome-Lighthouse|Lighthouse|PageSpeed|GTMetrix|Pingdom|HeadlessChrome/i.test(ua)) {
    return true;
  }
  return false;
}

/** Snippet for the synchronous home boot script (no imports). */
export const LOGO_INTRO_LAB_SKIP_JS =
  'if(navigator.webdriver){document.documentElement.classList.add("qnvo-intro-skip");return;}if(/Chrome-Lighthouse|Lighthouse|PageSpeed|GTMetrix|Pingdom|HeadlessChrome/i.test(navigator.userAgent||"")){document.documentElement.classList.add("qnvo-intro-skip");return;}';

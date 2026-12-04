// The words the site's own code writes, in every language the site serves.
//
// Page copy lives in content/*.json. Everything else a visitor reads comes
// from here: a tool's labels, buttons, placeholders, progress and result
// states, error messages and their fixes, aria-labels, the header's and the
// footer's own words. A component never writes a sentence inline.
//
// How a page uses it: the page (a server component) knows its language
// (the resolved locale's code, or siteConfig.language) and passes
// `uiStringsFor(language)` to its "use client" tool as a prop; the tool
// renders `t.someKey`. This module imports nothing, so a client component
// that does import it ships only these strings, never lib/site-config.json.
// A new language is then a data change: add its entry below and its pages
// under /{code}/, and no component changes.
//
// The site's to write and extend: the starter ships it empty.

/** Every string the site's code uses, in the primary language. */
const primary = {
  dropHint: "Drop a recording here to make a reversed WAV.", fieldAlt: "Field recording outdoors", clipAlt: "Preparing an audio clip for editing", doorAlt: "A door hinge in close-up", optionalEmail: "Email for a reply (optional)", menu: "Menu",
  pick: "Choose audio file", change: "Change file", drop: "Drop your audio file here", hint: "MP3, WAV and other browser-readable audio", need: "Choose a file to reverse", start: "Reverse audio", reading: "Reading file", decoding: "Decoding audio", reversing: "Reversing frames", encoding: "Encoding WAV", cancel: "Cancel", cancelled: "Cancelled. You can start again or choose another file.", fail: "This recording could not be processed. Try a shorter file or export it as PCM WAV and choose it again.", invalid: "Choose one audio file at a time.", result: "Reversed WAV", playOriginal: "Play original audio", playReversed: "Play reversed audio", pauseOriginal: "Pause original audio", pauseReversed: "Pause reversed audio", seek: "Playback position", download: "Download reversed WAV", listenFail: "Playback could not start. Try again or download the WAV to listen.", saveHelp: "If the save was interrupted, choose Download reversed WAV again.", skip: "Skip to content", navLabel: "Site navigation", built: "Built with ShipSite", contactEmail: "Your email", contactMessage: "Message", send: "Send message", sending: "Sending…", sent: "Message received. Thank you.", contactFail: "Your message was not sent. Please try again.", questions: "Questions about reversing audio", privacyHint: "Your recording stays on this device.", localReady: "Ready to reverse", another: "Reverse another file", timeSep: " / ",
  // toolErrorTooLarge: "This file is over {limit}. Trim it or pick a smaller one.",
} satisfies Record<string, string>;

export type UiStringKey = keyof typeof primary;
export type UiStrings = Record<UiStringKey, string>;

/** Each secondary language, keyed by its locale code ("es", "pt"). Written
 * for that market, not translated word for word: its examples, units and
 * genres are the ones its visitors know. A key left out shows the primary
 * text, which QA reports on that locale's pages. */
const translations: Record<string, Partial<UiStrings>> = {
};

/** The strings of one language, the primary text filling any key it lacks. */
export function uiStringsFor(language: string): UiStrings {
  const code = (language || "").trim().toLowerCase();
  const own = translations[code] ?? translations[code.split("-")[0]] ?? {};
  return { ...primary, ...own } as UiStrings;
}

/** Fill "{name}" slots: formatMessage(t.toolErrorTooLarge, { limit: "50 MB" }). */
export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (slot, name: string) => (name in values ? String(values[name]) : slot));
}

/** A number as this language writes it (1,234.5 or 1.234,5). */
export function formatNumber(value: number, language: string, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(language || "en", options).format(value);
}

/** A price in its own currency, as this language writes it (R$ 29,90, 9,99 €). */
export function formatPrice(amount: number, currency: string, language: string): string {
  return new Intl.NumberFormat(language || "en", { style: "currency", currency }).format(amount);
}

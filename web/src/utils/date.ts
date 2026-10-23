// Intl defaults to the browser UI locale, which can differ from the user's preferred languages
// (e.g. English browser UI with Polish as the preferred language). Use navigator.languages
// so dates follow the language preferences configured in the browser.
export function formatDateTime(date: number | string | Date) {
  return new Date(date).toLocaleString(navigator.languages);
}

import type { TOptions } from "i18next";

// Crowdin still supplies v3 base/_plural pairs. Other Outline locales used
// numbered suffixes in v3 and fall back to the base key in these catalogues.
const pairedLanguages = new Set([
  "ca",
  "da",
  "de",
  "en",
  "es",
  "fr",
  "hu",
  "it",
  "nb",
  "nl",
  "pt",
  "sv",
  "tr",
]);

/** Keep the existing Crowdin lookup order until the catalogues migrate together. */
export const crowdinPlurals = {
  type: "i18nFormat" as const,
  handleAsObject: true,
  addLookupKeys(
    keys: string[],
    key: string,
    locale: string,
    _namespace: string,
    { count, context }: TOptions
  ) {
    const language = locale.split("-")[0];
    const zeroIsSingular =
      language === "fr" || language === "tr" || locale === "pt-BR";
    const plural =
      typeof count === "number" &&
      pairedLanguages.has(language) &&
      (zeroIsSingular ? Math.abs(count) > 1 : Math.abs(count) !== 1);

    if (plural) {
      keys.push(`${key}_plural`);
    }
    if (
      (typeof context === "string" && context !== "") ||
      typeof context === "number"
    ) {
      keys.push(`${key}_${context}`);
      if (plural) {
        keys.push(`${key}_${context}_plural`);
      }
    }
  },
};

import { createInstance } from "i18next";
import { crowdinPlurals } from "./crowdinPlurals";

describe("Crowdin plural keys", () => {
  it.each([
    ["en-US", 0, "plural"],
    ["en-US", 1, "base"],
    ["de-DE", 2, "plural"],
    ["fr-FR", 0, "base"],
    ["tr-TR", 0, "base"],
    ["pt-BR", 0, "base"],
    ["pt-PT", 0, "plural"],
    ["ja-JP", 2, "base"],
    ["pl-PL", 5, "base"],
  ] as const)("keeps %s lookup for count %i", async (lng, count, expected) => {
    const instance = createInstance().use(crowdinPlurals);
    await instance.init({
      lng,
      fallbackLng: false,
      resources: {
        [lng]: {
          translation: {
            item: "base {{count}}",
            item_plural: "plural {{count}}",
            item_short: "short base {{count}}",
            item_short_plural: "short plural {{count}}",
          },
        },
      },
    });

    const translate = instance.getFixedT(lng);
    expect(translate("item", { count })).toBe(`${expected} ${count}`);
    expect(translate("item", { count, context: "short" })).toBe(
      `short ${expected} ${count}`
    );
  });
});

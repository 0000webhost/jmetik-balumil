import { describe, expect, it } from "vitest";

import { TEXTS as en } from "@/components/site/i18n/en";
import { TEXTS as fr } from "@/components/site/i18n/fr";
import { TEXTS as itTexts } from "@/components/site/i18n/it";
import { KEYS } from "@/components/site/i18n/keys";
import { TEXTS as zh } from "@/components/site/i18n/zh";

describe("extra translations", () => {
  it("has one text per Spanish source text in every language", () => {
    for (const texts of [en, fr, itTexts, zh]) {
      expect(texts).toHaveLength(KEYS.length);
      expect(texts.every((text) => text.trim().length > 0)).toBe(true);
    }
  });
});

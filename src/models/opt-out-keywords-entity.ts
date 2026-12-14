import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OptOutKeywordsEntity = {
  /**
   * Combination of KeywordType and Locale in format: {KeywordType}.{Locale}
   *
   * Valid KeywordTypes: STOP, START, HELP Valid Locales: See LocaleEnum for full list
   *
   * Examples: STOP.ENGLISH, START.SPANISH, HELP.FRENCH
   */
  keywordType: string;
  /** The message type identifier (typically country codes or special identifiers) */
  messageType: string;
  /** The keyword to add */
  keyword: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const optOutKeywordsEntityProperties: s.Shape<OptOutKeywordsEntity> = {
  keywordType: s.string(),
  messageType: s.string(),
  keyword: s.string(),
};

export const optOutKeywordsEntityInternalSchema: Schema<OptOutKeywordsEntity> =
  s.object<OptOutKeywordsEntity>(optOutKeywordsEntityProperties, { additionalProperties: s.json() });

export const optOutKeywordsEntitySchema: Schema<OptOutKeywordsEntity> = s.lazySchema(() =>
  s.object<OptOutKeywordsEntity>(
    {
      ...optOutKeywordsEntityProperties,
      keywordType: s
        .string()
        .check(
          s.pattern(
            "^(STOP|START|HELP)\\.(ALL|AFRIKAANS|ARABIC|BENGALI|CHINESE|CROATIAN|CZECH|DANISH|DUTCH|ENGLISH|ESTONIAN|FINNISH|FRENCH|GERMAN|GREEK|HEBREW|HINDI|HUNGARIAN|ITALIAN|JAPANESE|KOREAN|LATVIAN|LITHUANIAN|MALAY|MALAYSIAN|NORWEGIAN|POLISH|PORTUGUESE|RUSSIAN|SLOVAK|SLOVENE|SPANISH|SOUTHERN_NDEBELE|SOUTHERN_SOTHO|SWATI|SWEDISH|TAMIL|TSWANA|TSONGA|VENDA|XHOSA|ZULU)$",
          ),
        ),
      keyword: s.string().check(s.minLength(1), s.maxLength(34)),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OptOutMessagesEntity = {
  /**
   * Combination of KeywordType and Locale in format: {KeywordType}.{Locale}
   *
   * Valid KeywordTypes: STOP, START, HELP Valid Locales: See LocaleEnum for full list
   *
   * Examples: STOP.ENGLISH, START.SPANISH, HELP.FRENCH
   */
  keywordType: string;
  /** Message type (typically country code or region identifier) */
  messageType: string;
  /** The message text content (max 320 characters) */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const optOutMessagesEntityProperties: s.Shape<OptOutMessagesEntity> = {
  keywordType: s.string(),
  messageType: s.string(),
  message: s.string(),
};

export const optOutMessagesEntityInternalSchema: Schema<OptOutMessagesEntity> =
  s.object<OptOutMessagesEntity>(optOutMessagesEntityProperties, { additionalProperties: s.json() });

export const optOutMessagesEntitySchema: Schema<OptOutMessagesEntity> = s.lazySchema(() =>
  s.object<OptOutMessagesEntity>(
    {
      ...optOutMessagesEntityProperties,
      keywordType: s
        .string()
        .check(
          s.pattern(
            "^(STOP|START|HELP)\\.(ALL|AFRIKAANS|ARABIC|BENGALI|CHINESE|CROATIAN|CZECH|DANISH|DUTCH|ENGLISH|ESTONIAN|FINNISH|FRENCH|GERMAN|GREEK|HEBREW|HINDI|HUNGARIAN|ITALIAN|JAPANESE|KOREAN|LATVIAN|LITHUANIAN|MALAY|MALAYSIAN|NORWEGIAN|POLISH|PORTUGUESE|RUSSIAN|SLOVAK|SLOVENE|SPANISH|SOUTHERN_NDEBELE|SOUTHERN_SOTHO|SWATI|SWEDISH|TAMIL|TSWANA|TSONGA|VENDA|XHOSA|ZULU)$",
          ),
        ),
      message: s.string().check(s.minLength(1), s.maxLength(320)),
    },
    { additionalProperties: s.json() },
  ),
);

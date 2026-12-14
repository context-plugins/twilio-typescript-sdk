import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { languagePropertiesSchema, type LanguageProperties } from "./language-properties.js";

export type LocaleResponse = {
  /** List of supported languages for opt-out configurations */
  languages: LanguageProperties[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const localeResponseSchema: Schema<LocaleResponse> = s.object<LocaleResponse>(
  {
    languages: s.array(s.lazy(() => languagePropertiesSchema)),
  },
  { additionalProperties: s.json() },
);

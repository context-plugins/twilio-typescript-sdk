import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keySchema, type Key } from "./key.js";

export type LanguageProperties = {
  /** The language key/identifier (typically uppercase) */
  key: Key;
  /** Human-readable display name for the language */
  friendlyName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const languagePropertiesSchema: Schema<LanguageProperties> = s.object<LanguageProperties>(
  {
    key: keySchema,
    friendlyName: s.string(),
    _keysMap: {
      friendlyName: "friendly_name",
    },
  },
  { additionalProperties: s.json() },
);

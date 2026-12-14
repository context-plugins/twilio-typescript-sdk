import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { keywordItemInternalSchema, keywordItemSchema, type KeywordItem } from "./keyword-item.js";

/** Configuration for a specific keyword type (STOP, START, HELP, etc.) */
export type KeywordTypeConfig = {
  /** List of keywords associated with this keyword type */
  keywords: KeywordItem[];
  /** The response message sent when any keyword of this type is received */
  message: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const keywordTypeConfigProperties: s.Shape<KeywordTypeConfig> = {
  keywords: s.array(s.lazy(() => keywordItemInternalSchema)),
  message: s.string(),
};

export const keywordTypeConfigInternalSchema: Schema<KeywordTypeConfig> = s.object<KeywordTypeConfig>(
  keywordTypeConfigProperties,
  { additionalProperties: s.json() },
);

export const keywordTypeConfigSchema: Schema<KeywordTypeConfig> = s.lazySchema(() =>
  s.object<KeywordTypeConfig>(
    {
      ...keywordTypeConfigProperties,
      keywords: s.array(s.lazy(() => keywordItemSchema)).check(s.minLength(1)),
      message: s.string().check(s.minLength(1), s.maxLength(1600)),
    },
    { additionalProperties: s.json() },
  ),
);

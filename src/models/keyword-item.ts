import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Individual keyword configuration */
export type KeywordItem = {
  /** The actual keyword text */
  keyword: string;
  /** Indicates whether this keyword is reserved by the system and cannot be modified */
  reserved: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const keywordItemProperties: s.Shape<KeywordItem> = {
  keyword: s.string(),
  reserved: s.boolean(),
};

export const keywordItemInternalSchema: Schema<KeywordItem> = s.object<KeywordItem>(keywordItemProperties, {
  additionalProperties: s.json(),
});

export const keywordItemSchema: Schema<KeywordItem> = s.lazySchema(() =>
  s.object<KeywordItem>(
    {
      ...keywordItemProperties,
      keyword: s.string().check(s.minLength(1), s.maxLength(34), s.pattern("^[A-Z0-9]+$")),
    },
    { additionalProperties: s.json() },
  ),
);

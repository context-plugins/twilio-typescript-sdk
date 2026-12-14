import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetaWithOptionalKey = {
  key?: string;
  pageSize?: number;
  previousToken?: string;
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaWithOptionalKeySchema: Schema<MetaWithOptionalKey> = s.object<MetaWithOptionalKey>(
  {
    key: s.optional(s.string()),
    pageSize: s.optional(s.int()),
    previousToken: s.optional(s.string()),
    nextToken: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);

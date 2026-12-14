import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PaginationMeta = {
  previousToken?: string;
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const paginationMetaSchema: Schema<PaginationMeta> = s.object<PaginationMeta>(
  {
    previousToken: s.optional(s.string()),
    nextToken: s.optional(s.string()),
    _keysMap: {
      previousToken: "previous_token",
      nextToken: "next_token",
    },
  },
  { additionalProperties: s.json() },
);

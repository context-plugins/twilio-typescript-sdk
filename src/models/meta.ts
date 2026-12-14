import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Meta = {
  firstPageUrl?: string;
  key?: string;
  nextPageUrl?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUrl?: string | null;
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const metaProperties: s.Shape<Meta> = {
  firstPageUrl: s.optional(s.string()),
  key: s.optional(s.string()),
  nextPageUrl: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUrl: s.optionalNullable(s.string()),
  url: s.optional(s.string()),
  _keysMap: {
    firstPageUrl: "first_page_url",
    nextPageUrl: "next_page_url",
    pageSize: "page_size",
    previousPageUrl: "previous_page_url",
  },
};

export const metaInternalSchema: Schema<Meta> = s.object<Meta>(metaProperties, {
  additionalProperties: s.json(),
});

export const metaSchema: Schema<Meta> = s.lazySchema(() =>
  s.object<Meta>(
    {
      ...metaProperties,
      firstPageUrl: s.optional(s.string().check(s.url())),
      nextPageUrl: s.optionalNullable(s.string().check(s.url())),
      previousPageUrl: s.optionalNullable(s.string().check(s.url())),
      url: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

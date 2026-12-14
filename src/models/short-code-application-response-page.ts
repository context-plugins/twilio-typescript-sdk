import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  shortCodeApplicationInternalSchema,
  shortCodeApplicationSchema,
  type ShortCodeApplication,
} from "./short-code-application.js";

export type ShortCodeApplicationResponsePage = {
  totalElements?: number;
  totalPages?: number;
  currentPage?: number;
  perPage?: number;
  hasNext?: boolean;
  hasPrev?: boolean;
  /** List of Short Code Applications. */
  results?: ShortCodeApplication[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const shortCodeApplicationResponsePageProperties: s.Shape<ShortCodeApplicationResponsePage> = {
  totalElements: s.optional(s.int()),
  totalPages: s.optional(s.int()),
  currentPage: s.optional(s.int()),
  perPage: s.optional(s.int()),
  hasNext: s.optional(s.boolean()),
  hasPrev: s.optional(s.boolean()),
  results: s.optional(s.array(s.lazy(() => shortCodeApplicationInternalSchema))),
  _keysMap: {
    totalElements: "total_elements",
    totalPages: "total_pages",
    currentPage: "current_page",
    perPage: "per_page",
    hasNext: "has_next",
    hasPrev: "has_prev",
  },
};

export const shortCodeApplicationResponsePageInternalSchema: Schema<ShortCodeApplicationResponsePage> =
  s.object<ShortCodeApplicationResponsePage>(shortCodeApplicationResponsePageProperties, {
    additionalProperties: s.json(),
  });

export const shortCodeApplicationResponsePageSchema: Schema<ShortCodeApplicationResponsePage> = s.lazySchema(
  () =>
    s.object<ShortCodeApplicationResponsePage>(
      {
        ...shortCodeApplicationResponsePageProperties,
        results: s.optional(s.array(s.lazy(() => shortCodeApplicationSchema))),
      },
      { additionalProperties: s.json() },
    ),
);

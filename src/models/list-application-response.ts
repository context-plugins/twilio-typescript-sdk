import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountApplicationInternalSchema,
  apiV2010AccountApplicationSchema,
  type ApiV2010AccountApplication,
} from "./api-v2010-account-application.js";

export type ListApplicationResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  applications?: ApiV2010AccountApplication[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listApplicationResponseProperties: s.Shape<ListApplicationResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  applications: s.optional(s.array(s.lazy(() => apiV2010AccountApplicationInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listApplicationResponseInternalSchema: Schema<ListApplicationResponse> =
  s.object<ListApplicationResponse>(listApplicationResponseProperties, { additionalProperties: s.json() });

export const listApplicationResponseSchema: Schema<ListApplicationResponse> = s.lazySchema(() =>
  s.object<ListApplicationResponse>(
    {
      ...listApplicationResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      applications: s.optional(s.array(s.lazy(() => apiV2010AccountApplicationSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

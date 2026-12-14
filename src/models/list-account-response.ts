import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountInternalSchema,
  apiV2010AccountSchema,
  type ApiV2010Account,
} from "./api-v2010-account.js";

export type ListAccountResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  accounts?: ApiV2010Account[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAccountResponseProperties: s.Shape<ListAccountResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  accounts: s.optional(s.array(s.lazy(() => apiV2010AccountInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listAccountResponseInternalSchema: Schema<ListAccountResponse> = s.object<ListAccountResponse>(
  listAccountResponseProperties,
  { additionalProperties: s.json() },
);

export const listAccountResponseSchema: Schema<ListAccountResponse> = s.lazySchema(() =>
  s.object<ListAccountResponse>(
    {
      ...listAccountResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      accounts: s.optional(s.array(s.lazy(() => apiV2010AccountSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

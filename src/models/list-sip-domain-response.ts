import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountSipSipDomainInternalSchema,
  apiV2010AccountSipSipDomainSchema,
  type ApiV2010AccountSipSipDomain,
} from "./api-v2010-account-sip-sip-domain.js";

export type ListSipDomainResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  domains?: ApiV2010AccountSipSipDomain[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSipDomainResponseProperties: s.Shape<ListSipDomainResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  domains: s.optional(s.array(s.lazy(() => apiV2010AccountSipSipDomainInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listSipDomainResponseInternalSchema: Schema<ListSipDomainResponse> =
  s.object<ListSipDomainResponse>(listSipDomainResponseProperties, { additionalProperties: s.json() });

export const listSipDomainResponseSchema: Schema<ListSipDomainResponse> = s.lazySchema(() =>
  s.object<ListSipDomainResponse>(
    {
      ...listSipDomainResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      domains: s.optional(s.array(s.lazy(() => apiV2010AccountSipSipDomainSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

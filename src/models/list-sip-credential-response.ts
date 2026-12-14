import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountSipSipCredentialListSipCredentialInternalSchema,
  apiV2010AccountSipSipCredentialListSipCredentialSchema,
  type ApiV2010AccountSipSipCredentialListSipCredential,
} from "./api-v2010-account-sip-sip-credential-list-sip-credential.js";

export type ListSipCredentialResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  credentials?: ApiV2010AccountSipSipCredentialListSipCredential[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSipCredentialResponseProperties: s.Shape<ListSipCredentialResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  credentials: s.optional(
    s.array(s.lazy(() => apiV2010AccountSipSipCredentialListSipCredentialInternalSchema)),
  ),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listSipCredentialResponseInternalSchema: Schema<ListSipCredentialResponse> =
  s.object<ListSipCredentialResponse>(listSipCredentialResponseProperties, {
    additionalProperties: s.json(),
  });

export const listSipCredentialResponseSchema: Schema<ListSipCredentialResponse> = s.lazySchema(() =>
  s.object<ListSipCredentialResponse>(
    {
      ...listSipCredentialResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      credentials: s.optional(s.array(s.lazy(() => apiV2010AccountSipSipCredentialListSipCredentialSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountSipSipDomainSipAuthSipAuthCallsSipAuthCallsCredentialListMappingInternalSchema,
  apiV2010AccountSipSipDomainSipAuthSipAuthCallsSipAuthCallsCredentialListMappingSchema,
  type ApiV2010AccountSipSipDomainSipAuthSipAuthCallsSipAuthCallsCredentialListMapping,
} from "./api-v2010-account-sip-sip-domain-sip-auth-sip-auth-calls-sip-auth-calls-credential-list-mapping.js";

export type ListSipAuthCallsCredentialListMappingResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  contents?: ApiV2010AccountSipSipDomainSipAuthSipAuthCallsSipAuthCallsCredentialListMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSipAuthCallsCredentialListMappingResponseProperties: s.Shape<ListSipAuthCallsCredentialListMappingResponse> =
  {
    end: s.optional(s.int()),
    firstPageUri: s.optional(s.string()),
    nextPageUri: s.optionalNullable(s.string()),
    page: s.optional(s.int()),
    pageSize: s.optional(s.int()),
    previousPageUri: s.optionalNullable(s.string()),
    start: s.optional(s.int()),
    uri: s.optional(s.string()),
    contents: s.optional(
      s.array(
        s.lazy(() =>
          apiV2010AccountSipSipDomainSipAuthSipAuthCallsSipAuthCallsCredentialListMappingInternalSchema,
        ),
      ),
    ),
    _keysMap: {
      firstPageUri: "first_page_uri",
      nextPageUri: "next_page_uri",
      pageSize: "page_size",
      previousPageUri: "previous_page_uri",
    },
  };

export const listSipAuthCallsCredentialListMappingResponseInternalSchema: Schema<ListSipAuthCallsCredentialListMappingResponse> =
  s.object<ListSipAuthCallsCredentialListMappingResponse>(
    listSipAuthCallsCredentialListMappingResponseProperties,
    { additionalProperties: s.json() },
  );

export const listSipAuthCallsCredentialListMappingResponseSchema: Schema<ListSipAuthCallsCredentialListMappingResponse> =
  s.lazySchema(() =>
    s.object<ListSipAuthCallsCredentialListMappingResponse>(
      {
        ...listSipAuthCallsCredentialListMappingResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
        contents: s.optional(
          s.array(
            s.lazy(() =>
              apiV2010AccountSipSipDomainSipAuthSipAuthCallsSipAuthCallsCredentialListMappingSchema,
            ),
          ),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

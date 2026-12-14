import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sipAuthRegistrationsCredentialListMappingInternalSchema,
  sipAuthRegistrationsCredentialListMappingSchema,
  type SipAuthRegistrationsCredentialListMapping,
} from "./sip-auth-registrations-credential-list-mapping.js";

export type ListSipAuthRegistrationsCredentialListMappingResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  contents?: SipAuthRegistrationsCredentialListMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSipAuthRegistrationsCredentialListMappingResponseProperties: s.Shape<ListSipAuthRegistrationsCredentialListMappingResponse> =
  {
    end: s.optional(s.int()),
    firstPageUri: s.optional(s.string()),
    nextPageUri: s.optionalNullable(s.string()),
    page: s.optional(s.int()),
    pageSize: s.optional(s.int()),
    previousPageUri: s.optionalNullable(s.string()),
    start: s.optional(s.int()),
    uri: s.optional(s.string()),
    contents: s.optional(s.array(s.lazy(() => sipAuthRegistrationsCredentialListMappingInternalSchema))),
    _keysMap: {
      firstPageUri: "first_page_uri",
      nextPageUri: "next_page_uri",
      pageSize: "page_size",
      previousPageUri: "previous_page_uri",
    },
  };

export const listSipAuthRegistrationsCredentialListMappingResponseInternalSchema: Schema<ListSipAuthRegistrationsCredentialListMappingResponse> =
  s.object<ListSipAuthRegistrationsCredentialListMappingResponse>(
    listSipAuthRegistrationsCredentialListMappingResponseProperties,
    { additionalProperties: s.json() },
  );

export const listSipAuthRegistrationsCredentialListMappingResponseSchema: Schema<ListSipAuthRegistrationsCredentialListMappingResponse> =
  s.lazySchema(() =>
    s.object<ListSipAuthRegistrationsCredentialListMappingResponse>(
      {
        ...listSipAuthRegistrationsCredentialListMappingResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
        contents: s.optional(s.array(s.lazy(() => sipAuthRegistrationsCredentialListMappingSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );

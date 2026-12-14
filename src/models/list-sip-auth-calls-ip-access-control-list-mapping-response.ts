import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sipAuthCallsIpAccessControlListMappingInternalSchema,
  sipAuthCallsIpAccessControlListMappingSchema,
  type SipAuthCallsIpAccessControlListMapping,
} from "./sip-auth-calls-ip-access-control-list-mapping.js";

export type ListSipAuthCallsIpAccessControlListMappingResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  contents?: SipAuthCallsIpAccessControlListMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSipAuthCallsIpAccessControlListMappingResponseProperties: s.Shape<ListSipAuthCallsIpAccessControlListMappingResponse> =
  {
    end: s.optional(s.int()),
    firstPageUri: s.optional(s.string()),
    nextPageUri: s.optionalNullable(s.string()),
    page: s.optional(s.int()),
    pageSize: s.optional(s.int()),
    previousPageUri: s.optionalNullable(s.string()),
    start: s.optional(s.int()),
    uri: s.optional(s.string()),
    contents: s.optional(s.array(s.lazy(() => sipAuthCallsIpAccessControlListMappingInternalSchema))),
    _keysMap: {
      firstPageUri: "first_page_uri",
      nextPageUri: "next_page_uri",
      pageSize: "page_size",
      previousPageUri: "previous_page_uri",
    },
  };

export const listSipAuthCallsIpAccessControlListMappingResponseInternalSchema: Schema<ListSipAuthCallsIpAccessControlListMappingResponse> =
  s.object<ListSipAuthCallsIpAccessControlListMappingResponse>(
    listSipAuthCallsIpAccessControlListMappingResponseProperties,
    { additionalProperties: s.json() },
  );

export const listSipAuthCallsIpAccessControlListMappingResponseSchema: Schema<ListSipAuthCallsIpAccessControlListMappingResponse> =
  s.lazySchema(() =>
    s.object<ListSipAuthCallsIpAccessControlListMappingResponse>(
      {
        ...listSipAuthCallsIpAccessControlListMappingResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
        contents: s.optional(s.array(s.lazy(() => sipAuthCallsIpAccessControlListMappingSchema))),
      },
      { additionalProperties: s.json() },
    ),
  );

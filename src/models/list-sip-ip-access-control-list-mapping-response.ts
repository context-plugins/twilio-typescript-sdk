import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountSipSipDomainSipIpAccessControlListMappingInternalSchema,
  apiV2010AccountSipSipDomainSipIpAccessControlListMappingSchema,
  type ApiV2010AccountSipSipDomainSipIpAccessControlListMapping,
} from "./api-v2010-account-sip-sip-domain-sip-ip-access-control-list-mapping.js";

export type ListSipIpAccessControlListMappingResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  ipAccessControlListMappings?: ApiV2010AccountSipSipDomainSipIpAccessControlListMapping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSipIpAccessControlListMappingResponseProperties: s.Shape<ListSipIpAccessControlListMappingResponse> =
  {
    end: s.optional(s.int()),
    firstPageUri: s.optional(s.string()),
    nextPageUri: s.optionalNullable(s.string()),
    page: s.optional(s.int()),
    pageSize: s.optional(s.int()),
    previousPageUri: s.optionalNullable(s.string()),
    start: s.optional(s.int()),
    uri: s.optional(s.string()),
    ipAccessControlListMappings: s.optional(
      s.array(s.lazy(() => apiV2010AccountSipSipDomainSipIpAccessControlListMappingInternalSchema)),
    ),
    _keysMap: {
      firstPageUri: "first_page_uri",
      nextPageUri: "next_page_uri",
      pageSize: "page_size",
      previousPageUri: "previous_page_uri",
      ipAccessControlListMappings: "ip_access_control_list_mappings",
    },
  };

export const listSipIpAccessControlListMappingResponseInternalSchema: Schema<ListSipIpAccessControlListMappingResponse> =
  s.object<ListSipIpAccessControlListMappingResponse>(listSipIpAccessControlListMappingResponseProperties, {
    additionalProperties: s.json(),
  });

export const listSipIpAccessControlListMappingResponseSchema: Schema<ListSipIpAccessControlListMappingResponse> =
  s.lazySchema(() =>
    s.object<ListSipIpAccessControlListMappingResponse>(
      {
        ...listSipIpAccessControlListMappingResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
        ipAccessControlListMappings: s.optional(
          s.array(s.lazy(() => apiV2010AccountSipSipDomainSipIpAccessControlListMappingSchema)),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

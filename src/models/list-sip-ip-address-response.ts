import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountSipSipIpAccessControlListSipIpAddressInternalSchema,
  apiV2010AccountSipSipIpAccessControlListSipIpAddressSchema,
  type ApiV2010AccountSipSipIpAccessControlListSipIpAddress,
} from "./api-v2010-account-sip-sip-ip-access-control-list-sip-ip-address.js";

export type ListSipIpAddressResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  ipAddresses?: ApiV2010AccountSipSipIpAccessControlListSipIpAddress[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSipIpAddressResponseProperties: s.Shape<ListSipIpAddressResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  ipAddresses: s.optional(
    s.array(s.lazy(() => apiV2010AccountSipSipIpAccessControlListSipIpAddressInternalSchema)),
  ),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
    ipAddresses: "ip_addresses",
  },
};

export const listSipIpAddressResponseInternalSchema: Schema<ListSipIpAddressResponse> =
  s.object<ListSipIpAddressResponse>(listSipIpAddressResponseProperties, { additionalProperties: s.json() });

export const listSipIpAddressResponseSchema: Schema<ListSipIpAddressResponse> = s.lazySchema(() =>
  s.object<ListSipIpAddressResponse>(
    {
      ...listSipIpAddressResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      ipAddresses: s.optional(
        s.array(s.lazy(() => apiV2010AccountSipSipIpAccessControlListSipIpAddressSchema)),
      ),
    },
    { additionalProperties: s.json() },
  ),
);

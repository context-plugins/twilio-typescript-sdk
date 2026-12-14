import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountSipSipIpAccessControlListInternalSchema,
  apiV2010AccountSipSipIpAccessControlListSchema,
  type ApiV2010AccountSipSipIpAccessControlList,
} from "./api-v2010-account-sip-sip-ip-access-control-list.js";

export type ListSipIpAccessControlListResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  ipAccessControlLists?: ApiV2010AccountSipSipIpAccessControlList[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSipIpAccessControlListResponseProperties: s.Shape<ListSipIpAccessControlListResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  ipAccessControlLists: s.optional(
    s.array(s.lazy(() => apiV2010AccountSipSipIpAccessControlListInternalSchema)),
  ),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
    ipAccessControlLists: "ip_access_control_lists",
  },
};

export const listSipIpAccessControlListResponseInternalSchema: Schema<ListSipIpAccessControlListResponse> =
  s.object<ListSipIpAccessControlListResponse>(listSipIpAccessControlListResponseProperties, {
    additionalProperties: s.json(),
  });

export const listSipIpAccessControlListResponseSchema: Schema<ListSipIpAccessControlListResponse> =
  s.lazySchema(() =>
    s.object<ListSipIpAccessControlListResponse>(
      {
        ...listSipIpAccessControlListResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
        ipAccessControlLists: s.optional(
          s.array(s.lazy(() => apiV2010AccountSipSipIpAccessControlListSchema)),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

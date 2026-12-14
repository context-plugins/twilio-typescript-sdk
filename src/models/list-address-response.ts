import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountAddressInternalSchema,
  apiV2010AccountAddressSchema,
  type ApiV2010AccountAddress,
} from "./api-v2010-account-address.js";

export type ListAddressResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  addresses?: ApiV2010AccountAddress[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listAddressResponseProperties: s.Shape<ListAddressResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  addresses: s.optional(s.array(s.lazy(() => apiV2010AccountAddressInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listAddressResponseInternalSchema: Schema<ListAddressResponse> = s.object<ListAddressResponse>(
  listAddressResponseProperties,
  { additionalProperties: s.json() },
);

export const listAddressResponseSchema: Schema<ListAddressResponse> = s.lazySchema(() =>
  s.object<ListAddressResponse>(
    {
      ...listAddressResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      addresses: s.optional(s.array(s.lazy(() => apiV2010AccountAddressSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

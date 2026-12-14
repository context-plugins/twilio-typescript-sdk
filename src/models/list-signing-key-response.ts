import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountSigningKeyInternalSchema,
  apiV2010AccountSigningKeySchema,
  type ApiV2010AccountSigningKey,
} from "./api-v2010-account-signing-key.js";

export type ListSigningKeyResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  signingKeys?: ApiV2010AccountSigningKey[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listSigningKeyResponseProperties: s.Shape<ListSigningKeyResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  signingKeys: s.optional(s.array(s.lazy(() => apiV2010AccountSigningKeyInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
    signingKeys: "signing_keys",
  },
};

export const listSigningKeyResponseInternalSchema: Schema<ListSigningKeyResponse> =
  s.object<ListSigningKeyResponse>(listSigningKeyResponseProperties, { additionalProperties: s.json() });

export const listSigningKeyResponseSchema: Schema<ListSigningKeyResponse> = s.lazySchema(() =>
  s.object<ListSigningKeyResponse>(
    {
      ...listSigningKeyResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      signingKeys: s.optional(s.array(s.lazy(() => apiV2010AccountSigningKeySchema))),
    },
    { additionalProperties: s.json() },
  ),
);

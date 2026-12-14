import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountMessageInternalSchema,
  apiV2010AccountMessageSchema,
  type ApiV2010AccountMessage,
} from "./api-v2010-account-message.js";

export type ListMessageResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  messages?: ApiV2010AccountMessage[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listMessageResponseProperties: s.Shape<ListMessageResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  messages: s.optional(s.array(s.lazy(() => apiV2010AccountMessageInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listMessageResponseInternalSchema: Schema<ListMessageResponse> = s.object<ListMessageResponse>(
  listMessageResponseProperties,
  { additionalProperties: s.json() },
);

export const listMessageResponseSchema: Schema<ListMessageResponse> = s.lazySchema(() =>
  s.object<ListMessageResponse>(
    {
      ...listMessageResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      messages: s.optional(s.array(s.lazy(() => apiV2010AccountMessageSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

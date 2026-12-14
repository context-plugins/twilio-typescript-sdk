import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountOutgoingCallerIdInternalSchema,
  apiV2010AccountOutgoingCallerIdSchema,
  type ApiV2010AccountOutgoingCallerId,
} from "./api-v2010-account-outgoing-caller-id.js";

export type ListOutgoingCallerIdResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  outgoingCallerIds?: ApiV2010AccountOutgoingCallerId[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listOutgoingCallerIdResponseProperties: s.Shape<ListOutgoingCallerIdResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  outgoingCallerIds: s.optional(s.array(s.lazy(() => apiV2010AccountOutgoingCallerIdInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
    outgoingCallerIds: "outgoing_caller_ids",
  },
};

export const listOutgoingCallerIdResponseInternalSchema: Schema<ListOutgoingCallerIdResponse> =
  s.object<ListOutgoingCallerIdResponse>(listOutgoingCallerIdResponseProperties, {
    additionalProperties: s.json(),
  });

export const listOutgoingCallerIdResponseSchema: Schema<ListOutgoingCallerIdResponse> = s.lazySchema(() =>
  s.object<ListOutgoingCallerIdResponse>(
    {
      ...listOutgoingCallerIdResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      outgoingCallerIds: s.optional(s.array(s.lazy(() => apiV2010AccountOutgoingCallerIdSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

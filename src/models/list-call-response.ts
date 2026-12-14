import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountCallInternalSchema,
  apiV2010AccountCallSchema,
  type ApiV2010AccountCall,
} from "./api-v2010-account-call.js";

export type ListCallResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  calls?: ApiV2010AccountCall[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listCallResponseProperties: s.Shape<ListCallResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  calls: s.optional(s.array(s.lazy(() => apiV2010AccountCallInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listCallResponseInternalSchema: Schema<ListCallResponse> = s.object<ListCallResponse>(
  listCallResponseProperties,
  { additionalProperties: s.json() },
);

export const listCallResponseSchema: Schema<ListCallResponse> = s.lazySchema(() =>
  s.object<ListCallResponse>(
    {
      ...listCallResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      calls: s.optional(s.array(s.lazy(() => apiV2010AccountCallSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

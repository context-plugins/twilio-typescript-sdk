import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountMessageMediaInternalSchema,
  apiV2010AccountMessageMediaSchema,
  type ApiV2010AccountMessageMedia,
} from "./api-v2010-account-message-media.js";

export type ListMediaResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  mediaList?: ApiV2010AccountMessageMedia[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listMediaResponseProperties: s.Shape<ListMediaResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  mediaList: s.optional(s.array(s.lazy(() => apiV2010AccountMessageMediaInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
    mediaList: "media_list",
  },
};

export const listMediaResponseInternalSchema: Schema<ListMediaResponse> = s.object<ListMediaResponse>(
  listMediaResponseProperties,
  { additionalProperties: s.json() },
);

export const listMediaResponseSchema: Schema<ListMediaResponse> = s.lazySchema(() =>
  s.object<ListMediaResponse>(
    {
      ...listMediaResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      mediaList: s.optional(s.array(s.lazy(() => apiV2010AccountMessageMediaSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

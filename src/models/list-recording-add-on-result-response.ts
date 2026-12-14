import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountRecordingRecordingAddOnResultInternalSchema,
  apiV2010AccountRecordingRecordingAddOnResultSchema,
  type ApiV2010AccountRecordingRecordingAddOnResult,
} from "./api-v2010-account-recording-recording-add-on-result.js";

export type ListRecordingAddOnResultResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  addOnResults?: ApiV2010AccountRecordingRecordingAddOnResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRecordingAddOnResultResponseProperties: s.Shape<ListRecordingAddOnResultResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  addOnResults: s.optional(s.array(s.lazy(() => apiV2010AccountRecordingRecordingAddOnResultInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
    addOnResults: "add_on_results",
  },
};

export const listRecordingAddOnResultResponseInternalSchema: Schema<ListRecordingAddOnResultResponse> =
  s.object<ListRecordingAddOnResultResponse>(listRecordingAddOnResultResponseProperties, {
    additionalProperties: s.json(),
  });

export const listRecordingAddOnResultResponseSchema: Schema<ListRecordingAddOnResultResponse> = s.lazySchema(
  () =>
    s.object<ListRecordingAddOnResultResponse>(
      {
        ...listRecordingAddOnResultResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
        addOnResults: s.optional(s.array(s.lazy(() => apiV2010AccountRecordingRecordingAddOnResultSchema))),
      },
      { additionalProperties: s.json() },
    ),
);

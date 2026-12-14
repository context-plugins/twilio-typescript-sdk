import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountRecordingInternalSchema,
  apiV2010AccountRecordingSchema,
  type ApiV2010AccountRecording,
} from "./api-v2010-account-recording.js";

export type ListRecordingResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  recordings?: ApiV2010AccountRecording[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRecordingResponseProperties: s.Shape<ListRecordingResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  recordings: s.optional(s.array(s.lazy(() => apiV2010AccountRecordingInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listRecordingResponseInternalSchema: Schema<ListRecordingResponse> =
  s.object<ListRecordingResponse>(listRecordingResponseProperties, { additionalProperties: s.json() });

export const listRecordingResponseSchema: Schema<ListRecordingResponse> = s.lazySchema(() =>
  s.object<ListRecordingResponse>(
    {
      ...listRecordingResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      recordings: s.optional(s.array(s.lazy(() => apiV2010AccountRecordingSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountCallCallRecordingInternalSchema,
  apiV2010AccountCallCallRecordingSchema,
  type ApiV2010AccountCallCallRecording,
} from "./api-v2010-account-call-call-recording.js";

export type ListCallRecordingResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  recordings?: ApiV2010AccountCallCallRecording[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listCallRecordingResponseProperties: s.Shape<ListCallRecordingResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  recordings: s.optional(s.array(s.lazy(() => apiV2010AccountCallCallRecordingInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listCallRecordingResponseInternalSchema: Schema<ListCallRecordingResponse> =
  s.object<ListCallRecordingResponse>(listCallRecordingResponseProperties, {
    additionalProperties: s.json(),
  });

export const listCallRecordingResponseSchema: Schema<ListCallRecordingResponse> = s.lazySchema(() =>
  s.object<ListCallRecordingResponse>(
    {
      ...listCallRecordingResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      recordings: s.optional(s.array(s.lazy(() => apiV2010AccountCallCallRecordingSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

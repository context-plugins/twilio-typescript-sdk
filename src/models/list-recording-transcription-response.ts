import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountRecordingRecordingTranscriptionInternalSchema,
  apiV2010AccountRecordingRecordingTranscriptionSchema,
  type ApiV2010AccountRecordingRecordingTranscription,
} from "./api-v2010-account-recording-recording-transcription.js";

export type ListRecordingTranscriptionResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  transcriptions?: ApiV2010AccountRecordingRecordingTranscription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRecordingTranscriptionResponseProperties: s.Shape<ListRecordingTranscriptionResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  transcriptions: s.optional(
    s.array(s.lazy(() => apiV2010AccountRecordingRecordingTranscriptionInternalSchema)),
  ),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listRecordingTranscriptionResponseInternalSchema: Schema<ListRecordingTranscriptionResponse> =
  s.object<ListRecordingTranscriptionResponse>(listRecordingTranscriptionResponseProperties, {
    additionalProperties: s.json(),
  });

export const listRecordingTranscriptionResponseSchema: Schema<ListRecordingTranscriptionResponse> =
  s.lazySchema(() =>
    s.object<ListRecordingTranscriptionResponse>(
      {
        ...listRecordingTranscriptionResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
        transcriptions: s.optional(
          s.array(s.lazy(() => apiV2010AccountRecordingRecordingTranscriptionSchema)),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

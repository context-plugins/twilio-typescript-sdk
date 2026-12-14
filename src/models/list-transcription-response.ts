import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountTranscriptionInternalSchema,
  apiV2010AccountTranscriptionSchema,
  type ApiV2010AccountTranscription,
} from "./api-v2010-account-transcription.js";

export type ListTranscriptionResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  transcriptions?: ApiV2010AccountTranscription[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTranscriptionResponseProperties: s.Shape<ListTranscriptionResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  transcriptions: s.optional(s.array(s.lazy(() => apiV2010AccountTranscriptionInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listTranscriptionResponseInternalSchema: Schema<ListTranscriptionResponse> =
  s.object<ListTranscriptionResponse>(listTranscriptionResponseProperties, {
    additionalProperties: s.json(),
  });

export const listTranscriptionResponseSchema: Schema<ListTranscriptionResponse> = s.lazySchema(() =>
  s.object<ListTranscriptionResponse>(
    {
      ...listTranscriptionResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      transcriptions: s.optional(s.array(s.lazy(() => apiV2010AccountTranscriptionSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

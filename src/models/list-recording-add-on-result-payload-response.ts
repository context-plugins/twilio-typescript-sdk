import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountRecordingRecordingAddOnResultRecordingAddOnResultPayloadInternalSchema,
  apiV2010AccountRecordingRecordingAddOnResultRecordingAddOnResultPayloadSchema,
  type ApiV2010AccountRecordingRecordingAddOnResultRecordingAddOnResultPayload,
} from "./api-v2010-account-recording-recording-add-on-result-recording-add-on-result-payload.js";

export type ListRecordingAddOnResultPayloadResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  payloads?: ApiV2010AccountRecordingRecordingAddOnResultRecordingAddOnResultPayload[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRecordingAddOnResultPayloadResponseProperties: s.Shape<ListRecordingAddOnResultPayloadResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  payloads: s.optional(
    s.array(
      s.lazy(() => apiV2010AccountRecordingRecordingAddOnResultRecordingAddOnResultPayloadInternalSchema),
    ),
  ),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listRecordingAddOnResultPayloadResponseInternalSchema: Schema<ListRecordingAddOnResultPayloadResponse> =
  s.object<ListRecordingAddOnResultPayloadResponse>(listRecordingAddOnResultPayloadResponseProperties, {
    additionalProperties: s.json(),
  });

export const listRecordingAddOnResultPayloadResponseSchema: Schema<ListRecordingAddOnResultPayloadResponse> =
  s.lazySchema(() =>
    s.object<ListRecordingAddOnResultPayloadResponse>(
      {
        ...listRecordingAddOnResultPayloadResponseProperties,
        firstPageUri: s.optional(s.string().check(s.url())),
        nextPageUri: s.optionalNullable(s.string().check(s.url())),
        previousPageUri: s.optionalNullable(s.string().check(s.url())),
        uri: s.optional(s.string().check(s.url())),
        payloads: s.optional(
          s.array(
            s.lazy(() => apiV2010AccountRecordingRecordingAddOnResultRecordingAddOnResultPayloadSchema),
          ),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

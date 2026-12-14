import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountConferenceInternalSchema,
  apiV2010AccountConferenceSchema,
  type ApiV2010AccountConference,
} from "./api-v2010-account-conference.js";

export type ListConferenceResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  conferences?: ApiV2010AccountConference[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listConferenceResponseProperties: s.Shape<ListConferenceResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  conferences: s.optional(s.array(s.lazy(() => apiV2010AccountConferenceInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listConferenceResponseInternalSchema: Schema<ListConferenceResponse> =
  s.object<ListConferenceResponse>(listConferenceResponseProperties, { additionalProperties: s.json() });

export const listConferenceResponseSchema: Schema<ListConferenceResponse> = s.lazySchema(() =>
  s.object<ListConferenceResponse>(
    {
      ...listConferenceResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      conferences: s.optional(s.array(s.lazy(() => apiV2010AccountConferenceSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

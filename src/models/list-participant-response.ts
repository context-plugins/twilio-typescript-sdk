import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  apiV2010AccountConferenceParticipantInternalSchema,
  apiV2010AccountConferenceParticipantSchema,
  type ApiV2010AccountConferenceParticipant,
} from "./api-v2010-account-conference-participant.js";

export type ListParticipantResponse = {
  end?: number;
  firstPageUri?: string;
  nextPageUri?: string | null;
  page?: number;
  pageSize?: number;
  previousPageUri?: string | null;
  start?: number;
  uri?: string;
  participants?: ApiV2010AccountConferenceParticipant[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listParticipantResponseProperties: s.Shape<ListParticipantResponse> = {
  end: s.optional(s.int()),
  firstPageUri: s.optional(s.string()),
  nextPageUri: s.optionalNullable(s.string()),
  page: s.optional(s.int()),
  pageSize: s.optional(s.int()),
  previousPageUri: s.optionalNullable(s.string()),
  start: s.optional(s.int()),
  uri: s.optional(s.string()),
  participants: s.optional(s.array(s.lazy(() => apiV2010AccountConferenceParticipantInternalSchema))),
  _keysMap: {
    firstPageUri: "first_page_uri",
    nextPageUri: "next_page_uri",
    pageSize: "page_size",
    previousPageUri: "previous_page_uri",
  },
};

export const listParticipantResponseInternalSchema: Schema<ListParticipantResponse> =
  s.object<ListParticipantResponse>(listParticipantResponseProperties, { additionalProperties: s.json() });

export const listParticipantResponseSchema: Schema<ListParticipantResponse> = s.lazySchema(() =>
  s.object<ListParticipantResponse>(
    {
      ...listParticipantResponseProperties,
      firstPageUri: s.optional(s.string().check(s.url())),
      nextPageUri: s.optionalNullable(s.string().check(s.url())),
      previousPageUri: s.optionalNullable(s.string().check(s.url())),
      uri: s.optional(s.string().check(s.url())),
      participants: s.optional(s.array(s.lazy(() => apiV2010AccountConferenceParticipantSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

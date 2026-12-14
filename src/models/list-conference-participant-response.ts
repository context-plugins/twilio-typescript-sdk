import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  insightsV1ConferenceConferenceParticipantInternalSchema,
  insightsV1ConferenceConferenceParticipantSchema,
  type InsightsV1ConferenceConferenceParticipant,
} from "./insights-v1-conference-conference-participant.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListConferenceParticipantResponse = {
  participants?: InsightsV1ConferenceConferenceParticipant[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listConferenceParticipantResponseProperties: s.Shape<ListConferenceParticipantResponse> = {
  participants: s.optional(s.array(s.lazy(() => insightsV1ConferenceConferenceParticipantInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listConferenceParticipantResponseInternalSchema: Schema<ListConferenceParticipantResponse> =
  s.object<ListConferenceParticipantResponse>(listConferenceParticipantResponseProperties, {
    additionalProperties: s.json(),
  });

export const listConferenceParticipantResponseSchema: Schema<ListConferenceParticipantResponse> =
  s.lazySchema(() =>
    s.object<ListConferenceParticipantResponse>(
      {
        ...listConferenceParticipantResponseProperties,
        participants: s.optional(s.array(s.lazy(() => insightsV1ConferenceConferenceParticipantSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

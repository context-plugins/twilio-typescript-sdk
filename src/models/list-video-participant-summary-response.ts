import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  insightsV1VideoRoomSummaryVideoParticipantSummaryInternalSchema,
  insightsV1VideoRoomSummaryVideoParticipantSummarySchema,
  type InsightsV1VideoRoomSummaryVideoParticipantSummary,
} from "./insights-v1-video-room-summary-video-participant-summary.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListVideoParticipantSummaryResponse = {
  participants?: InsightsV1VideoRoomSummaryVideoParticipantSummary[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listVideoParticipantSummaryResponseProperties: s.Shape<ListVideoParticipantSummaryResponse> = {
  participants: s.optional(
    s.array(s.lazy(() => insightsV1VideoRoomSummaryVideoParticipantSummaryInternalSchema)),
  ),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listVideoParticipantSummaryResponseInternalSchema: Schema<ListVideoParticipantSummaryResponse> =
  s.object<ListVideoParticipantSummaryResponse>(listVideoParticipantSummaryResponseProperties, {
    additionalProperties: s.json(),
  });

export const listVideoParticipantSummaryResponseSchema: Schema<ListVideoParticipantSummaryResponse> =
  s.lazySchema(() =>
    s.object<ListVideoParticipantSummaryResponse>(
      {
        ...listVideoParticipantSummaryResponseProperties,
        participants: s.optional(
          s.array(s.lazy(() => insightsV1VideoRoomSummaryVideoParticipantSummarySchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

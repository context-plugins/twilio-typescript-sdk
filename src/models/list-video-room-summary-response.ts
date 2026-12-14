import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  insightsV1VideoRoomSummaryInternalSchema,
  insightsV1VideoRoomSummarySchema,
  type InsightsV1VideoRoomSummary,
} from "./insights-v1-video-room-summary.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListVideoRoomSummaryResponse = {
  rooms?: InsightsV1VideoRoomSummary[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listVideoRoomSummaryResponseProperties: s.Shape<ListVideoRoomSummaryResponse> = {
  rooms: s.optional(s.array(s.lazy(() => insightsV1VideoRoomSummaryInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listVideoRoomSummaryResponseInternalSchema: Schema<ListVideoRoomSummaryResponse> =
  s.object<ListVideoRoomSummaryResponse>(listVideoRoomSummaryResponseProperties, {
    additionalProperties: s.json(),
  });

export const listVideoRoomSummaryResponseSchema: Schema<ListVideoRoomSummaryResponse> = s.lazySchema(() =>
  s.object<ListVideoRoomSummaryResponse>(
    {
      ...listVideoRoomSummaryResponseProperties,
      rooms: s.optional(s.array(s.lazy(() => insightsV1VideoRoomSummarySchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  videoV1RoomRoomTranscriptionsInternalSchema,
  videoV1RoomRoomTranscriptionsSchema,
  type VideoV1RoomRoomTranscriptions,
} from "./video-v1-room-room-transcriptions.js";

export type ListRoomTranscriptionsResponse = {
  transcriptions?: VideoV1RoomRoomTranscriptions[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRoomTranscriptionsResponseProperties: s.Shape<ListRoomTranscriptionsResponse> = {
  transcriptions: s.optional(s.array(s.lazy(() => videoV1RoomRoomTranscriptionsInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listRoomTranscriptionsResponseInternalSchema: Schema<ListRoomTranscriptionsResponse> =
  s.object<ListRoomTranscriptionsResponse>(listRoomTranscriptionsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listRoomTranscriptionsResponseSchema: Schema<ListRoomTranscriptionsResponse> = s.lazySchema(() =>
  s.object<ListRoomTranscriptionsResponse>(
    {
      ...listRoomTranscriptionsResponseProperties,
      transcriptions: s.optional(s.array(s.lazy(() => videoV1RoomRoomTranscriptionsSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

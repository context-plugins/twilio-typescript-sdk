import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  videoV1RoomRoomRecordingInternalSchema,
  videoV1RoomRoomRecordingSchema,
  type VideoV1RoomRoomRecording,
} from "./video-v1-room-room-recording.js";

export type ListRoomRecordingResponse = {
  recordings?: VideoV1RoomRoomRecording[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRoomRecordingResponseProperties: s.Shape<ListRoomRecordingResponse> = {
  recordings: s.optional(s.array(s.lazy(() => videoV1RoomRoomRecordingInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listRoomRecordingResponseInternalSchema: Schema<ListRoomRecordingResponse> =
  s.object<ListRoomRecordingResponse>(listRoomRecordingResponseProperties, {
    additionalProperties: s.json(),
  });

export const listRoomRecordingResponseSchema: Schema<ListRoomRecordingResponse> = s.lazySchema(() =>
  s.object<ListRoomRecordingResponse>(
    {
      ...listRoomRecordingResponseProperties,
      recordings: s.optional(s.array(s.lazy(() => videoV1RoomRoomRecordingSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

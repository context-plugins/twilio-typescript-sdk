import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  videoV1RoomRoomParticipantInternalSchema,
  videoV1RoomRoomParticipantSchema,
  type VideoV1RoomRoomParticipant,
} from "./video-v1-room-room-participant.js";

export type ListRoomParticipantResponse = {
  participants?: VideoV1RoomRoomParticipant[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRoomParticipantResponseProperties: s.Shape<ListRoomParticipantResponse> = {
  participants: s.optional(s.array(s.lazy(() => videoV1RoomRoomParticipantInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listRoomParticipantResponseInternalSchema: Schema<ListRoomParticipantResponse> =
  s.object<ListRoomParticipantResponse>(listRoomParticipantResponseProperties, {
    additionalProperties: s.json(),
  });

export const listRoomParticipantResponseSchema: Schema<ListRoomParticipantResponse> = s.lazySchema(() =>
  s.object<ListRoomParticipantResponse>(
    {
      ...listRoomParticipantResponseProperties,
      participants: s.optional(s.array(s.lazy(() => videoV1RoomRoomParticipantSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  videoV1RoomRoomParticipantRoomParticipantSubscribedTrackInternalSchema,
  videoV1RoomRoomParticipantRoomParticipantSubscribedTrackSchema,
  type VideoV1RoomRoomParticipantRoomParticipantSubscribedTrack,
} from "./video-v1-room-room-participant-room-participant-subscribed-track.js";

export type ListRoomParticipantSubscribedTrackResponse = {
  subscribedTracks?: VideoV1RoomRoomParticipantRoomParticipantSubscribedTrack[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRoomParticipantSubscribedTrackResponseProperties: s.Shape<ListRoomParticipantSubscribedTrackResponse> =
  {
    subscribedTracks: s.optional(
      s.array(s.lazy(() => videoV1RoomRoomParticipantRoomParticipantSubscribedTrackInternalSchema)),
    ),
    meta: s.optional(s.lazy(() => metaInternalSchema)),
    _keysMap: {
      subscribedTracks: "subscribed_tracks",
    },
  };

export const listRoomParticipantSubscribedTrackResponseInternalSchema: Schema<ListRoomParticipantSubscribedTrackResponse> =
  s.object<ListRoomParticipantSubscribedTrackResponse>(listRoomParticipantSubscribedTrackResponseProperties, {
    additionalProperties: s.json(),
  });

export const listRoomParticipantSubscribedTrackResponseSchema: Schema<ListRoomParticipantSubscribedTrackResponse> =
  s.lazySchema(() =>
    s.object<ListRoomParticipantSubscribedTrackResponse>(
      {
        ...listRoomParticipantSubscribedTrackResponseProperties,
        subscribedTracks: s.optional(
          s.array(s.lazy(() => videoV1RoomRoomParticipantRoomParticipantSubscribedTrackSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

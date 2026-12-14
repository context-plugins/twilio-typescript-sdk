import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  videoV1RoomRoomParticipantRoomParticipantPublishedTrackInternalSchema,
  videoV1RoomRoomParticipantRoomParticipantPublishedTrackSchema,
  type VideoV1RoomRoomParticipantRoomParticipantPublishedTrack,
} from "./video-v1-room-room-participant-room-participant-published-track.js";

export type ListRoomParticipantPublishedTrackResponse = {
  publishedTracks?: VideoV1RoomRoomParticipantRoomParticipantPublishedTrack[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRoomParticipantPublishedTrackResponseProperties: s.Shape<ListRoomParticipantPublishedTrackResponse> =
  {
    publishedTracks: s.optional(
      s.array(s.lazy(() => videoV1RoomRoomParticipantRoomParticipantPublishedTrackInternalSchema)),
    ),
    meta: s.optional(s.lazy(() => metaInternalSchema)),
    _keysMap: {
      publishedTracks: "published_tracks",
    },
  };

export const listRoomParticipantPublishedTrackResponseInternalSchema: Schema<ListRoomParticipantPublishedTrackResponse> =
  s.object<ListRoomParticipantPublishedTrackResponse>(listRoomParticipantPublishedTrackResponseProperties, {
    additionalProperties: s.json(),
  });

export const listRoomParticipantPublishedTrackResponseSchema: Schema<ListRoomParticipantPublishedTrackResponse> =
  s.lazySchema(() =>
    s.object<ListRoomParticipantPublishedTrackResponse>(
      {
        ...listRoomParticipantPublishedTrackResponseProperties,
        publishedTracks: s.optional(
          s.array(s.lazy(() => videoV1RoomRoomParticipantRoomParticipantPublishedTrackSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

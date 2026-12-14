import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  roomParticipantPublishedTrackEnumKindSchema,
  type RoomParticipantPublishedTrackEnumKind,
} from "./room-participant-published-track-enum-kind.js";

export type VideoV1RoomRoomParticipantRoomParticipantPublishedTrack = {
  /** The unique string that we created to identify the RoomParticipantPublishedTrack resource. */
  sid?: string | null;
  /** The SID of the Participant resource with the published track. */
  participantSid?: string | null;
  /** The SID of the Room resource where the track is published. */
  roomSid?: string | null;
  /**
   * The track name. Must be no more than 128 characters, and be unique among the participant's
   * published tracks.
   */
  name?: string | null;
  /**
   * The date and time in GMT when the resource was created specified in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateCreated?: Date | null;
  /**
   * The date and time in GMT when the resource was last updated specified in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateUpdated?: Date | null;
  /** Whether the track is enabled. */
  enabled?: boolean | null;
  /** The track type. Can be: `audio`, `video` or `data`. */
  kind?: RoomParticipantPublishedTrackEnumKind;
  /** The absolute URL of the resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const videoV1RoomRoomParticipantRoomParticipantPublishedTrackProperties: s.Shape<VideoV1RoomRoomParticipantRoomParticipantPublishedTrack> =
  {
    sid: s.optionalNullable(s.string()),
    participantSid: s.optionalNullable(s.string()),
    roomSid: s.optionalNullable(s.string()),
    name: s.optionalNullable(s.string()),
    dateCreated: s.optionalNullable(s.dateTime()),
    dateUpdated: s.optionalNullable(s.dateTime()),
    enabled: s.optionalNullable(s.boolean()),
    kind: s.optional(s.lazy(() => roomParticipantPublishedTrackEnumKindSchema)),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      participantSid: "participant_sid",
      roomSid: "room_sid",
      dateCreated: "date_created",
      dateUpdated: "date_updated",
    },
  };

export const videoV1RoomRoomParticipantRoomParticipantPublishedTrackInternalSchema: Schema<VideoV1RoomRoomParticipantRoomParticipantPublishedTrack> =
  s.object<VideoV1RoomRoomParticipantRoomParticipantPublishedTrack>(
    videoV1RoomRoomParticipantRoomParticipantPublishedTrackProperties,
    { additionalProperties: s.json() },
  );

export const videoV1RoomRoomParticipantRoomParticipantPublishedTrackSchema: Schema<VideoV1RoomRoomParticipantRoomParticipantPublishedTrack> =
  s.lazySchema(() =>
    s.object<VideoV1RoomRoomParticipantRoomParticipantPublishedTrack>(
      {
        ...videoV1RoomRoomParticipantRoomParticipantPublishedTrackProperties,
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^MT[0-9a-fA-F]{32}$")),
        ),
        participantSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^PA[0-9a-fA-F]{32}$")),
        ),
        roomSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RM[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

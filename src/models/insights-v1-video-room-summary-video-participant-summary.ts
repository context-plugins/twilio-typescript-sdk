import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  videoParticipantSummaryEnumCodecSchema,
  type VideoParticipantSummaryEnumCodec,
} from "./video-participant-summary-enum-codec.js";
import {
  videoParticipantSummaryEnumEdgeLocationSchema,
  type VideoParticipantSummaryEnumEdgeLocation,
} from "./video-participant-summary-enum-edge-location.js";
import {
  videoParticipantSummaryEnumRoomStatusSchema,
  type VideoParticipantSummaryEnumRoomStatus,
} from "./video-participant-summary-enum-room-status.js";
import {
  videoParticipantSummaryEnumTwilioRealmSchema,
  type VideoParticipantSummaryEnumTwilioRealm,
} from "./video-participant-summary-enum-twilio-realm.js";

export type InsightsV1VideoRoomSummaryVideoParticipantSummary = {
  /** Unique identifier for the participant. */
  participantSid?: string | null;
  /** The application-defined string that uniquely identifies the participant within a Room. */
  participantIdentity?: string | null;
  /** When the participant joined the room. */
  joinTime?: Date | null;
  /** When the participant left the room. */
  leaveTime?: Date | null;
  /** Amount of time in seconds the participant was in the room. */
  durationSec?: number | null;
  /** Account SID associated with the room. */
  accountSid?: string | null;
  /** Unique identifier for the room. */
  roomSid?: string | null;
  status?: VideoParticipantSummaryEnumRoomStatus;
  /** Codecs detected from the participant. Can be `VP8`, `H264`, or `VP9`. */
  codecs?: VideoParticipantSummaryEnumCodec[] | null;
  /**
   * Reason the participant left the room. See [the list of possible values
   * here](https://www.twilio.com/docs/video/troubleshooting/video-log-analyzer-api#end_reason).
   */
  endReason?: string | null;
  /** Errors encountered by the participant. */
  errorCode?: number | null;
  /** Twilio error code dictionary link. */
  errorCodeUrl?: string | null;
  mediaRegion?: VideoParticipantSummaryEnumTwilioRealm;
  /**
   * Object containing information about the participant's data from the room. See
   * [below](https://www.twilio.com/docs/video/troubleshooting/video-log-analyzer-api#properties)
   * for more information.
   */
  properties?: unknown;
  edgeLocation?: VideoParticipantSummaryEnumEdgeLocation;
  /**
   * Object containing information about the SDK name and version. See
   * [below](https://www.twilio.com/docs/video/troubleshooting/video-log-analyzer-api#publisher_info)
   * for more information.
   */
  publisherInfo?: unknown;
  /** URL of the participant resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const insightsV1VideoRoomSummaryVideoParticipantSummaryProperties: s.Shape<InsightsV1VideoRoomSummaryVideoParticipantSummary> =
  {
    participantSid: s.optionalNullable(s.string()),
    participantIdentity: s.optionalNullable(s.string()),
    joinTime: s.optionalNullable(s.dateTime()),
    leaveTime: s.optionalNullable(s.dateTime()),
    durationSec: s.optionalNullable(s.int()),
    accountSid: s.optionalNullable(s.string()),
    roomSid: s.optionalNullable(s.string()),
    status: s.optional(s.lazy(() => videoParticipantSummaryEnumRoomStatusSchema)),
    codecs: s.optionalNullable(s.array(s.lazy(() => videoParticipantSummaryEnumCodecSchema))),
    endReason: s.optionalNullable(s.string()),
    errorCode: s.optionalNullable(s.int()),
    errorCodeUrl: s.optionalNullable(s.string()),
    mediaRegion: s.optional(s.lazy(() => videoParticipantSummaryEnumTwilioRealmSchema)),
    properties: s.optional(s.unknown()),
    edgeLocation: s.optional(s.lazy(() => videoParticipantSummaryEnumEdgeLocationSchema)),
    publisherInfo: s.optional(s.unknown()),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      participantSid: "participant_sid",
      participantIdentity: "participant_identity",
      joinTime: "join_time",
      leaveTime: "leave_time",
      durationSec: "duration_sec",
      accountSid: "account_sid",
      roomSid: "room_sid",
      endReason: "end_reason",
      errorCode: "error_code",
      errorCodeUrl: "error_code_url",
      mediaRegion: "media_region",
      edgeLocation: "edge_location",
      publisherInfo: "publisher_info",
    },
  };

export const insightsV1VideoRoomSummaryVideoParticipantSummaryInternalSchema: Schema<InsightsV1VideoRoomSummaryVideoParticipantSummary> =
  s.object<InsightsV1VideoRoomSummaryVideoParticipantSummary>(
    insightsV1VideoRoomSummaryVideoParticipantSummaryProperties,
    { additionalProperties: s.json() },
  );

export const insightsV1VideoRoomSummaryVideoParticipantSummarySchema: Schema<InsightsV1VideoRoomSummaryVideoParticipantSummary> =
  s.lazySchema(() =>
    s.object<InsightsV1VideoRoomSummaryVideoParticipantSummary>(
      {
        ...insightsV1VideoRoomSummaryVideoParticipantSummaryProperties,
        participantSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^PA[0-9a-fA-F]{32}$")),
        ),
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        roomSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RM[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSchema, type Rule } from "./rule.js";

export type VideoV1RoomRoomParticipantRoomParticipantSubscribeRule = {
  /** The SID of the Participant resource for the Subscribe Rules. */
  participantSid?: string | null;
  /** The SID of the Room resource for the Subscribe Rules */
  roomSid?: string | null;
  /**
   * A collection of Subscribe Rules that describe how to include or exclude matching tracks. See
   * the [Specifying Subscribe
   * Rules](https://www.twilio.com/docs/video/api/track-subscriptions#specifying-sr) section for
   * further information.
   */
  rules?: Rule[] | null;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const videoV1RoomRoomParticipantRoomParticipantSubscribeRuleProperties: s.Shape<VideoV1RoomRoomParticipantRoomParticipantSubscribeRule> =
  {
    participantSid: s.optionalNullable(s.string()),
    roomSid: s.optionalNullable(s.string()),
    rules: s.optionalNullable(s.array(s.lazy(() => ruleSchema))),
    dateCreated: s.optionalNullable(s.dateTime()),
    dateUpdated: s.optionalNullable(s.dateTime()),
    _keysMap: {
      participantSid: "participant_sid",
      roomSid: "room_sid",
      dateCreated: "date_created",
      dateUpdated: "date_updated",
    },
  };

export const videoV1RoomRoomParticipantRoomParticipantSubscribeRuleInternalSchema: Schema<VideoV1RoomRoomParticipantRoomParticipantSubscribeRule> =
  s.object<VideoV1RoomRoomParticipantRoomParticipantSubscribeRule>(
    videoV1RoomRoomParticipantRoomParticipantSubscribeRuleProperties,
    { additionalProperties: s.json() },
  );

export const videoV1RoomRoomParticipantRoomParticipantSubscribeRuleSchema: Schema<VideoV1RoomRoomParticipantRoomParticipantSubscribeRule> =
  s.lazySchema(() =>
    s.object<VideoV1RoomRoomParticipantRoomParticipantSubscribeRule>(
      {
        ...videoV1RoomRoomParticipantRoomParticipantSubscribeRuleProperties,
        participantSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^PA[0-9a-fA-F]{32}$")),
        ),
        roomSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RM[0-9a-fA-F]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

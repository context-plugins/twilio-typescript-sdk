import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  ruleVideoV1RoomRoomRecordingRuleSchema,
  type RuleVideoV1RoomRoomRecordingRule,
} from "./rule-video-v1-room-room-recording-rule.js";

export type VideoV1RoomRoomRecordingRule = {
  /** The SID of the Room resource for the Recording Rules */
  roomSid?: string | null;
  /**
   * A collection of Recording Rules that describe how to include or exclude matching tracks for
   * recording
   */
  rules?: RuleVideoV1RoomRoomRecordingRule[] | null;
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

const videoV1RoomRoomRecordingRuleProperties: s.Shape<VideoV1RoomRoomRecordingRule> = {
  roomSid: s.optionalNullable(s.string()),
  rules: s.optionalNullable(s.array(s.lazy(() => ruleVideoV1RoomRoomRecordingRuleSchema))),
  dateCreated: s.optionalNullable(s.dateTime()),
  dateUpdated: s.optionalNullable(s.dateTime()),
  _keysMap: {
    roomSid: "room_sid",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
  },
};

export const videoV1RoomRoomRecordingRuleInternalSchema: Schema<VideoV1RoomRoomRecordingRule> =
  s.object<VideoV1RoomRoomRecordingRule>(videoV1RoomRoomRecordingRuleProperties, {
    additionalProperties: s.json(),
  });

export const videoV1RoomRoomRecordingRuleSchema: Schema<VideoV1RoomRoomRecordingRule> = s.lazySchema(() =>
  s.object<VideoV1RoomRoomRecordingRule>(
    {
      ...videoV1RoomRoomRecordingRuleProperties,
      roomSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RM[0-9a-fA-F]{32}$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);

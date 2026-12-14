import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RuleVideoV1RoomRoomRecordingRule = {
  type?: string;
  all?: boolean;
  publisher?: string;
  track?: string;
  kind?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ruleVideoV1RoomRoomRecordingRuleSchema: Schema<RuleVideoV1RoomRoomRecordingRule> =
  s.object<RuleVideoV1RoomRoomRecordingRule>(
    {
      type: s.optional(s.string()),
      all: s.optional(s.boolean()),
      publisher: s.optional(s.string()),
      track: s.optional(s.string()),
      kind: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );

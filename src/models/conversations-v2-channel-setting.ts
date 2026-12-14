import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV2CaptureRuleSchema,
  type ConversationsV2CaptureRule,
} from "./conversations-v2-capture-rule.js";
import {
  conversationsV2StatusTimeoutsInternalSchema,
  conversationsV2StatusTimeoutsSchema,
  type ConversationsV2StatusTimeouts,
} from "./conversations-v2-status-timeouts.js";

/** Configuration settings for a specific channel type. */
export type ConversationsV2ChannelSetting = {
  /** Timeout settings for channel status transitions. */
  statusTimeouts?: ConversationsV2StatusTimeouts;
  /**
   * Array of capture rules with from/to addresses and optional metadata. Use `*` for wildcard
   * matching in either direction.
   */
  captureRules?: ConversationsV2CaptureRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsV2ChannelSettingProperties: s.Shape<ConversationsV2ChannelSetting> = {
  statusTimeouts: s.optional(s.lazy(() => conversationsV2StatusTimeoutsInternalSchema)),
  captureRules: s.optional(s.array(s.lazy(() => conversationsV2CaptureRuleSchema))),
};

export const conversationsV2ChannelSettingInternalSchema: Schema<ConversationsV2ChannelSetting> =
  s.object<ConversationsV2ChannelSetting>(conversationsV2ChannelSettingProperties, {
    additionalProperties: s.json(),
  });

export const conversationsV2ChannelSettingSchema: Schema<ConversationsV2ChannelSetting> = s.lazySchema(() =>
  s.object<ConversationsV2ChannelSetting>(
    {
      ...conversationsV2ChannelSettingProperties,
      statusTimeouts: s.optional(s.lazy(() => conversationsV2StatusTimeoutsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

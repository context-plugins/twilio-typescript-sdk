import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { captureRuleSchema, type CaptureRule } from "./capture-rule.js";
import {
  statusTimeoutsInternalSchema,
  statusTimeoutsSchema,
  type StatusTimeouts,
} from "./status-timeouts.js";

export type ChannelSettings = {
  statusTimeouts?: StatusTimeouts;
  captureRules?: CaptureRule[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const channelSettingsProperties: s.Shape<ChannelSettings> = {
  statusTimeouts: s.optional(s.lazy(() => statusTimeoutsInternalSchema)),
  captureRules: s.optional(s.array(s.lazy(() => captureRuleSchema))),
};

export const channelSettingsInternalSchema: Schema<ChannelSettings> = s.object<ChannelSettings>(
  channelSettingsProperties,
  { additionalProperties: s.json() },
);

export const channelSettingsSchema: Schema<ChannelSettings> = s.lazySchema(() =>
  s.object<ChannelSettings>(
    {
      ...channelSettingsProperties,
      statusTimeouts: s.optional(s.lazy(() => statusTimeoutsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

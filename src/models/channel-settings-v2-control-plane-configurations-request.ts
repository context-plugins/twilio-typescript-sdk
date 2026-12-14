import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  captureRuleChannelSettingsSchema,
  type CaptureRuleChannelSettings,
} from "./capture-rule-channel-settings.js";
import {
  statusTimeoutsChannelSettingsInternalSchema,
  statusTimeoutsChannelSettingsSchema,
  type StatusTimeoutsChannelSettings,
} from "./status-timeouts-channel-settings.js";

export type ChannelSettingsV2ControlPlaneConfigurationsRequest = {
  statusTimeouts?: StatusTimeoutsChannelSettings;
  captureRules?: CaptureRuleChannelSettings[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const channelSettingsV2ControlPlaneConfigurationsRequestProperties: s.Shape<ChannelSettingsV2ControlPlaneConfigurationsRequest> =
  {
    statusTimeouts: s.optional(s.lazy(() => statusTimeoutsChannelSettingsInternalSchema)),
    captureRules: s.optional(s.array(s.lazy(() => captureRuleChannelSettingsSchema))),
  };

export const channelSettingsV2ControlPlaneConfigurationsRequestInternalSchema: Schema<ChannelSettingsV2ControlPlaneConfigurationsRequest> =
  s.object<ChannelSettingsV2ControlPlaneConfigurationsRequest>(
    channelSettingsV2ControlPlaneConfigurationsRequestProperties,
    { additionalProperties: s.json() },
  );

export const channelSettingsV2ControlPlaneConfigurationsRequestSchema: Schema<ChannelSettingsV2ControlPlaneConfigurationsRequest> =
  s.lazySchema(() =>
    s.object<ChannelSettingsV2ControlPlaneConfigurationsRequest>(
      {
        ...channelSettingsV2ControlPlaneConfigurationsRequestProperties,
        statusTimeouts: s.optional(s.lazy(() => statusTimeoutsChannelSettingsSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelSettingsV2ControlPlaneConfigurationsRequestInternalSchema,
  channelSettingsV2ControlPlaneConfigurationsRequestSchema,
  type ChannelSettingsV2ControlPlaneConfigurationsRequest,
} from "./channel-settings-v2-control-plane-configurations-request.js";
import {
  conversationGroupingTypeV2ControlPlaneConfigurationsRequestSchema,
  type ConversationGroupingTypeV2ControlPlaneConfigurationsRequest,
} from "./conversation-grouping-type-v2-control-plane-configurations-request.js";
import {
  statusCallbackV2ControlPlaneConfigurationsRequestInternalSchema,
  statusCallbackV2ControlPlaneConfigurationsRequestSchema,
  type StatusCallbackV2ControlPlaneConfigurationsRequest,
} from "./status-callback-v2-control-plane-configurations-request.js";

export type V2ControlPlaneConfigurationsRequestUpdateConfiguration = {
  /** A human-readable name for the configuration. Limited to 32 characters. */
  displayName?: string;
  /** Human-readable description for the configuration. */
  description: string;
  /** The strategy Conversation Orchestrator uses to assign communications to conversations. */
  conversationGroupingType: ConversationGroupingTypeV2ControlPlaneConfigurationsRequest;
  /** The Memory Store ID for profile resolution. */
  memoryStoreId: string;
  channelSettings: Record<string, ChannelSettingsV2ControlPlaneConfigurationsRequest>;
  statusCallbacks?: StatusCallbackV2ControlPlaneConfigurationsRequest[];
  /** A list of Conversational Intelligence configuration IDs. */
  intelligenceConfigurationIds?: string[];
  /**
   * Whether memory extraction is enabled for conversations under this configuration. Defaults to
   * false.
   *
   * @default false
   */
  memoryExtractionEnabled?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v2ControlPlaneConfigurationsRequestUpdateConfigurationProperties: s.Shape<V2ControlPlaneConfigurationsRequestUpdateConfiguration> =
  {
    displayName: s.optional(s.string()),
    description: s.string(),
    conversationGroupingType: conversationGroupingTypeV2ControlPlaneConfigurationsRequestSchema,
    memoryStoreId: s.string(),
    channelSettings: s.record(
      s.string(),
      s.lazy(() => channelSettingsV2ControlPlaneConfigurationsRequestInternalSchema),
    ),
    statusCallbacks: s.optional(
      s.array(s.lazy(() => statusCallbackV2ControlPlaneConfigurationsRequestInternalSchema)),
    ),
    intelligenceConfigurationIds: s.optional(s.array(s.string())),
    memoryExtractionEnabled: s.defaulted(s.boolean(), false),
  };

export const v2ControlPlaneConfigurationsRequestUpdateConfigurationInternalSchema: Schema<V2ControlPlaneConfigurationsRequestUpdateConfiguration> =
  s.object<V2ControlPlaneConfigurationsRequestUpdateConfiguration>(
    v2ControlPlaneConfigurationsRequestUpdateConfigurationProperties,
    { additionalProperties: s.json() },
  );

export const v2ControlPlaneConfigurationsRequestUpdateConfigurationSchema: Schema<V2ControlPlaneConfigurationsRequestUpdateConfiguration> =
  s.lazySchema(() =>
    s.object<V2ControlPlaneConfigurationsRequestUpdateConfiguration>(
      {
        ...v2ControlPlaneConfigurationsRequestUpdateConfigurationProperties,
        displayName: s.optional(s.string().check(s.maxLength(32), s.pattern("^[a-zA-Z0-9-_ ]+$"))),
        channelSettings: s.record(
          s.string(),
          s.lazy(() => channelSettingsV2ControlPlaneConfigurationsRequestSchema),
        ),
        statusCallbacks: s.optional(
          s
            .array(s.lazy(() => statusCallbackV2ControlPlaneConfigurationsRequestSchema))
            .check(s.maxLength(2)),
        ),
        intelligenceConfigurationIds: s.optional(s.array(s.string()).check(s.maxLength(5))),
      },
      { additionalProperties: s.json() },
    ),
  );

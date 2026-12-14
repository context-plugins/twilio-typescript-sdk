import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  channelSettingsInternalSchema,
  channelSettingsSchema,
  type ChannelSettings,
} from "./channel-settings.js";
import {
  conversationGroupingTypeV2ControlPlaneConfigurationsRequestSchema,
  type ConversationGroupingTypeV2ControlPlaneConfigurationsRequest,
} from "./conversation-grouping-type-v2-control-plane-configurations-request.js";
import {
  statusCallbackInternalSchema,
  statusCallbackSchema,
  type StatusCallback,
} from "./status-callback.js";

export type V2ControlPlaneConfigurationsRequest = {
  /** A human-readable name for the configuration. Limited to 32 characters. */
  displayName: string;
  /** Human-readable description for the configuration. */
  description: string;
  /** The strategy Conversation Orchestrator uses to assign communications to conversations. */
  conversationGroupingType: ConversationGroupingTypeV2ControlPlaneConfigurationsRequest;
  /** The memory store ID that Conversation Orchestrator uses for profile resolution. */
  memoryStoreId: string;
  channelSettings?: Record<string, ChannelSettings>;
  /** A list of webhook configurations. */
  statusCallbacks?: StatusCallback[];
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

const v2ControlPlaneConfigurationsRequestProperties: s.Shape<V2ControlPlaneConfigurationsRequest> = {
  displayName: s.string(),
  description: s.string(),
  conversationGroupingType: conversationGroupingTypeV2ControlPlaneConfigurationsRequestSchema,
  memoryStoreId: s.string(),
  channelSettings: s.optional(
    s.record(
      s.string(),
      s.lazy(() => channelSettingsInternalSchema),
    ),
  ),
  statusCallbacks: s.optional(s.array(s.lazy(() => statusCallbackInternalSchema))),
  intelligenceConfigurationIds: s.optional(s.array(s.string())),
  memoryExtractionEnabled: s.defaulted(s.boolean(), false),
};

export const v2ControlPlaneConfigurationsRequestInternalSchema: Schema<V2ControlPlaneConfigurationsRequest> =
  s.object<V2ControlPlaneConfigurationsRequest>(v2ControlPlaneConfigurationsRequestProperties, {
    additionalProperties: s.json(),
  });

export const v2ControlPlaneConfigurationsRequestSchema: Schema<V2ControlPlaneConfigurationsRequest> =
  s.lazySchema(() =>
    s.object<V2ControlPlaneConfigurationsRequest>(
      {
        ...v2ControlPlaneConfigurationsRequestProperties,
        displayName: s.string().check(s.maxLength(32), s.pattern("^[a-zA-Z0-9-_ ]+$")),
        channelSettings: s.optional(
          s.record(
            s.string(),
            s.lazy(() => channelSettingsSchema),
          ),
        ),
        statusCallbacks: s.optional(s.array(s.lazy(() => statusCallbackSchema)).check(s.maxLength(2))),
        intelligenceConfigurationIds: s.optional(s.array(s.string()).check(s.maxLength(5))),
      },
      { additionalProperties: s.json() },
    ),
  );

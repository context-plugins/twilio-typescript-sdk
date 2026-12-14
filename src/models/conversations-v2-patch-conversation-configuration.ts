import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV2StatusCallbackConfigInternalSchema,
  conversationsV2StatusCallbackConfigSchema,
  type ConversationsV2StatusCallbackConfig,
} from "./conversations-v2-status-callback-config.js";

/**
 * Partial configuration update for an existing conversation. Only statusCallbacks can be modified.
 */
export type ConversationsV2PatchConversationConfiguration = {
  /**
   * List of webhook configurations for this conversation. Send an empty array to clear all
   * callbacks and stop webhook delivery.
   */
  statusCallbacks?: ConversationsV2StatusCallbackConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsV2PatchConversationConfigurationProperties: s.Shape<ConversationsV2PatchConversationConfiguration> =
  {
    statusCallbacks: s.optional(s.array(s.lazy(() => conversationsV2StatusCallbackConfigInternalSchema))),
  };

export const conversationsV2PatchConversationConfigurationInternalSchema: Schema<ConversationsV2PatchConversationConfiguration> =
  s.object<ConversationsV2PatchConversationConfiguration>(
    conversationsV2PatchConversationConfigurationProperties,
    { additionalProperties: s.json() },
  );

export const conversationsV2PatchConversationConfigurationSchema: Schema<ConversationsV2PatchConversationConfiguration> =
  s.lazySchema(() =>
    s.object<ConversationsV2PatchConversationConfiguration>(
      {
        ...conversationsV2PatchConversationConfigurationProperties,
        statusCallbacks: s.optional(
          s.array(s.lazy(() => conversationsV2StatusCallbackConfigSchema)).check(s.maxLength(20)),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

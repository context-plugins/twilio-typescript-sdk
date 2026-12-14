import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV2PatchConversationConfigurationInternalSchema,
  conversationsV2PatchConversationConfigurationSchema,
  type ConversationsV2PatchConversationConfiguration,
} from "./conversations-v2-patch-conversation-configuration.js";
import {
  statusV2ConversationsRequestSchema,
  type StatusV2ConversationsRequest,
} from "./status-v2-conversations-request.js";

export type V2ConversationsRequestPatchConversationById = {
  /** The name of the Conversation. */
  name?: string;
  /** The state of the Conversation. */
  status?: StatusV2ConversationsRequest;
  /**
   * Partial configuration update for an existing conversation. Only statusCallbacks can be
   * modified.
   */
  configuration?: ConversationsV2PatchConversationConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v2ConversationsRequestPatchConversationByIdProperties: s.Shape<V2ConversationsRequestPatchConversationById> =
  {
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusV2ConversationsRequestSchema)),
    configuration: s.optional(s.lazy(() => conversationsV2PatchConversationConfigurationInternalSchema)),
  };

export const v2ConversationsRequestPatchConversationByIdInternalSchema: Schema<V2ConversationsRequestPatchConversationById> =
  s.object<V2ConversationsRequestPatchConversationById>(
    v2ConversationsRequestPatchConversationByIdProperties,
    { additionalProperties: s.json() },
  );

export const v2ConversationsRequestPatchConversationByIdSchema: Schema<V2ConversationsRequestPatchConversationById> =
  s.lazySchema(() =>
    s.object<V2ConversationsRequestPatchConversationById>(
      {
        ...v2ConversationsRequestPatchConversationByIdProperties,
        configuration: s.optional(s.lazy(() => conversationsV2PatchConversationConfigurationSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

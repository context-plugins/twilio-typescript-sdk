import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV2ConversationInternalSchema,
  conversationsV2ConversationSchema,
  type ConversationsV2Conversation,
} from "./conversations-v2-conversation.js";
import {
  metaConversationOrchestratorSchema,
  type MetaConversationOrchestrator,
} from "./meta-conversation-orchestrator.js";

export type V2ConversationsResponse = {
  conversations: ConversationsV2Conversation[];
  meta: MetaConversationOrchestrator;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v2ConversationsResponseProperties: s.Shape<V2ConversationsResponse> = {
  conversations: s.array(s.lazy(() => conversationsV2ConversationInternalSchema)),
  meta: metaConversationOrchestratorSchema,
};

export const v2ConversationsResponseInternalSchema: Schema<V2ConversationsResponse> =
  s.object<V2ConversationsResponse>(v2ConversationsResponseProperties, { additionalProperties: s.json() });

export const v2ConversationsResponseSchema: Schema<V2ConversationsResponse> = s.lazySchema(() =>
  s.object<V2ConversationsResponse>(
    {
      ...v2ConversationsResponseProperties,
      conversations: s.array(s.lazy(() => conversationsV2ConversationSchema)).check(s.minLength(0)),
    },
    { additionalProperties: s.json() },
  ),
);

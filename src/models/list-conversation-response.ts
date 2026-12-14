import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ConversationInternalSchema,
  conversationsV1ConversationSchema,
  type ConversationsV1Conversation,
} from "./conversations-v1-conversation.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListConversationResponse = {
  conversations?: ConversationsV1Conversation[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listConversationResponseProperties: s.Shape<ListConversationResponse> = {
  conversations: s.optional(s.array(s.lazy(() => conversationsV1ConversationInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listConversationResponseInternalSchema: Schema<ListConversationResponse> =
  s.object<ListConversationResponse>(listConversationResponseProperties, { additionalProperties: s.json() });

export const listConversationResponseSchema: Schema<ListConversationResponse> = s.lazySchema(() =>
  s.object<ListConversationResponse>(
    {
      ...listConversationResponseProperties,
      conversations: s.optional(s.array(s.lazy(() => conversationsV1ConversationSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

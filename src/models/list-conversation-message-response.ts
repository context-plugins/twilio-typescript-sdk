import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ConversationConversationMessageInternalSchema,
  conversationsV1ConversationConversationMessageSchema,
  type ConversationsV1ConversationConversationMessage,
} from "./conversations-v1-conversation-conversation-message.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListConversationMessageResponse = {
  messages?: ConversationsV1ConversationConversationMessage[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listConversationMessageResponseProperties: s.Shape<ListConversationMessageResponse> = {
  messages: s.optional(s.array(s.lazy(() => conversationsV1ConversationConversationMessageInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listConversationMessageResponseInternalSchema: Schema<ListConversationMessageResponse> =
  s.object<ListConversationMessageResponse>(listConversationMessageResponseProperties, {
    additionalProperties: s.json(),
  });

export const listConversationMessageResponseSchema: Schema<ListConversationMessageResponse> = s.lazySchema(
  () =>
    s.object<ListConversationMessageResponse>(
      {
        ...listConversationMessageResponseProperties,
        messages: s.optional(s.array(s.lazy(() => conversationsV1ConversationConversationMessageSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
);

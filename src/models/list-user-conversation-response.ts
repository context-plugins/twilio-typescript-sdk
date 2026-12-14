import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1UserUserConversationInternalSchema,
  conversationsV1UserUserConversationSchema,
  type ConversationsV1UserUserConversation,
} from "./conversations-v1-user-user-conversation.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListUserConversationResponse = {
  conversations?: ConversationsV1UserUserConversation[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listUserConversationResponseProperties: s.Shape<ListUserConversationResponse> = {
  conversations: s.optional(s.array(s.lazy(() => conversationsV1UserUserConversationInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listUserConversationResponseInternalSchema: Schema<ListUserConversationResponse> =
  s.object<ListUserConversationResponse>(listUserConversationResponseProperties, {
    additionalProperties: s.json(),
  });

export const listUserConversationResponseSchema: Schema<ListUserConversationResponse> = s.lazySchema(() =>
  s.object<ListUserConversationResponse>(
    {
      ...listUserConversationResponseProperties,
      conversations: s.optional(s.array(s.lazy(() => conversationsV1UserUserConversationSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

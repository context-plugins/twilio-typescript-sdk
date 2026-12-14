import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ServiceServiceConversationServiceConversationMessageInternalSchema,
  conversationsV1ServiceServiceConversationServiceConversationMessageSchema,
  type ConversationsV1ServiceServiceConversationServiceConversationMessage,
} from "./conversations-v1-service-service-conversation-service-conversation-message.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListServiceConversationMessageResponse = {
  messages?: ConversationsV1ServiceServiceConversationServiceConversationMessage[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listServiceConversationMessageResponseProperties: s.Shape<ListServiceConversationMessageResponse> = {
  messages: s.optional(
    s.array(s.lazy(() => conversationsV1ServiceServiceConversationServiceConversationMessageInternalSchema)),
  ),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listServiceConversationMessageResponseInternalSchema: Schema<ListServiceConversationMessageResponse> =
  s.object<ListServiceConversationMessageResponse>(listServiceConversationMessageResponseProperties, {
    additionalProperties: s.json(),
  });

export const listServiceConversationMessageResponseSchema: Schema<ListServiceConversationMessageResponse> =
  s.lazySchema(() =>
    s.object<ListServiceConversationMessageResponse>(
      {
        ...listServiceConversationMessageResponseProperties,
        messages: s.optional(
          s.array(s.lazy(() => conversationsV1ServiceServiceConversationServiceConversationMessageSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

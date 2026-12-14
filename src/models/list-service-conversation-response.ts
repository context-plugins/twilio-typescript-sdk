import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ServiceServiceConversationInternalSchema,
  conversationsV1ServiceServiceConversationSchema,
  type ConversationsV1ServiceServiceConversation,
} from "./conversations-v1-service-service-conversation.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListServiceConversationResponse = {
  conversations?: ConversationsV1ServiceServiceConversation[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listServiceConversationResponseProperties: s.Shape<ListServiceConversationResponse> = {
  conversations: s.optional(s.array(s.lazy(() => conversationsV1ServiceServiceConversationInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listServiceConversationResponseInternalSchema: Schema<ListServiceConversationResponse> =
  s.object<ListServiceConversationResponse>(listServiceConversationResponseProperties, {
    additionalProperties: s.json(),
  });

export const listServiceConversationResponseSchema: Schema<ListServiceConversationResponse> = s.lazySchema(
  () =>
    s.object<ListServiceConversationResponse>(
      {
        ...listServiceConversationResponseProperties,
        conversations: s.optional(s.array(s.lazy(() => conversationsV1ServiceServiceConversationSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
);

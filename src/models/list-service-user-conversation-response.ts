import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ServiceServiceUserServiceUserConversationInternalSchema,
  conversationsV1ServiceServiceUserServiceUserConversationSchema,
  type ConversationsV1ServiceServiceUserServiceUserConversation,
} from "./conversations-v1-service-service-user-service-user-conversation.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListServiceUserConversationResponse = {
  conversations?: ConversationsV1ServiceServiceUserServiceUserConversation[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listServiceUserConversationResponseProperties: s.Shape<ListServiceUserConversationResponse> = {
  conversations: s.optional(
    s.array(s.lazy(() => conversationsV1ServiceServiceUserServiceUserConversationInternalSchema)),
  ),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listServiceUserConversationResponseInternalSchema: Schema<ListServiceUserConversationResponse> =
  s.object<ListServiceUserConversationResponse>(listServiceUserConversationResponseProperties, {
    additionalProperties: s.json(),
  });

export const listServiceUserConversationResponseSchema: Schema<ListServiceUserConversationResponse> =
  s.lazySchema(() =>
    s.object<ListServiceUserConversationResponse>(
      {
        ...listServiceUserConversationResponseProperties,
        conversations: s.optional(
          s.array(s.lazy(() => conversationsV1ServiceServiceUserServiceUserConversationSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

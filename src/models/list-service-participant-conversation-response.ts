import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ServiceServiceParticipantConversationInternalSchema,
  conversationsV1ServiceServiceParticipantConversationSchema,
  type ConversationsV1ServiceServiceParticipantConversation,
} from "./conversations-v1-service-service-participant-conversation.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListServiceParticipantConversationResponse = {
  conversations?: ConversationsV1ServiceServiceParticipantConversation[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listServiceParticipantConversationResponseProperties: s.Shape<ListServiceParticipantConversationResponse> =
  {
    conversations: s.optional(
      s.array(s.lazy(() => conversationsV1ServiceServiceParticipantConversationInternalSchema)),
    ),
    meta: s.optional(s.lazy(() => metaInternalSchema)),
  };

export const listServiceParticipantConversationResponseInternalSchema: Schema<ListServiceParticipantConversationResponse> =
  s.object<ListServiceParticipantConversationResponse>(listServiceParticipantConversationResponseProperties, {
    additionalProperties: s.json(),
  });

export const listServiceParticipantConversationResponseSchema: Schema<ListServiceParticipantConversationResponse> =
  s.lazySchema(() =>
    s.object<ListServiceParticipantConversationResponse>(
      {
        ...listServiceParticipantConversationResponseProperties,
        conversations: s.optional(
          s.array(s.lazy(() => conversationsV1ServiceServiceParticipantConversationSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ParticipantConversationInternalSchema,
  conversationsV1ParticipantConversationSchema,
  type ConversationsV1ParticipantConversation,
} from "./conversations-v1-participant-conversation.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListParticipantConversationResponse = {
  conversations?: ConversationsV1ParticipantConversation[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listParticipantConversationResponseProperties: s.Shape<ListParticipantConversationResponse> = {
  conversations: s.optional(s.array(s.lazy(() => conversationsV1ParticipantConversationInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listParticipantConversationResponseInternalSchema: Schema<ListParticipantConversationResponse> =
  s.object<ListParticipantConversationResponse>(listParticipantConversationResponseProperties, {
    additionalProperties: s.json(),
  });

export const listParticipantConversationResponseSchema: Schema<ListParticipantConversationResponse> =
  s.lazySchema(() =>
    s.object<ListParticipantConversationResponse>(
      {
        ...listParticipantConversationResponseProperties,
        conversations: s.optional(s.array(s.lazy(() => conversationsV1ParticipantConversationSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

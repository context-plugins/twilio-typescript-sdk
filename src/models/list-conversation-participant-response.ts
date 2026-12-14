import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ConversationConversationParticipantInternalSchema,
  conversationsV1ConversationConversationParticipantSchema,
  type ConversationsV1ConversationConversationParticipant,
} from "./conversations-v1-conversation-conversation-participant.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListConversationParticipantResponse = {
  participants?: ConversationsV1ConversationConversationParticipant[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listConversationParticipantResponseProperties: s.Shape<ListConversationParticipantResponse> = {
  participants: s.optional(
    s.array(s.lazy(() => conversationsV1ConversationConversationParticipantInternalSchema)),
  ),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listConversationParticipantResponseInternalSchema: Schema<ListConversationParticipantResponse> =
  s.object<ListConversationParticipantResponse>(listConversationParticipantResponseProperties, {
    additionalProperties: s.json(),
  });

export const listConversationParticipantResponseSchema: Schema<ListConversationParticipantResponse> =
  s.lazySchema(() =>
    s.object<ListConversationParticipantResponse>(
      {
        ...listConversationParticipantResponseProperties,
        participants: s.optional(
          s.array(s.lazy(() => conversationsV1ConversationConversationParticipantSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

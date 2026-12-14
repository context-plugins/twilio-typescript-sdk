import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ServiceServiceConversationServiceConversationParticipantInternalSchema,
  conversationsV1ServiceServiceConversationServiceConversationParticipantSchema,
  type ConversationsV1ServiceServiceConversationServiceConversationParticipant,
} from "./conversations-v1-service-service-conversation-service-conversation-participant.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListServiceConversationParticipantResponse = {
  participants?: ConversationsV1ServiceServiceConversationServiceConversationParticipant[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listServiceConversationParticipantResponseProperties: s.Shape<ListServiceConversationParticipantResponse> =
  {
    participants: s.optional(
      s.array(
        s.lazy(() => conversationsV1ServiceServiceConversationServiceConversationParticipantInternalSchema),
      ),
    ),
    meta: s.optional(s.lazy(() => metaInternalSchema)),
  };

export const listServiceConversationParticipantResponseInternalSchema: Schema<ListServiceConversationParticipantResponse> =
  s.object<ListServiceConversationParticipantResponse>(listServiceConversationParticipantResponseProperties, {
    additionalProperties: s.json(),
  });

export const listServiceConversationParticipantResponseSchema: Schema<ListServiceConversationParticipantResponse> =
  s.lazySchema(() =>
    s.object<ListServiceConversationParticipantResponse>(
      {
        ...listServiceConversationParticipantResponseProperties,
        participants: s.optional(
          s.array(
            s.lazy(() => conversationsV1ServiceServiceConversationServiceConversationParticipantSchema),
          ),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

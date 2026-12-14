import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressV2ConversationsParticipantsRequestSchema,
  type AddressV2ConversationsParticipantsRequest,
} from "./address-v2-conversations-participants-request.js";
import {
  typeV2ConversationsParticipantsRequestSchema,
  type TypeV2ConversationsParticipantsRequest,
} from "./type-v2-conversations-participants-request.js";

export type V2ConversationsParticipantsRequestUpdateParticipantInConversation = {
  name?: string;
  type?: TypeV2ConversationsParticipantsRequest;
  profileId?: string;
  addresses?: AddressV2ConversationsParticipantsRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ConversationsParticipantsRequestUpdateParticipantInConversationSchema: Schema<V2ConversationsParticipantsRequestUpdateParticipantInConversation> =
  s.object<V2ConversationsParticipantsRequestUpdateParticipantInConversation>(
    {
      name: s.optional(s.string()),
      type: s.optional(s.lazy(() => typeV2ConversationsParticipantsRequestSchema)),
      profileId: s.optional(s.string()),
      addresses: s.optional(s.array(s.lazy(() => addressV2ConversationsParticipantsRequestSchema))),
    },
    { additionalProperties: s.json() },
  );

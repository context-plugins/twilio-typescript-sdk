import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV2ParticipantSchema,
  type ConversationsV2Participant,
} from "./conversations-v2-participant.js";
import { metaWithOptionalKeySchema, type MetaWithOptionalKey } from "./meta-with-optional-key.js";

export type V2ConversationsParticipantsResponse = {
  participants: ConversationsV2Participant[];
  meta: MetaWithOptionalKey;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ConversationsParticipantsResponseSchema: Schema<V2ConversationsParticipantsResponse> =
  s.object<V2ConversationsParticipantsResponse>(
    {
      participants: s.array(s.lazy(() => conversationsV2ParticipantSchema)),
      meta: metaWithOptionalKeySchema,
    },
    { additionalProperties: s.json() },
  );

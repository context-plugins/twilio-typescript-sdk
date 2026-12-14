import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  addressConversationOrchestratorSchema,
  type AddressConversationOrchestrator,
} from "./address-conversation-orchestrator.js";
import { typeParticipantSchema, type TypeParticipant } from "./type-participant.js";

export type Participant = {
  /** Display name for the Participant. */
  name?: string;
  /** Type of Participant in the Conversation. */
  type?: TypeParticipant;
  /** Resolved profile ID. */
  profileId?: string;
  /** List of Communication addresses for the Participant. */
  addresses?: AddressConversationOrchestrator[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const participantSchema: Schema<Participant> = s.object<Participant>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeParticipantSchema)),
    profileId: s.optional(s.string()),
    addresses: s.optional(s.array(s.lazy(() => addressConversationOrchestratorSchema))),
  },
  { additionalProperties: s.json() },
);

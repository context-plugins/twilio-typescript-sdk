import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of Participant in the Conversation. */
export const TypeParticipant = {
  HumanAgent: "HUMAN_AGENT",
  Customer: "CUSTOMER",
  AiAgent: "AI_AGENT",
} as const;
export type TypeParticipant = (typeof TypeParticipant)[keyof typeof TypeParticipant] | (string & {});

export const typeParticipantSchema: EnumSchema<TypeParticipant> = s.enumOf<TypeParticipant>(TypeParticipant);

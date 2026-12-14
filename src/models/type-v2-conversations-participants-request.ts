import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TypeV2ConversationsParticipantsRequest = {
  HumanAgent: "HUMAN_AGENT",
  Customer: "CUSTOMER",
  AiAgent: "AI_AGENT",
  Agent: "AGENT",
  Unknown: "UNKNOWN",
} as const;
export type TypeV2ConversationsParticipantsRequest =
  | (typeof TypeV2ConversationsParticipantsRequest)[keyof typeof TypeV2ConversationsParticipantsRequest]
  | (string & {});

export const typeV2ConversationsParticipantsRequestSchema: EnumSchema<TypeV2ConversationsParticipantsRequest> =
  s.enumOf<TypeV2ConversationsParticipantsRequest>(TypeV2ConversationsParticipantsRequest);

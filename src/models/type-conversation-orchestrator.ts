import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of Participant in the Conversation. */
export const TypeConversationOrchestrator = {
  HumanAgent: "HUMAN_AGENT",
  Customer: "CUSTOMER",
  AiAgent: "AI_AGENT",
  Agent: "AGENT",
  Unknown: "UNKNOWN",
} as const;
export type TypeConversationOrchestrator =
  | (typeof TypeConversationOrchestrator)[keyof typeof TypeConversationOrchestrator]
  | (string & {});

export const typeConversationOrchestratorSchema: EnumSchema<TypeConversationOrchestrator> =
  s.enumOf<TypeConversationOrchestrator>(TypeConversationOrchestrator);

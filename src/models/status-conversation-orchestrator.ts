import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Conversation status. */
export const StatusConversationOrchestrator = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Closed: "CLOSED",
} as const;
export type StatusConversationOrchestrator =
  | (typeof StatusConversationOrchestrator)[keyof typeof StatusConversationOrchestrator]
  | (string & {});

export const statusConversationOrchestratorSchema: EnumSchema<StatusConversationOrchestrator> =
  s.enumOf<StatusConversationOrchestrator>(StatusConversationOrchestrator);

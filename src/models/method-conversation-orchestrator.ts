import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** HTTP method used to invoke the webhook URL. */
export const MethodConversationOrchestrator = {
  Post: "POST",
  Get: "GET",
} as const;
export type MethodConversationOrchestrator =
  | (typeof MethodConversationOrchestrator)[keyof typeof MethodConversationOrchestrator]
  | (string & {});

export const methodConversationOrchestratorSchema: EnumSchema<MethodConversationOrchestrator> =
  s.enumOf<MethodConversationOrchestrator>(MethodConversationOrchestrator);

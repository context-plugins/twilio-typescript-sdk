import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Current status of the Action.
 * - PENDING: Action accepted, awaiting downstream confirmation
 * - COMPLETED: Downstream backend confirmed the action
 * - FAILED: Downstream backend reported a failure
 */
export const StatusConversationsV2Action = {
  Pending: "PENDING",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StatusConversationsV2Action =
  | (typeof StatusConversationsV2Action)[keyof typeof StatusConversationsV2Action]
  | (string & {});

export const statusConversationsV2ActionSchema: EnumSchema<StatusConversationsV2Action> =
  s.enumOf<StatusConversationsV2Action>(StatusConversationsV2Action);

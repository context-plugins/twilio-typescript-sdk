import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusConversationsV2ActionSchema,
  type StatusConversationsV2Action,
} from "./status-conversations-v2-action.js";

export type ConversationsV2Action = {
  /** Unique identifier for this Action. */
  id: string;
  /** The type of action. Accepted values: SEND_MESSAGE. */
  type: string;
  /**
   * Current status of the Action.
   * - PENDING: Action accepted, awaiting downstream confirmation
   * - COMPLETED: Downstream backend confirmed the action
   * - FAILED: Downstream backend reported a failure
   */
  status: StatusConversationsV2Action;
  /** The conversation this action belongs to. */
  conversationId: string;
  /**
   * Named identifiers from downstream. For SEND_MESSAGE:
   * - messageSid: The downstream message SID (present when PENDING or COMPLETED)
   * - communicationId: The Communication ID (present when COMPLETED)
   */
  related?: Record<string, string>;
  /** Timestamp when the action was created. */
  createdAt: Date;
  /** Timestamp when the action was last updated. */
  updatedAt?: Date;
  /** Timestamp when the action reached a terminal status. */
  completedAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conversationsV2ActionSchema: Schema<ConversationsV2Action> = s.object<ConversationsV2Action>(
  {
    id: s.string(),
    type: s.string(),
    status: statusConversationsV2ActionSchema,
    conversationId: s.string(),
    related: s.optional(s.record(s.string(), s.string())),
    createdAt: s.dateTime(),
    updatedAt: s.optional(s.dateTime()),
    completedAt: s.optional(s.dateTime()),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the Conversation. */
export const StatusV2ConversationsRequest = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Closed: "CLOSED",
} as const;
export type StatusV2ConversationsRequest =
  | (typeof StatusV2ConversationsRequest)[keyof typeof StatusV2ConversationsRequest]
  | (string & {});

export const statusV2ConversationsRequestSchema: EnumSchema<StatusV2ConversationsRequest> =
  s.enumOf<StatusV2ConversationsRequest>(StatusV2ConversationsRequest);

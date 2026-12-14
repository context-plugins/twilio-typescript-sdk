import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current status of the operation. */
export const StatusConversationsV2OperationStatus = {
  Pending: "PENDING",
  Running: "RUNNING",
  Cancelled: "CANCELLED",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type StatusConversationsV2OperationStatus =
  | (typeof StatusConversationsV2OperationStatus)[keyof typeof StatusConversationsV2OperationStatus]
  | (string & {});

export const statusConversationsV2OperationStatusSchema: EnumSchema<StatusConversationsV2OperationStatus> =
  s.enumOf<StatusConversationsV2OperationStatus>(StatusConversationsV2OperationStatus);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorInternalSchema, errorSchema, type Error } from "./error.js";
import {
  statusConversationsV2OperationStatusSchema,
  type StatusConversationsV2OperationStatus,
} from "./status-conversations-v2-operation-status.js";

/** Status of a long-running operation. */
export type ConversationsV2OperationStatus = {
  /** Unique identifier for the long-running operation. */
  operationId: string;
  /** Current status of the operation. */
  status: StatusConversationsV2OperationStatus;
  /** Timestamp when the operation was created. */
  createdAt: Date;
  /** Timestamp when the operation completed. Only present for completed or failed operations. */
  completedAt?: Date | null;
  /** URL to poll for operation status. */
  statusUrl: string;
  /** Error details if the operation failed. Follows RFC 9457 Problem Details. */
  error?: Error | null;
  /**
   * Named resource identifiers associated with this operation. Keys depend on the operation type:
   * - config-create, config-update, config-delete: configurationId
   * - conversation-delete: conversationId
   */
  related?: Record<string, string> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const conversationsV2OperationStatusProperties: s.Shape<ConversationsV2OperationStatus> = {
  operationId: s.string(),
  status: statusConversationsV2OperationStatusSchema,
  createdAt: s.dateTime(),
  completedAt: s.optionalNullable(s.dateTime()),
  statusUrl: s.string(),
  error: s.optionalNullable(s.lazy(() => errorInternalSchema)),
  related: s.optionalNullable(s.record(s.string(), s.string())),
};

export const conversationsV2OperationStatusInternalSchema: Schema<ConversationsV2OperationStatus> =
  s.object<ConversationsV2OperationStatus>(conversationsV2OperationStatusProperties, {
    additionalProperties: s.json(),
  });

export const conversationsV2OperationStatusSchema: Schema<ConversationsV2OperationStatus> = s.lazySchema(() =>
  s.object<ConversationsV2OperationStatus>(
    {
      ...conversationsV2OperationStatusProperties,
      statusUrl: s.string().check(s.url()),
      error: s.optionalNullable(s.lazy(() => errorSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

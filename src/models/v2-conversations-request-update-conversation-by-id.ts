import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusV2ConversationsRequestSchema,
  type StatusV2ConversationsRequest,
} from "./status-v2-conversations-request.js";

export type V2ConversationsRequestUpdateConversationById = {
  /** The name of the Conversation. */
  name?: string;
  /** The state of the Conversation. */
  status: StatusV2ConversationsRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v2ConversationsRequestUpdateConversationByIdSchema: Schema<V2ConversationsRequestUpdateConversationById> =
  s.object<V2ConversationsRequestUpdateConversationById>(
    {
      name: s.optional(s.string()),
      status: statusV2ConversationsRequestSchema,
    },
    { additionalProperties: s.json() },
  );

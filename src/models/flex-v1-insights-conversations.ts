import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexV1InsightsConversations = {
  /** The id of the account. */
  accountId?: string | null;
  /** The unique id of the conversation */
  conversationId?: string | null;
  /** The count of segments for a conversation @default 0 */
  segmentCount?: number;
  /** The Segments of a conversation */
  segments?: unknown[] | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flexV1InsightsConversationsSchema: Schema<FlexV1InsightsConversations> =
  s.object<FlexV1InsightsConversations>(
    {
      accountId: s.optionalNullable(s.string()),
      conversationId: s.optionalNullable(s.string()),
      segmentCount: s.defaulted(s.int(), 0),
      segments: s.optionalNullable(s.array(s.unknown())),
      _keysMap: {
        accountId: "account_id",
        conversationId: "conversation_id",
        segmentCount: "segment_count",
      },
    },
    { additionalProperties: s.json() },
  );

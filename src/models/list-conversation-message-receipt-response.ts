import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  conversationsV1ConversationConversationMessageConversationMessageReceiptInternalSchema,
  conversationsV1ConversationConversationMessageConversationMessageReceiptSchema,
  type ConversationsV1ConversationConversationMessageConversationMessageReceipt,
} from "./conversations-v1-conversation-conversation-message-conversation-message-receipt.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListConversationMessageReceiptResponse = {
  deliveryReceipts?: ConversationsV1ConversationConversationMessageConversationMessageReceipt[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listConversationMessageReceiptResponseProperties: s.Shape<ListConversationMessageReceiptResponse> = {
  deliveryReceipts: s.optional(
    s.array(
      s.lazy(() => conversationsV1ConversationConversationMessageConversationMessageReceiptInternalSchema),
    ),
  ),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    deliveryReceipts: "delivery_receipts",
  },
};

export const listConversationMessageReceiptResponseInternalSchema: Schema<ListConversationMessageReceiptResponse> =
  s.object<ListConversationMessageReceiptResponse>(listConversationMessageReceiptResponseProperties, {
    additionalProperties: s.json(),
  });

export const listConversationMessageReceiptResponseSchema: Schema<ListConversationMessageReceiptResponse> =
  s.lazySchema(() =>
    s.object<ListConversationMessageReceiptResponse>(
      {
        ...listConversationMessageReceiptResponseProperties,
        deliveryReceipts: s.optional(
          s.array(
            s.lazy(() => conversationsV1ConversationConversationMessageConversationMessageReceiptSchema),
          ),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

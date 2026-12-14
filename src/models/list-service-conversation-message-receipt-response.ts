import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  serviceConversationMessageReceiptInternalSchema,
  serviceConversationMessageReceiptSchema,
  type ServiceConversationMessageReceipt,
} from "./service-conversation-message-receipt.js";

export type ListServiceConversationMessageReceiptResponse = {
  deliveryReceipts?: ServiceConversationMessageReceipt[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listServiceConversationMessageReceiptResponseProperties: s.Shape<ListServiceConversationMessageReceiptResponse> =
  {
    deliveryReceipts: s.optional(s.array(s.lazy(() => serviceConversationMessageReceiptInternalSchema))),
    meta: s.optional(s.lazy(() => metaInternalSchema)),
    _keysMap: {
      deliveryReceipts: "delivery_receipts",
    },
  };

export const listServiceConversationMessageReceiptResponseInternalSchema: Schema<ListServiceConversationMessageReceiptResponse> =
  s.object<ListServiceConversationMessageReceiptResponse>(
    listServiceConversationMessageReceiptResponseProperties,
    { additionalProperties: s.json() },
  );

export const listServiceConversationMessageReceiptResponseSchema: Schema<ListServiceConversationMessageReceiptResponse> =
  s.lazySchema(() =>
    s.object<ListServiceConversationMessageReceiptResponse>(
      {
        ...listServiceConversationMessageReceiptResponseProperties,
        deliveryReceipts: s.optional(s.array(s.lazy(() => serviceConversationMessageReceiptSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

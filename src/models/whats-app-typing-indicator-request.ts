import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Typing indicator request for WhatsApp channel. Requires a messageId from a recent inbound
 * message.
 */
export type WhatsAppTypingIndicatorRequest = {
  /** The messaging channel. Must be "WHATSAPP". @default "WHATSAPP" */
  channel?: "WHATSAPP";
  /** The SID of a recent inbound message from the recipient. Must be an SM or MM SID format. */
  messageId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const whatsAppTypingIndicatorRequestProperties: s.Shape<WhatsAppTypingIndicatorRequest> = {
  channel: s.defaulted(s.literal("WHATSAPP"), "WHATSAPP"),
  messageId: s.string(),
};

export const whatsAppTypingIndicatorRequestInternalSchema: Schema<WhatsAppTypingIndicatorRequest> =
  s.object<WhatsAppTypingIndicatorRequest>(whatsAppTypingIndicatorRequestProperties, {
    additionalProperties: s.json(),
  });

export const whatsAppTypingIndicatorRequestSchema: Schema<WhatsAppTypingIndicatorRequest> = s.lazySchema(() =>
  s.object<WhatsAppTypingIndicatorRequest>(
    {
      ...whatsAppTypingIndicatorRequestProperties,
      messageId: s.string().check(s.pattern("^(SM|MM)[0-9a-fA-F]{32}$")),
    },
    { additionalProperties: s.json() },
  ),
);

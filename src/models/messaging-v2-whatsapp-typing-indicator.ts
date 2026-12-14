import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * - Payload for typing indicator request
 */
export type MessagingV2WhatsappTypingIndicator = {
  /** Shared channel identifier @default "whatsapp" */
  channel?: "whatsapp";
  /**
   * Message SID that identifies the conversation thread for the typing indicator. Must be a valid
   * Twilio Message SID (SM*) or Media SID (MM*) from an existing WhatsApp conversation.
   */
  messageId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const messagingV2WhatsappTypingIndicatorProperties: s.Shape<MessagingV2WhatsappTypingIndicator> = {
  channel: s.defaulted(s.literal("whatsapp"), "whatsapp"),
  messageId: s.string(),
};

export const messagingV2WhatsappTypingIndicatorInternalSchema: Schema<MessagingV2WhatsappTypingIndicator> =
  s.object<MessagingV2WhatsappTypingIndicator>(messagingV2WhatsappTypingIndicatorProperties, {
    additionalProperties: s.json(),
  });

export const messagingV2WhatsappTypingIndicatorSchema: Schema<MessagingV2WhatsappTypingIndicator> =
  s.lazySchema(() =>
    s.object<MessagingV2WhatsappTypingIndicator>(
      {
        ...messagingV2WhatsappTypingIndicatorProperties,
        messageId: s.string().check(s.pattern("^(SM|MM)[0-9a-fA-F]{32}$")),
      },
      { additionalProperties: s.json() },
    ),
  );

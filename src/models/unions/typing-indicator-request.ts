import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  appleTypingIndicatorRequestSchema,
  type AppleTypingIndicatorRequest,
} from "../apple-typing-indicator-request.js";
import {
  whatsAppTypingIndicatorRequestInternalSchema,
  whatsAppTypingIndicatorRequestSchema,
  type WhatsAppTypingIndicatorRequest,
} from "../whats-app-typing-indicator-request.js";

/**
 * Request body for sending a typing indicator. The schema varies by channel. Use the `channel`
 * field to determine which properties are required.
 */
export type TypingIndicatorRequest =
  | (WhatsAppTypingIndicatorRequest & { channel: "WHATSAPP" })
  | (AppleTypingIndicatorRequest & { channel: "APPLE" });

export const typingIndicatorRequestInternalSchema: Schema<TypingIndicatorRequest> =
  s.discriminatedUnion<TypingIndicatorRequest>("channel", {
    WHATSAPP: whatsAppTypingIndicatorRequestInternalSchema,
    APPLE: appleTypingIndicatorRequestSchema,
  });

export const typingIndicatorRequestSchema: Schema<TypingIndicatorRequest> = s.lazySchema(() =>
  s.discriminatedUnion<TypingIndicatorRequest>("channel", {
    WHATSAPP: whatsAppTypingIndicatorRequestSchema,
    APPLE: appleTypingIndicatorRequestSchema,
  }),
);

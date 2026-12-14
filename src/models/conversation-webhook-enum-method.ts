import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method to be used when sending a webhook request. */
export const ConversationWebhookEnumMethod = {
  Get: "GET",
  Post: "POST",
} as const;
export type ConversationWebhookEnumMethod =
  | (typeof ConversationWebhookEnumMethod)[keyof typeof ConversationWebhookEnumMethod]
  | (string & {});

export const conversationWebhookEnumMethodSchema: EnumSchema<ConversationWebhookEnumMethod> =
  s.enumOf<ConversationWebhookEnumMethod>(ConversationWebhookEnumMethod);

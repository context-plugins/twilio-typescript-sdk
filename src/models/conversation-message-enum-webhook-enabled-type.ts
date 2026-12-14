import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ConversationMessageEnumWebhookEnabledType = {
  True: "true",
  False: "false",
} as const;
export type ConversationMessageEnumWebhookEnabledType =
  | (typeof ConversationMessageEnumWebhookEnabledType)[keyof typeof ConversationMessageEnumWebhookEnabledType]
  | (string & {});

export const conversationMessageEnumWebhookEnabledTypeSchema: EnumSchema<ConversationMessageEnumWebhookEnabledType> =
  s.enumOf<ConversationMessageEnumWebhookEnabledType>(ConversationMessageEnumWebhookEnabledType);

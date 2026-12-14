import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ConversationEnumWebhookEnabledType = {
  True: "true",
  False: "false",
} as const;
export type ConversationEnumWebhookEnabledType =
  | (typeof ConversationEnumWebhookEnabledType)[keyof typeof ConversationEnumWebhookEnabledType]
  | (string & {});

export const conversationEnumWebhookEnabledTypeSchema: EnumSchema<ConversationEnumWebhookEnabledType> =
  s.enumOf<ConversationEnumWebhookEnabledType>(ConversationEnumWebhookEnabledType);

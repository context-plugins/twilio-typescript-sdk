import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ConversationParticipantEnumWebhookEnabledType = {
  True: "true",
  False: "false",
} as const;
export type ConversationParticipantEnumWebhookEnabledType =
  | (typeof ConversationParticipantEnumWebhookEnabledType)[keyof typeof ConversationParticipantEnumWebhookEnabledType]
  | (string & {});

export const conversationParticipantEnumWebhookEnabledTypeSchema: EnumSchema<ConversationParticipantEnumWebhookEnabledType> =
  s.enumOf<ConversationParticipantEnumWebhookEnabledType>(ConversationParticipantEnumWebhookEnabledType);

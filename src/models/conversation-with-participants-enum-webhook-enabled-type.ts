import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ConversationWithParticipantsEnumWebhookEnabledType = {
  True: "true",
  False: "false",
} as const;
export type ConversationWithParticipantsEnumWebhookEnabledType =
  | (typeof ConversationWithParticipantsEnumWebhookEnabledType)[keyof typeof ConversationWithParticipantsEnumWebhookEnabledType]
  | (string & {});

export const conversationWithParticipantsEnumWebhookEnabledTypeSchema: EnumSchema<ConversationWithParticipantsEnumWebhookEnabledType> =
  s.enumOf<ConversationWithParticipantsEnumWebhookEnabledType>(
    ConversationWithParticipantsEnumWebhookEnabledType,
  );

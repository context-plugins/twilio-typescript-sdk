import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ServiceConversationWithParticipantsEnumWebhookEnabledType = {
  True: "true",
  False: "false",
} as const;
export type ServiceConversationWithParticipantsEnumWebhookEnabledType =
  | (typeof ServiceConversationWithParticipantsEnumWebhookEnabledType)[keyof typeof ServiceConversationWithParticipantsEnumWebhookEnabledType]
  | (string & {});

export const serviceConversationWithParticipantsEnumWebhookEnabledTypeSchema: EnumSchema<ServiceConversationWithParticipantsEnumWebhookEnabledType> =
  s.enumOf<ServiceConversationWithParticipantsEnumWebhookEnabledType>(
    ServiceConversationWithParticipantsEnumWebhookEnabledType,
  );

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ServiceConversationParticipantEnumWebhookEnabledType = {
  True: "true",
  False: "false",
} as const;
export type ServiceConversationParticipantEnumWebhookEnabledType =
  | (typeof ServiceConversationParticipantEnumWebhookEnabledType)[keyof typeof ServiceConversationParticipantEnumWebhookEnabledType]
  | (string & {});

export const serviceConversationParticipantEnumWebhookEnabledTypeSchema: EnumSchema<ServiceConversationParticipantEnumWebhookEnabledType> =
  s.enumOf<ServiceConversationParticipantEnumWebhookEnabledType>(
    ServiceConversationParticipantEnumWebhookEnabledType,
  );

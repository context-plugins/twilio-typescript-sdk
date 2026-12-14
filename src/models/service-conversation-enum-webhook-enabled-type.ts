import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ServiceConversationEnumWebhookEnabledType = {
  True: "true",
  False: "false",
} as const;
export type ServiceConversationEnumWebhookEnabledType =
  | (typeof ServiceConversationEnumWebhookEnabledType)[keyof typeof ServiceConversationEnumWebhookEnabledType]
  | (string & {});

export const serviceConversationEnumWebhookEnabledTypeSchema: EnumSchema<ServiceConversationEnumWebhookEnabledType> =
  s.enumOf<ServiceConversationEnumWebhookEnabledType>(ServiceConversationEnumWebhookEnabledType);

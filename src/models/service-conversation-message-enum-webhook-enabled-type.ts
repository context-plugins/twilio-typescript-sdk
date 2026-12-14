import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ServiceConversationMessageEnumWebhookEnabledType = {
  True: "true",
  False: "false",
} as const;
export type ServiceConversationMessageEnumWebhookEnabledType =
  | (typeof ServiceConversationMessageEnumWebhookEnabledType)[keyof typeof ServiceConversationMessageEnumWebhookEnabledType]
  | (string & {});

export const serviceConversationMessageEnumWebhookEnabledTypeSchema: EnumSchema<ServiceConversationMessageEnumWebhookEnabledType> =
  s.enumOf<ServiceConversationMessageEnumWebhookEnabledType>(
    ServiceConversationMessageEnumWebhookEnabledType,
  );

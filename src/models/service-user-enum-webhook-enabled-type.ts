import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ServiceUserEnumWebhookEnabledType = {
  True: "true",
  False: "false",
} as const;
export type ServiceUserEnumWebhookEnabledType =
  | (typeof ServiceUserEnumWebhookEnabledType)[keyof typeof ServiceUserEnumWebhookEnabledType]
  | (string & {});

export const serviceUserEnumWebhookEnabledTypeSchema: EnumSchema<ServiceUserEnumWebhookEnabledType> =
  s.enumOf<ServiceUserEnumWebhookEnabledType>(ServiceUserEnumWebhookEnabledType);

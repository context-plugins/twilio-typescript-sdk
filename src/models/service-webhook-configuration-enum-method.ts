import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method to be used when sending a webhook request. One of `GET` or `POST`. */
export const ServiceWebhookConfigurationEnumMethod = {
  Get: "GET",
  Post: "POST",
} as const;
export type ServiceWebhookConfigurationEnumMethod =
  | (typeof ServiceWebhookConfigurationEnumMethod)[keyof typeof ServiceWebhookConfigurationEnumMethod]
  | (string & {});

export const serviceWebhookConfigurationEnumMethodSchema: EnumSchema<ServiceWebhookConfigurationEnumMethod> =
  s.enumOf<ServiceWebhookConfigurationEnumMethod>(ServiceWebhookConfigurationEnumMethod);

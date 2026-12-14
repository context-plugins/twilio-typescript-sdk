import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method to be used when sending a webhook request. */
export const ConfigurationWebhookEnumMethod = {
  Get: "GET",
  Post: "POST",
} as const;
export type ConfigurationWebhookEnumMethod =
  | (typeof ConfigurationWebhookEnumMethod)[keyof typeof ConfigurationWebhookEnumMethod]
  | (string & {});

export const configurationWebhookEnumMethodSchema: EnumSchema<ConfigurationWebhookEnumMethod> =
  s.enumOf<ConfigurationWebhookEnumMethod>(ConfigurationWebhookEnumMethod);

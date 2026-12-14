import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The method to be used when calling the webhook's URL. */
export const WebhookEnumMethods = {
  Get: "GET",
  Post: "POST",
} as const;
export type WebhookEnumMethods = (typeof WebhookEnumMethods)[keyof typeof WebhookEnumMethods] | (string & {});

export const webhookEnumMethodsSchema: EnumSchema<WebhookEnumMethods> =
  s.enumOf<WebhookEnumMethods>(WebhookEnumMethods);

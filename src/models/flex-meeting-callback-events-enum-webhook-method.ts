import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Webhook Method of Global Webhook Configuration. One of `POST` or `GET`. */
export const FlexMeetingCallbackEventsEnumWebhookMethod = {
  Post: "POST",
  Get: "GET",
} as const;
export type FlexMeetingCallbackEventsEnumWebhookMethod =
  | (typeof FlexMeetingCallbackEventsEnumWebhookMethod)[keyof typeof FlexMeetingCallbackEventsEnumWebhookMethod]
  | (string & {});

export const flexMeetingCallbackEventsEnumWebhookMethodSchema: EnumSchema<FlexMeetingCallbackEventsEnumWebhookMethod> =
  s.enumOf<FlexMeetingCallbackEventsEnumWebhookMethod>(FlexMeetingCallbackEventsEnumWebhookMethod);

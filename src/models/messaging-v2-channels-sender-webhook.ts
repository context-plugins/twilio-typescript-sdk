import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  callbackMethodTwilioMessagingSchema,
  type CallbackMethodTwilioMessaging,
} from "./callback-method-twilio-messaging.js";
import {
  fallbackMethodTwilioMessagingPutSchema,
  type FallbackMethodTwilioMessagingPut,
} from "./fallback-method-twilio-messaging-put.js";

/** The configuration settings for webhooks. */
export type MessagingV2ChannelsSenderWebhook = {
  /** The URL to send the webhook to. */
  callbackUrl?: string | null;
  /** The HTTP method for the webhook. */
  callbackMethod?: CallbackMethodTwilioMessaging | null;
  /** The URL to send the fallback webhook to. */
  fallbackUrl?: string | null;
  /** The HTTP method for the fallback webhook. */
  fallbackMethod?: FallbackMethodTwilioMessagingPut | null;
  /** The URL to send the status callback to. */
  statusCallbackUrl?: string | null;
  /** The HTTP method for the status callback. */
  statusCallbackMethod?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const messagingV2ChannelsSenderWebhookSchema: Schema<MessagingV2ChannelsSenderWebhook> =
  s.object<MessagingV2ChannelsSenderWebhook>(
    {
      callbackUrl: s.optionalNullable(s.string()),
      callbackMethod: s.optionalNullable(s.lazy(() => callbackMethodTwilioMessagingSchema)),
      fallbackUrl: s.optionalNullable(s.string()),
      fallbackMethod: s.optionalNullable(s.lazy(() => fallbackMethodTwilioMessagingPutSchema)),
      statusCallbackUrl: s.optionalNullable(s.string()),
      statusCallbackMethod: s.optionalNullable(s.string()),
      _keysMap: {
        callbackUrl: "callback_url",
        callbackMethod: "callback_method",
        fallbackUrl: "fallback_url",
        fallbackMethod: "fallback_method",
        statusCallbackUrl: "status_callback_url",
        statusCallbackMethod: "status_callback_method",
      },
    },
    { additionalProperties: s.json() },
  );

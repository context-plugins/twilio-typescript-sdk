import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method Twilio will use when requesting the above `Url`. Either `GET` or `POST`. Default
 * is `POST`.
 */
export const MethodCreateUserDefinedMessageSubscription = {
  Get: "GET",
  Post: "POST",
} as const;
export type MethodCreateUserDefinedMessageSubscription =
  | (typeof MethodCreateUserDefinedMessageSubscription)[keyof typeof MethodCreateUserDefinedMessageSubscription]
  | (string & {});

export const methodCreateUserDefinedMessageSubscriptionSchema: EnumSchema<MethodCreateUserDefinedMessageSubscription> =
  s.enumOf<MethodCreateUserDefinedMessageSubscription>(MethodCreateUserDefinedMessageSubscription);

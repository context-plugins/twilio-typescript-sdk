import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method Twilio uses when sending `status_callback` requests. Possible values are `GET`
 * and `POST`. Default is `POST`.
 */
export const StatusCallbackMethodCreateStream = {
  Get: "GET",
  Post: "POST",
} as const;
export type StatusCallbackMethodCreateStream =
  | (typeof StatusCallbackMethodCreateStream)[keyof typeof StatusCallbackMethodCreateStream]
  | (string & {});

export const statusCallbackMethodCreateStreamSchema: EnumSchema<StatusCallbackMethodCreateStream> =
  s.enumOf<StatusCallbackMethodCreateStream>(StatusCallbackMethodCreateStream);

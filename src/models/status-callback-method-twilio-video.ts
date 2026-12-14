import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method used to call `status_callback`. Can be: `POST` or `GET`, defaults to `POST`. */
export const StatusCallbackMethodTwilioVideo = {
  Get: "GET",
  Post: "POST",
} as const;
export type StatusCallbackMethodTwilioVideo =
  | (typeof StatusCallbackMethodTwilioVideo)[keyof typeof StatusCallbackMethodTwilioVideo]
  | (string & {});

export const statusCallbackMethodTwilioVideoSchema: EnumSchema<StatusCallbackMethodTwilioVideo> =
  s.enumOf<StatusCallbackMethodTwilioVideo>(StatusCallbackMethodTwilioVideo);

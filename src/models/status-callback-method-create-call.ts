import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method we should use when calling the `status_callback` URL. Can be: `GET` or `POST` and
 * the default is `POST`. If an `application_sid` parameter is present, this parameter is ignored.
 */
export const StatusCallbackMethodCreateCall = {
  Get: "GET",
  Post: "POST",
} as const;
export type StatusCallbackMethodCreateCall =
  | (typeof StatusCallbackMethodCreateCall)[keyof typeof StatusCallbackMethodCreateCall]
  | (string & {});

export const statusCallbackMethodCreateCallSchema: EnumSchema<StatusCallbackMethodCreateCall> =
  s.enumOf<StatusCallbackMethodCreateCall>(StatusCallbackMethodCreateCall);

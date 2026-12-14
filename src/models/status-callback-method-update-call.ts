import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method we should use when requesting the `status_callback` URL. Can be: `GET` or `POST`
 * and the default is `POST`. If an `application_sid` parameter is present, this parameter is
 * ignored.
 */
export const StatusCallbackMethodUpdateCall = {
  Get: "GET",
  Post: "POST",
} as const;
export type StatusCallbackMethodUpdateCall =
  | (typeof StatusCallbackMethodUpdateCall)[keyof typeof StatusCallbackMethodUpdateCall]
  | (string & {});

export const statusCallbackMethodUpdateCallSchema: EnumSchema<StatusCallbackMethodUpdateCall> =
  s.enumOf<StatusCallbackMethodUpdateCall>(StatusCallbackMethodUpdateCall);

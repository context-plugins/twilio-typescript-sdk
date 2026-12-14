import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method we should use when calling the `url`. Can be: `GET` or `POST` and the default is
 * `POST`. If an `application_sid` parameter is present, this parameter is ignored.
 */
export const MethodUpdateCall = {
  Get: "GET",
  Post: "POST",
} as const;
export type MethodUpdateCall = (typeof MethodUpdateCall)[keyof typeof MethodUpdateCall] | (string & {});

export const methodUpdateCallSchema: EnumSchema<MethodUpdateCall> =
  s.enumOf<MethodUpdateCall>(MethodUpdateCall);

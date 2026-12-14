import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method we should use to call `status_callback`. Can be: `GET` or `POST`, and the default
 * is `POST`.
 */
export const StatusCallbackMethodCreateValidationRequest = {
  Get: "GET",
  Post: "POST",
} as const;
export type StatusCallbackMethodCreateValidationRequest =
  | (typeof StatusCallbackMethodCreateValidationRequest)[keyof typeof StatusCallbackMethodCreateValidationRequest]
  | (string & {});

export const statusCallbackMethodCreateValidationRequestSchema: EnumSchema<StatusCallbackMethodCreateValidationRequest> =
  s.enumOf<StatusCallbackMethodCreateValidationRequest>(StatusCallbackMethodCreateValidationRequest);

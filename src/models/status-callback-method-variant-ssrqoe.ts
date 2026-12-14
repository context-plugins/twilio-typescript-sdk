import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method we should use to call `status_callback`. Can be: `GET` or `POST` and defaults to
 * `POST`.
 */
export const StatusCallbackMethodVariantSsrqoe = {
  Get: "GET",
  Post: "POST",
} as const;
export type StatusCallbackMethodVariantSsrqoe =
  | (typeof StatusCallbackMethodVariantSsrqoe)[keyof typeof StatusCallbackMethodVariantSsrqoe]
  | (string & {});

export const statusCallbackMethodVariantSsrqoeSchema: EnumSchema<StatusCallbackMethodVariantSsrqoe> =
  s.enumOf<StatusCallbackMethodVariantSsrqoe>(StatusCallbackMethodVariantSsrqoe);

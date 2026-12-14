import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method that we should use to call `sms_fallback_url`. Can be: `GET` or `POST` and
 * defaults to `POST`.
 */
export const SmsFallbackMethodVariantUfzvvc = {
  Get: "GET",
  Post: "POST",
} as const;
export type SmsFallbackMethodVariantUfzvvc =
  | (typeof SmsFallbackMethodVariantUfzvvc)[keyof typeof SmsFallbackMethodVariantUfzvvc]
  | (string & {});

export const smsFallbackMethodVariantUfzvvcSchema: EnumSchema<SmsFallbackMethodVariantUfzvvc> =
  s.enumOf<SmsFallbackMethodVariantUfzvvc>(SmsFallbackMethodVariantUfzvvc);

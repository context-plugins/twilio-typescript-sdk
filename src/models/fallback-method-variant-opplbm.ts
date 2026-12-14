import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method we should use to call `fallback_url`. Can be: `GET` or `POST`. */
export const FallbackMethodVariantOpplbm = {
  Get: "GET",
  Post: "POST",
} as const;
export type FallbackMethodVariantOpplbm =
  | (typeof FallbackMethodVariantOpplbm)[keyof typeof FallbackMethodVariantOpplbm]
  | (string & {});

export const fallbackMethodVariantOpplbmSchema: EnumSchema<FallbackMethodVariantOpplbm> =
  s.enumOf<FallbackMethodVariantOpplbm>(FallbackMethodVariantOpplbm);

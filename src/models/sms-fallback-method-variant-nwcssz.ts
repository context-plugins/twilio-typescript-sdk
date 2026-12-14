import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method we should use to call `sms_fallback_url`. Can be: `GET` or `POST`. */
export const SmsFallbackMethodVariantNwcssz = {
  Get: "GET",
  Post: "POST",
} as const;
export type SmsFallbackMethodVariantNwcssz =
  | (typeof SmsFallbackMethodVariantNwcssz)[keyof typeof SmsFallbackMethodVariantNwcssz]
  | (string & {});

export const smsFallbackMethodVariantNwcsszSchema: EnumSchema<SmsFallbackMethodVariantNwcssz> =
  s.enumOf<SmsFallbackMethodVariantNwcssz>(SmsFallbackMethodVariantNwcssz);

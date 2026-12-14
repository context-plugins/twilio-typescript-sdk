import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method we use to call the `sms_fallback_url`. Can be: `GET` or `POST`. */
export const SmsFallbackMethodApiV2010AccountShortCode = {
  Get: "GET",
  Post: "POST",
} as const;
export type SmsFallbackMethodApiV2010AccountShortCode =
  | (typeof SmsFallbackMethodApiV2010AccountShortCode)[keyof typeof SmsFallbackMethodApiV2010AccountShortCode]
  | (string & {});

export const smsFallbackMethodApiV2010AccountShortCodeSchema: EnumSchema<SmsFallbackMethodApiV2010AccountShortCode> =
  s.enumOf<SmsFallbackMethodApiV2010AccountShortCode>(SmsFallbackMethodApiV2010AccountShortCode);

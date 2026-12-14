import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method that we should use to call the `sms_fallback_url`. Can be: `GET` or `POST`. */
export const SmsFallbackMethodUpdateShortCode = {
  Get: "GET",
  Post: "POST",
} as const;
export type SmsFallbackMethodUpdateShortCode =
  | (typeof SmsFallbackMethodUpdateShortCode)[keyof typeof SmsFallbackMethodUpdateShortCode]
  | (string & {});

export const smsFallbackMethodUpdateShortCodeSchema: EnumSchema<SmsFallbackMethodUpdateShortCode> =
  s.enumOf<SmsFallbackMethodUpdateShortCode>(SmsFallbackMethodUpdateShortCode);

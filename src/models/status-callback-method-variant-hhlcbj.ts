import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method we should use to call `status_callback`. Can be: `GET` or `POST`. */
export const StatusCallbackMethodVariantHhlcbj = {
  Get: "GET",
  Post: "POST",
} as const;
export type StatusCallbackMethodVariantHhlcbj =
  | (typeof StatusCallbackMethodVariantHhlcbj)[keyof typeof StatusCallbackMethodVariantHhlcbj]
  | (string & {});

export const statusCallbackMethodVariantHhlcbjSchema: EnumSchema<StatusCallbackMethodVariantHhlcbj> =
  s.enumOf<StatusCallbackMethodVariantHhlcbj>(StatusCallbackMethodVariantHhlcbj);

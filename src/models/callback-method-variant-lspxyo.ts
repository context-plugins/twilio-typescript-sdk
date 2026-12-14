import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method we should use to call `callback_url`. Can be: `GET` or `POST` and the default is
 * `POST`.
 */
export const CallbackMethodVariantLspxyo = {
  Get: "GET",
  Post: "POST",
} as const;
export type CallbackMethodVariantLspxyo =
  | (typeof CallbackMethodVariantLspxyo)[keyof typeof CallbackMethodVariantLspxyo]
  | (string & {});

export const callbackMethodVariantLspxyoSchema: EnumSchema<CallbackMethodVariantLspxyo> =
  s.enumOf<CallbackMethodVariantLspxyo>(CallbackMethodVariantLspxyo);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method we should use to call `status_callback`. Can be: `POST` or `GET` and the default
 * is `POST`.
 */
export const StatusCallbackMethodVariantXpqrof = {
  Get: "GET",
  Post: "POST",
} as const;
export type StatusCallbackMethodVariantXpqrof =
  | (typeof StatusCallbackMethodVariantXpqrof)[keyof typeof StatusCallbackMethodVariantXpqrof]
  | (string & {});

export const statusCallbackMethodVariantXpqrofSchema: EnumSchema<StatusCallbackMethodVariantXpqrof> =
  s.enumOf<StatusCallbackMethodVariantXpqrof>(StatusCallbackMethodVariantXpqrof);

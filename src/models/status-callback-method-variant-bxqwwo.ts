import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The http method for the status_callback (one of GET, POST). */
export const StatusCallbackMethodVariantBxqwwo = {
  Get: "GET",
  Post: "POST",
} as const;
export type StatusCallbackMethodVariantBxqwwo =
  | (typeof StatusCallbackMethodVariantBxqwwo)[keyof typeof StatusCallbackMethodVariantBxqwwo]
  | (string & {});

export const statusCallbackMethodVariantBxqwwoSchema: EnumSchema<StatusCallbackMethodVariantBxqwwo> =
  s.enumOf<StatusCallbackMethodVariantBxqwwo>(StatusCallbackMethodVariantBxqwwo);

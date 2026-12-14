import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method used to invoke the webhook URL. */
export const MethodStatusCallback = {
  Post: "POST",
  Get: "GET",
  Put: "PUT",
  Delete: "DELETE",
  Patch: "PATCH",
} as const;
export type MethodStatusCallback =
  | (typeof MethodStatusCallback)[keyof typeof MethodStatusCallback]
  | (string & {});

export const methodStatusCallbackSchema: EnumSchema<MethodStatusCallback> =
  s.enumOf<MethodStatusCallback>(MethodStatusCallback);

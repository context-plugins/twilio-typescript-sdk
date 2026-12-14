import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method we should use to call `status_callback`. Can be `POST` or `GET` and defaults to
 * `POST`.
 */
export const StatusCallbackMethodVideoV1CompositionHook = {
  Get: "GET",
  Post: "POST",
} as const;
export type StatusCallbackMethodVideoV1CompositionHook =
  | (typeof StatusCallbackMethodVideoV1CompositionHook)[keyof typeof StatusCallbackMethodVideoV1CompositionHook]
  | (string & {});

export const statusCallbackMethodVideoV1CompositionHookSchema: EnumSchema<StatusCallbackMethodVideoV1CompositionHook> =
  s.enumOf<StatusCallbackMethodVideoV1CompositionHook>(StatusCallbackMethodVideoV1CompositionHook);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method Twilio uses to call `status_callback`. Can be `POST` or `GET` and defaults to
 * `POST`.
 */
export const StatusCallbackMethodVideoV1Room = {
  Get: "GET",
  Post: "POST",
} as const;
export type StatusCallbackMethodVideoV1Room =
  | (typeof StatusCallbackMethodVideoV1Room)[keyof typeof StatusCallbackMethodVideoV1Room]
  | (string & {});

export const statusCallbackMethodVideoV1RoomSchema: EnumSchema<StatusCallbackMethodVideoV1Room> =
  s.enumOf<StatusCallbackMethodVideoV1Room>(StatusCallbackMethodVideoV1Room);

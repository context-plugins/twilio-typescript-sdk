import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method Twilio should use to call `status_callback`. Can be `POST` or `GET`. */
export const StatusCallbackMethodCreateRoom = {
  Get: "GET",
  Post: "POST",
} as const;
export type StatusCallbackMethodCreateRoom =
  | (typeof StatusCallbackMethodCreateRoom)[keyof typeof StatusCallbackMethodCreateRoom]
  | (string & {});

export const statusCallbackMethodCreateRoomSchema: EnumSchema<StatusCallbackMethodCreateRoom> =
  s.enumOf<StatusCallbackMethodCreateRoom>(StatusCallbackMethodCreateRoom);

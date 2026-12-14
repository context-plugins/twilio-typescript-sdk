import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method we should use to call `status_callback`. Can be: `GET` and `POST` and defaults to
 * `POST`.
 */
export const StatusCallbackMethodCreateParticipant = {
  Get: "GET",
  Post: "POST",
} as const;
export type StatusCallbackMethodCreateParticipant =
  | (typeof StatusCallbackMethodCreateParticipant)[keyof typeof StatusCallbackMethodCreateParticipant]
  | (string & {});

export const statusCallbackMethodCreateParticipantSchema: EnumSchema<StatusCallbackMethodCreateParticipant> =
  s.enumOf<StatusCallbackMethodCreateParticipant>(StatusCallbackMethodCreateParticipant);

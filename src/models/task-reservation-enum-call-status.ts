import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const TaskReservationEnumCallStatus = {
  Initiated: "initiated",
  Ringing: "ringing",
  Answered: "answered",
  Completed: "completed",
} as const;
export type TaskReservationEnumCallStatus =
  | (typeof TaskReservationEnumCallStatus)[keyof typeof TaskReservationEnumCallStatus]
  | (string & {});

export const taskReservationEnumCallStatusSchema: EnumSchema<TaskReservationEnumCallStatus> =
  s.enumOf<TaskReservationEnumCallStatus>(TaskReservationEnumCallStatus);

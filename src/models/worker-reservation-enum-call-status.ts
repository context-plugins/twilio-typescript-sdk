import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const WorkerReservationEnumCallStatus = {
  Initiated: "initiated",
  Ringing: "ringing",
  Answered: "answered",
  Completed: "completed",
} as const;
export type WorkerReservationEnumCallStatus =
  | (typeof WorkerReservationEnumCallStatus)[keyof typeof WorkerReservationEnumCallStatus]
  | (string & {});

export const workerReservationEnumCallStatusSchema: EnumSchema<WorkerReservationEnumCallStatus> =
  s.enumOf<WorkerReservationEnumCallStatus>(WorkerReservationEnumCallStatus);

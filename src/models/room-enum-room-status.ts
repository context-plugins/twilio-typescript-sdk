import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const RoomEnumRoomStatus = {
  InProgress: "in-progress",
  Completed: "completed",
  Failed: "failed",
} as const;
export type RoomEnumRoomStatus = (typeof RoomEnumRoomStatus)[keyof typeof RoomEnumRoomStatus] | (string & {});

export const roomEnumRoomStatusSchema: EnumSchema<RoomEnumRoomStatus> =
  s.enumOf<RoomEnumRoomStatus>(RoomEnumRoomStatus);

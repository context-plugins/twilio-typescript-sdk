import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SyncMapItemEnumQueryResultOrder = {
  Asc: "asc",
  Desc: "desc",
} as const;
export type SyncMapItemEnumQueryResultOrder =
  | (typeof SyncMapItemEnumQueryResultOrder)[keyof typeof SyncMapItemEnumQueryResultOrder]
  | (string & {});

export const syncMapItemEnumQueryResultOrderSchema: EnumSchema<SyncMapItemEnumQueryResultOrder> =
  s.enumOf<SyncMapItemEnumQueryResultOrder>(SyncMapItemEnumQueryResultOrder);

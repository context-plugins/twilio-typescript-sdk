import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SyncListItemEnumQueryResultOrder = {
  Asc: "asc",
  Desc: "desc",
} as const;
export type SyncListItemEnumQueryResultOrder =
  | (typeof SyncListItemEnumQueryResultOrder)[keyof typeof SyncListItemEnumQueryResultOrder]
  | (string & {});

export const syncListItemEnumQueryResultOrderSchema: EnumSchema<SyncListItemEnumQueryResultOrder> =
  s.enumOf<SyncListItemEnumQueryResultOrder>(SyncListItemEnumQueryResultOrder);

import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusListConversationByAccount = {
  Active: "ACTIVE",
  Inactive: "INACTIVE",
  Closed: "CLOSED",
} as const;
export type StatusListConversationByAccount =
  | (typeof StatusListConversationByAccount)[keyof typeof StatusListConversationByAccount]
  | (string & {});

export const statusListConversationByAccountSchema: EnumSchema<StatusListConversationByAccount> =
  s.enumOf<StatusListConversationByAccount>(StatusListConversationByAccount);

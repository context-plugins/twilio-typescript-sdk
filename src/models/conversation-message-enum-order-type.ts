import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ConversationMessageEnumOrderType = {
  Asc: "asc",
  Desc: "desc",
} as const;
export type ConversationMessageEnumOrderType =
  | (typeof ConversationMessageEnumOrderType)[keyof typeof ConversationMessageEnumOrderType]
  | (string & {});

export const conversationMessageEnumOrderTypeSchema: EnumSchema<ConversationMessageEnumOrderType> =
  s.enumOf<ConversationMessageEnumOrderType>(ConversationMessageEnumOrderType);

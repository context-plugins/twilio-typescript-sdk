import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ServiceConversationMessageEnumOrderType = {
  Asc: "asc",
  Desc: "desc",
} as const;
export type ServiceConversationMessageEnumOrderType =
  | (typeof ServiceConversationMessageEnumOrderType)[keyof typeof ServiceConversationMessageEnumOrderType]
  | (string & {});

export const serviceConversationMessageEnumOrderTypeSchema: EnumSchema<ServiceConversationMessageEnumOrderType> =
  s.enumOf<ServiceConversationMessageEnumOrderType>(ServiceConversationMessageEnumOrderType);

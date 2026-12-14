import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const InsightsConversationalAiEnumSortDirection = {
  Asc: "asc",
  Desc: "desc",
} as const;
export type InsightsConversationalAiEnumSortDirection =
  | (typeof InsightsConversationalAiEnumSortDirection)[keyof typeof InsightsConversationalAiEnumSortDirection]
  | (string & {});

export const insightsConversationalAiEnumSortDirectionSchema: EnumSchema<InsightsConversationalAiEnumSortDirection> =
  s.enumOf<InsightsConversationalAiEnumSortDirection>(InsightsConversationalAiEnumSortDirection);

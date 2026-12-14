import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Flow. Can be: `draft` or `published`. */
export const FlowValidateEnumStatus = {
  Draft: "draft",
  Published: "published",
} as const;
export type FlowValidateEnumStatus =
  | (typeof FlowValidateEnumStatus)[keyof typeof FlowValidateEnumStatus]
  | (string & {});

export const flowValidateEnumStatusSchema: EnumSchema<FlowValidateEnumStatus> =
  s.enumOf<FlowValidateEnumStatus>(FlowValidateEnumStatus);

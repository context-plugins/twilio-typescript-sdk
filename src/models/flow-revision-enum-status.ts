import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Flow. Can be: `draft` or `published`. */
export const FlowRevisionEnumStatus = {
  Draft: "draft",
  Published: "published",
} as const;
export type FlowRevisionEnumStatus =
  | (typeof FlowRevisionEnumStatus)[keyof typeof FlowRevisionEnumStatus]
  | (string & {});

export const flowRevisionEnumStatusSchema: EnumSchema<FlowRevisionEnumStatus> =
  s.enumOf<FlowRevisionEnumStatus>(FlowRevisionEnumStatus);

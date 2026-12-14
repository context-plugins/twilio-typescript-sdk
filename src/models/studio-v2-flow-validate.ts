import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StudioV2FlowValidate = {
  /** Boolean if the flow definition is valid. */
  valid?: boolean | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const studioV2FlowValidateSchema: Schema<StudioV2FlowValidate> = s.object<StudioV2FlowValidate>(
  {
    valid: s.optionalNullable(s.boolean()),
  },
  { additionalProperties: s.json() },
);

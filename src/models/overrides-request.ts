import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lineTypeSchema, type LineType } from "./line-type.js";

export type OverridesRequest = {
  /** The new line type to override the original line type */
  lineType?: LineType;
  /** The reason for the override */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const overridesRequestSchema: Schema<OverridesRequest> = s.object<OverridesRequest>(
  {
    lineType: s.optional(s.lazy(() => lineTypeSchema)),
    reason: s.optional(s.string()),
    _keysMap: {
      lineType: "line_type",
    },
  },
  { additionalProperties: s.json() },
);

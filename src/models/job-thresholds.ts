import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobThresholds = {
  error?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const jobThresholdsSchema: Schema<JobThresholds> = s.object<JobThresholds>(
  {
    error: s.optionalNullable(s.float64()),
  },
  { additionalProperties: s.json() },
);

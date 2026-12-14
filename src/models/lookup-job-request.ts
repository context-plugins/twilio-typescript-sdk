import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { jobThresholdsSchema, type JobThresholds } from "./job-thresholds.js";

export type LookupJobRequest = {
  friendlyName?: string | null;
  description?: string | null;
  thresholds?: JobThresholds;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lookupJobRequestSchema: Schema<LookupJobRequest> = s.object<LookupJobRequest>(
  {
    friendlyName: s.optionalNullable(s.string()),
    description: s.optionalNullable(s.string()),
    thresholds: s.optional(s.lazy(() => jobThresholdsSchema)),
    _keysMap: {
      friendlyName: "friendly_name",
    },
  },
  { additionalProperties: s.json() },
);

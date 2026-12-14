import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type JobResult = {
  fileUrl?: string | null;
  totalCount?: number;
  processedCount?: number;
  successCount?: number;
  errorCount?: number;
  details?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const jobResultProperties: s.Shape<JobResult> = {
  fileUrl: s.optionalNullable(s.string()),
  totalCount: s.optional(s.int()),
  processedCount: s.optional(s.int()),
  successCount: s.optional(s.int()),
  errorCount: s.optional(s.int()),
  details: s.optionalNullable(s.string()),
  _keysMap: {
    fileUrl: "file_url",
    totalCount: "total_count",
    processedCount: "processed_count",
    successCount: "success_count",
    errorCount: "error_count",
  },
};

export const jobResultInternalSchema: Schema<JobResult> = s.object<JobResult>(jobResultProperties, {
  additionalProperties: s.json(),
});

export const jobResultSchema: Schema<JobResult> = s.lazySchema(() =>
  s.object<JobResult>(
    {
      ...jobResultProperties,
      fileUrl: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

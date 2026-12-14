import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  paginationMetaTwilioInsightsSchema,
  type PaginationMetaTwilioInsights,
} from "./pagination-meta-twilio-insights.js";

export type InsightsQueryResponse = {
  /** Indicates the business domain the query was executed against */
  domain?: string;
  /**
   * Array of result objects containing the query results. Each object contains properties matching
   * the requested measures and dimensions.
   */
  items?: unknown[];
  /**
   * Pagination metadata containing navigation tokens and result information, this schema should
   * according to convention be added to the response payload's 'meta' attribute
   */
  meta?: PaginationMetaTwilioInsights;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const insightsQueryResponseSchema: Schema<InsightsQueryResponse> = s.object<InsightsQueryResponse>(
  {
    domain: s.optional(s.string()),
    items: s.optional(s.array(s.unknown())),
    meta: s.optional(s.lazy(() => paginationMetaTwilioInsightsSchema)),
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rateLimitResponseSchema, type RateLimitResponse } from "./rate-limit-response.js";

export type RateLimitListResponse = {
  rateLimits?: RateLimitResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rateLimitListResponseSchema: Schema<RateLimitListResponse> = s.object<RateLimitListResponse>(
  {
    rateLimits: s.optional(s.array(s.lazy(() => rateLimitResponseSchema))),
    _keysMap: {
      rateLimits: "rate_limits",
    },
  },
  { additionalProperties: s.json() },
);

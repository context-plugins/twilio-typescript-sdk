import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  verifyV2ServiceRateLimitInternalSchema,
  verifyV2ServiceRateLimitSchema,
  type VerifyV2ServiceRateLimit,
} from "./verify-v2-service-rate-limit.js";

export type ListRateLimitResponse = {
  rateLimits?: VerifyV2ServiceRateLimit[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listRateLimitResponseProperties: s.Shape<ListRateLimitResponse> = {
  rateLimits: s.optional(s.array(s.lazy(() => verifyV2ServiceRateLimitInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    rateLimits: "rate_limits",
  },
};

export const listRateLimitResponseInternalSchema: Schema<ListRateLimitResponse> =
  s.object<ListRateLimitResponse>(listRateLimitResponseProperties, { additionalProperties: s.json() });

export const listRateLimitResponseSchema: Schema<ListRateLimitResponse> = s.lazySchema(() =>
  s.object<ListRateLimitResponse>(
    {
      ...listRateLimitResponseProperties,
      rateLimits: s.optional(s.array(s.lazy(() => verifyV2ServiceRateLimitSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

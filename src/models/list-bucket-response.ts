import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  verifyV2ServiceRateLimitBucketInternalSchema,
  verifyV2ServiceRateLimitBucketSchema,
  type VerifyV2ServiceRateLimitBucket,
} from "./verify-v2-service-rate-limit-bucket.js";

export type ListBucketResponse = {
  buckets?: VerifyV2ServiceRateLimitBucket[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listBucketResponseProperties: s.Shape<ListBucketResponse> = {
  buckets: s.optional(s.array(s.lazy(() => verifyV2ServiceRateLimitBucketInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listBucketResponseInternalSchema: Schema<ListBucketResponse> = s.object<ListBucketResponse>(
  listBucketResponseProperties,
  { additionalProperties: s.json() },
);

export const listBucketResponseSchema: Schema<ListBucketResponse> = s.lazySchema(() =>
  s.object<ListBucketResponse>(
    {
      ...listBucketResponseProperties,
      buckets: s.optional(s.array(s.lazy(() => verifyV2ServiceRateLimitBucketSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

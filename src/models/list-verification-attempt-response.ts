import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  verifyV2VerificationAttemptInternalSchema,
  verifyV2VerificationAttemptSchema,
  type VerifyV2VerificationAttempt,
} from "./verify-v2-verification-attempt.js";

export type ListVerificationAttemptResponse = {
  attempts?: VerifyV2VerificationAttempt[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listVerificationAttemptResponseProperties: s.Shape<ListVerificationAttemptResponse> = {
  attempts: s.optional(s.array(s.lazy(() => verifyV2VerificationAttemptInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listVerificationAttemptResponseInternalSchema: Schema<ListVerificationAttemptResponse> =
  s.object<ListVerificationAttemptResponse>(listVerificationAttemptResponseProperties, {
    additionalProperties: s.json(),
  });

export const listVerificationAttemptResponseSchema: Schema<ListVerificationAttemptResponse> = s.lazySchema(
  () =>
    s.object<ListVerificationAttemptResponse>(
      {
        ...listVerificationAttemptResponseProperties,
        attempts: s.optional(s.array(s.lazy(() => verifyV2VerificationAttemptSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
);

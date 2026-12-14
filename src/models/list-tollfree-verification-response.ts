import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messagingV1TollfreeVerificationInternalSchema,
  messagingV1TollfreeVerificationSchema,
  type MessagingV1TollfreeVerification,
} from "./messaging-v1-tollfree-verification.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListTollfreeVerificationResponse = {
  verifications?: MessagingV1TollfreeVerification[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTollfreeVerificationResponseProperties: s.Shape<ListTollfreeVerificationResponse> = {
  verifications: s.optional(s.array(s.lazy(() => messagingV1TollfreeVerificationInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listTollfreeVerificationResponseInternalSchema: Schema<ListTollfreeVerificationResponse> =
  s.object<ListTollfreeVerificationResponse>(listTollfreeVerificationResponseProperties, {
    additionalProperties: s.json(),
  });

export const listTollfreeVerificationResponseSchema: Schema<ListTollfreeVerificationResponse> = s.lazySchema(
  () =>
    s.object<ListTollfreeVerificationResponse>(
      {
        ...listTollfreeVerificationResponseProperties,
        verifications: s.optional(s.array(s.lazy(() => messagingV1TollfreeVerificationSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
);

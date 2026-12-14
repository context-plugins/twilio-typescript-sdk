import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  verifyV2ServiceEntityChallengeInternalSchema,
  verifyV2ServiceEntityChallengeSchema,
  type VerifyV2ServiceEntityChallenge,
} from "./verify-v2-service-entity-challenge.js";

export type ListChallengeResponse = {
  challenges?: VerifyV2ServiceEntityChallenge[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listChallengeResponseProperties: s.Shape<ListChallengeResponse> = {
  challenges: s.optional(s.array(s.lazy(() => verifyV2ServiceEntityChallengeInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listChallengeResponseInternalSchema: Schema<ListChallengeResponse> =
  s.object<ListChallengeResponse>(listChallengeResponseProperties, { additionalProperties: s.json() });

export const listChallengeResponseSchema: Schema<ListChallengeResponse> = s.lazySchema(() =>
  s.object<ListChallengeResponse>(
    {
      ...listChallengeResponseProperties,
      challenges: s.optional(s.array(s.lazy(() => verifyV2ServiceEntityChallengeSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

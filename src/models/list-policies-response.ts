import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  trusthubV1PoliciesInternalSchema,
  trusthubV1PoliciesSchema,
  type TrusthubV1Policies,
} from "./trusthub-v1-policies.js";

export type ListPoliciesResponse = {
  results?: TrusthubV1Policies[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPoliciesResponseProperties: s.Shape<ListPoliciesResponse> = {
  results: s.optional(s.array(s.lazy(() => trusthubV1PoliciesInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listPoliciesResponseInternalSchema: Schema<ListPoliciesResponse> =
  s.object<ListPoliciesResponse>(listPoliciesResponseProperties, { additionalProperties: s.json() });

export const listPoliciesResponseSchema: Schema<ListPoliciesResponse> = s.lazySchema(() =>
  s.object<ListPoliciesResponse>(
    {
      ...listPoliciesResponseProperties,
      results: s.optional(s.array(s.lazy(() => trusthubV1PoliciesSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

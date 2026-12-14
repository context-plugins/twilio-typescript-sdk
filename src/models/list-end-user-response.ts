import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  numbersV2RegulatoryComplianceEndUserInternalSchema,
  numbersV2RegulatoryComplianceEndUserSchema,
  type NumbersV2RegulatoryComplianceEndUser,
} from "./numbers-v2-regulatory-compliance-end-user.js";

export type ListEndUserResponse = {
  results?: NumbersV2RegulatoryComplianceEndUser[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listEndUserResponseProperties: s.Shape<ListEndUserResponse> = {
  results: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceEndUserInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listEndUserResponseInternalSchema: Schema<ListEndUserResponse> = s.object<ListEndUserResponse>(
  listEndUserResponseProperties,
  { additionalProperties: s.json() },
);

export const listEndUserResponseSchema: Schema<ListEndUserResponse> = s.lazySchema(() =>
  s.object<ListEndUserResponse>(
    {
      ...listEndUserResponseProperties,
      results: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceEndUserSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

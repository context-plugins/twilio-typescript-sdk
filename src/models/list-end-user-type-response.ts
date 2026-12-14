import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  numbersV2RegulatoryComplianceEndUserTypeInternalSchema,
  numbersV2RegulatoryComplianceEndUserTypeSchema,
  type NumbersV2RegulatoryComplianceEndUserType,
} from "./numbers-v2-regulatory-compliance-end-user-type.js";

export type ListEndUserTypeResponse = {
  endUserTypes?: NumbersV2RegulatoryComplianceEndUserType[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listEndUserTypeResponseProperties: s.Shape<ListEndUserTypeResponse> = {
  endUserTypes: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceEndUserTypeInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    endUserTypes: "end_user_types",
  },
};

export const listEndUserTypeResponseInternalSchema: Schema<ListEndUserTypeResponse> =
  s.object<ListEndUserTypeResponse>(listEndUserTypeResponseProperties, { additionalProperties: s.json() });

export const listEndUserTypeResponseSchema: Schema<ListEndUserTypeResponse> = s.lazySchema(() =>
  s.object<ListEndUserTypeResponse>(
    {
      ...listEndUserTypeResponseProperties,
      endUserTypes: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceEndUserTypeSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

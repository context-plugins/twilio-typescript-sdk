import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  numbersV2RegulatoryComplianceBundleItemAssignmentInternalSchema,
  numbersV2RegulatoryComplianceBundleItemAssignmentSchema,
  type NumbersV2RegulatoryComplianceBundleItemAssignment,
} from "./numbers-v2-regulatory-compliance-bundle-item-assignment.js";

export type ListItemAssignmentResponse = {
  results?: NumbersV2RegulatoryComplianceBundleItemAssignment[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listItemAssignmentResponseProperties: s.Shape<ListItemAssignmentResponse> = {
  results: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceBundleItemAssignmentInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listItemAssignmentResponseInternalSchema: Schema<ListItemAssignmentResponse> =
  s.object<ListItemAssignmentResponse>(listItemAssignmentResponseProperties, {
    additionalProperties: s.json(),
  });

export const listItemAssignmentResponseSchema: Schema<ListItemAssignmentResponse> = s.lazySchema(() =>
  s.object<ListItemAssignmentResponse>(
    {
      ...listItemAssignmentResponseProperties,
      results: s.optional(s.array(s.lazy(() => numbersV2RegulatoryComplianceBundleItemAssignmentSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

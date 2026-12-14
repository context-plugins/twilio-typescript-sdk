import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  contentV1ContentAndApprovalsInternalSchema,
  contentV1ContentAndApprovalsSchema,
  type ContentV1ContentAndApprovals,
} from "./content-v1-content-and-approvals.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListContentAndApprovalsResponse = {
  contents?: ContentV1ContentAndApprovals[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listContentAndApprovalsResponseProperties: s.Shape<ListContentAndApprovalsResponse> = {
  contents: s.optional(s.array(s.lazy(() => contentV1ContentAndApprovalsInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listContentAndApprovalsResponseInternalSchema: Schema<ListContentAndApprovalsResponse> =
  s.object<ListContentAndApprovalsResponse>(listContentAndApprovalsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listContentAndApprovalsResponseSchema: Schema<ListContentAndApprovalsResponse> = s.lazySchema(
  () =>
    s.object<ListContentAndApprovalsResponse>(
      {
        ...listContentAndApprovalsResponseProperties,
        contents: s.optional(s.array(s.lazy(() => contentV1ContentAndApprovalsSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
);

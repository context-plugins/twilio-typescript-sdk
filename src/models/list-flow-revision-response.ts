import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  studioV2FlowFlowRevisionInternalSchema,
  studioV2FlowFlowRevisionSchema,
  type StudioV2FlowFlowRevision,
} from "./studio-v2-flow-flow-revision.js";

export type ListFlowRevisionResponse = {
  revisions?: StudioV2FlowFlowRevision[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listFlowRevisionResponseProperties: s.Shape<ListFlowRevisionResponse> = {
  revisions: s.optional(s.array(s.lazy(() => studioV2FlowFlowRevisionInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listFlowRevisionResponseInternalSchema: Schema<ListFlowRevisionResponse> =
  s.object<ListFlowRevisionResponse>(listFlowRevisionResponseProperties, { additionalProperties: s.json() });

export const listFlowRevisionResponseSchema: Schema<ListFlowRevisionResponse> = s.lazySchema(() =>
  s.object<ListFlowRevisionResponse>(
    {
      ...listFlowRevisionResponseProperties,
      revisions: s.optional(s.array(s.lazy(() => studioV2FlowFlowRevisionSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

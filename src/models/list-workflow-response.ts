import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  taskrouterV1WorkspaceWorkflowInternalSchema,
  taskrouterV1WorkspaceWorkflowSchema,
  type TaskrouterV1WorkspaceWorkflow,
} from "./taskrouter-v1-workspace-workflow.js";

export type ListWorkflowResponse = {
  workflows?: TaskrouterV1WorkspaceWorkflow[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listWorkflowResponseProperties: s.Shape<ListWorkflowResponse> = {
  workflows: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceWorkflowInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listWorkflowResponseInternalSchema: Schema<ListWorkflowResponse> =
  s.object<ListWorkflowResponse>(listWorkflowResponseProperties, { additionalProperties: s.json() });

export const listWorkflowResponseSchema: Schema<ListWorkflowResponse> = s.lazySchema(() =>
  s.object<ListWorkflowResponse>(
    {
      ...listWorkflowResponseProperties,
      workflows: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceWorkflowSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

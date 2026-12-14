import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  taskrouterV1WorkspaceInternalSchema,
  taskrouterV1WorkspaceSchema,
  type TaskrouterV1Workspace,
} from "./taskrouter-v1-workspace.js";

export type ListWorkspaceResponse = {
  workspaces?: TaskrouterV1Workspace[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listWorkspaceResponseProperties: s.Shape<ListWorkspaceResponse> = {
  workspaces: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listWorkspaceResponseInternalSchema: Schema<ListWorkspaceResponse> =
  s.object<ListWorkspaceResponse>(listWorkspaceResponseProperties, { additionalProperties: s.json() });

export const listWorkspaceResponseSchema: Schema<ListWorkspaceResponse> = s.lazySchema(() =>
  s.object<ListWorkspaceResponse>(
    {
      ...listWorkspaceResponseProperties,
      workspaces: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

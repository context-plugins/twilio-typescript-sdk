import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  taskrouterV1WorkspaceTaskInternalSchema,
  taskrouterV1WorkspaceTaskSchema,
  type TaskrouterV1WorkspaceTask,
} from "./taskrouter-v1-workspace-task.js";

export type ListTaskResponse = {
  tasks?: TaskrouterV1WorkspaceTask[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTaskResponseProperties: s.Shape<ListTaskResponse> = {
  tasks: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceTaskInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listTaskResponseInternalSchema: Schema<ListTaskResponse> = s.object<ListTaskResponse>(
  listTaskResponseProperties,
  { additionalProperties: s.json() },
);

export const listTaskResponseSchema: Schema<ListTaskResponse> = s.lazySchema(() =>
  s.object<ListTaskResponse>(
    {
      ...listTaskResponseProperties,
      tasks: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceTaskSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

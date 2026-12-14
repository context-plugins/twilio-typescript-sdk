import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  taskrouterV1WorkspaceTaskQueueInternalSchema,
  taskrouterV1WorkspaceTaskQueueSchema,
  type TaskrouterV1WorkspaceTaskQueue,
} from "./taskrouter-v1-workspace-task-queue.js";

export type ListTaskQueueResponse = {
  taskQueues?: TaskrouterV1WorkspaceTaskQueue[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTaskQueueResponseProperties: s.Shape<ListTaskQueueResponse> = {
  taskQueues: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceTaskQueueInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    taskQueues: "task_queues",
  },
};

export const listTaskQueueResponseInternalSchema: Schema<ListTaskQueueResponse> =
  s.object<ListTaskQueueResponse>(listTaskQueueResponseProperties, { additionalProperties: s.json() });

export const listTaskQueueResponseSchema: Schema<ListTaskQueueResponse> = s.lazySchema(() =>
  s.object<ListTaskQueueResponse>(
    {
      ...listTaskQueueResponseProperties,
      taskQueues: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceTaskQueueSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

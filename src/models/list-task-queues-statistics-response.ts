import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  taskrouterV1WorkspaceTaskQueueTaskQueuesStatisticsInternalSchema,
  taskrouterV1WorkspaceTaskQueueTaskQueuesStatisticsSchema,
  type TaskrouterV1WorkspaceTaskQueueTaskQueuesStatistics,
} from "./taskrouter-v1-workspace-task-queue-task-queues-statistics.js";

export type ListTaskQueuesStatisticsResponse = {
  taskQueuesStatistics?: TaskrouterV1WorkspaceTaskQueueTaskQueuesStatistics[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTaskQueuesStatisticsResponseProperties: s.Shape<ListTaskQueuesStatisticsResponse> = {
  taskQueuesStatistics: s.optional(
    s.array(s.lazy(() => taskrouterV1WorkspaceTaskQueueTaskQueuesStatisticsInternalSchema)),
  ),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    taskQueuesStatistics: "task_queues_statistics",
  },
};

export const listTaskQueuesStatisticsResponseInternalSchema: Schema<ListTaskQueuesStatisticsResponse> =
  s.object<ListTaskQueuesStatisticsResponse>(listTaskQueuesStatisticsResponseProperties, {
    additionalProperties: s.json(),
  });

export const listTaskQueuesStatisticsResponseSchema: Schema<ListTaskQueuesStatisticsResponse> = s.lazySchema(
  () =>
    s.object<ListTaskQueuesStatisticsResponse>(
      {
        ...listTaskQueuesStatisticsResponseProperties,
        taskQueuesStatistics: s.optional(
          s.array(s.lazy(() => taskrouterV1WorkspaceTaskQueueTaskQueuesStatisticsSchema)),
        ),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
);

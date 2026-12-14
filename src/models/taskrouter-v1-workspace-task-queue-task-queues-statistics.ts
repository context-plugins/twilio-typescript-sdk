import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskrouterV1WorkspaceTaskQueueTaskQueuesStatistics = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the
   * TaskQueue resource.
   */
  accountSid?: string | null;
  /** An object that contains the cumulative statistics for the TaskQueues. */
  cumulative?: unknown;
  /** An object that contains the real-time statistics for the TaskQueues. */
  realtime?: unknown;
  /** The SID of the TaskQueue from which these statistics were calculated. */
  taskQueueSid?: string | null;
  /** The SID of the Workspace that contains the TaskQueues. */
  workspaceSid?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const taskrouterV1WorkspaceTaskQueueTaskQueuesStatisticsProperties: s.Shape<TaskrouterV1WorkspaceTaskQueueTaskQueuesStatistics> =
  {
    accountSid: s.optionalNullable(s.string()),
    cumulative: s.optional(s.unknown()),
    realtime: s.optional(s.unknown()),
    taskQueueSid: s.optionalNullable(s.string()),
    workspaceSid: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      taskQueueSid: "task_queue_sid",
      workspaceSid: "workspace_sid",
    },
  };

export const taskrouterV1WorkspaceTaskQueueTaskQueuesStatisticsInternalSchema: Schema<TaskrouterV1WorkspaceTaskQueueTaskQueuesStatistics> =
  s.object<TaskrouterV1WorkspaceTaskQueueTaskQueuesStatistics>(
    taskrouterV1WorkspaceTaskQueueTaskQueuesStatisticsProperties,
    { additionalProperties: s.json() },
  );

export const taskrouterV1WorkspaceTaskQueueTaskQueuesStatisticsSchema: Schema<TaskrouterV1WorkspaceTaskQueueTaskQueuesStatistics> =
  s.lazySchema(() =>
    s.object<TaskrouterV1WorkspaceTaskQueueTaskQueuesStatistics>(
      {
        ...taskrouterV1WorkspaceTaskQueueTaskQueuesStatisticsProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        taskQueueSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WQ[0-9a-fA-F]{32}$")),
        ),
        workspaceSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WS[0-9a-fA-F]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

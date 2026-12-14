import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskrouterV1WorkspaceWorkflowWorkflowRealTimeStatistics = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Workflow
   * resource.
   */
  accountSid?: string | null;
  /** The age of the longest waiting Task. @default 0 */
  longestTaskWaitingAge?: number;
  /** The SID of the longest waiting Task. */
  longestTaskWaitingSid?: string | null;
  /**
   * The number of Tasks by priority. For example: `{"0": "10", "99": "5"}` shows 10 Tasks at
   * priority 0 and 5 at priority 99.
   */
  tasksByPriority?: unknown;
  /**
   * The number of Tasks by their current status. For example: `{"pending": "1", "reserved": "3",
   * "assigned": "2", "completed": "5"}`.
   */
  tasksByStatus?: unknown;
  /** The total number of Tasks. @default 0 */
  totalTasks?: number;
  /**
   * Returns the list of Tasks that are being controlled by the Workflow with the specified SID
   * value.
   */
  workflowSid?: string | null;
  /** The SID of the Workspace that contains the Workflow. */
  workspaceSid?: string | null;
  /** The absolute URL of the Workflow statistics resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const taskrouterV1WorkspaceWorkflowWorkflowRealTimeStatisticsProperties: s.Shape<TaskrouterV1WorkspaceWorkflowWorkflowRealTimeStatistics> =
  {
    accountSid: s.optionalNullable(s.string()),
    longestTaskWaitingAge: s.defaulted(s.int(), 0),
    longestTaskWaitingSid: s.optionalNullable(s.string()),
    tasksByPriority: s.optional(s.unknown()),
    tasksByStatus: s.optional(s.unknown()),
    totalTasks: s.defaulted(s.int(), 0),
    workflowSid: s.optionalNullable(s.string()),
    workspaceSid: s.optionalNullable(s.string()),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      longestTaskWaitingAge: "longest_task_waiting_age",
      longestTaskWaitingSid: "longest_task_waiting_sid",
      tasksByPriority: "tasks_by_priority",
      tasksByStatus: "tasks_by_status",
      totalTasks: "total_tasks",
      workflowSid: "workflow_sid",
      workspaceSid: "workspace_sid",
    },
  };

export const taskrouterV1WorkspaceWorkflowWorkflowRealTimeStatisticsInternalSchema: Schema<TaskrouterV1WorkspaceWorkflowWorkflowRealTimeStatistics> =
  s.object<TaskrouterV1WorkspaceWorkflowWorkflowRealTimeStatistics>(
    taskrouterV1WorkspaceWorkflowWorkflowRealTimeStatisticsProperties,
    { additionalProperties: s.json() },
  );

export const taskrouterV1WorkspaceWorkflowWorkflowRealTimeStatisticsSchema: Schema<TaskrouterV1WorkspaceWorkflowWorkflowRealTimeStatistics> =
  s.lazySchema(() =>
    s.object<TaskrouterV1WorkspaceWorkflowWorkflowRealTimeStatistics>(
      {
        ...taskrouterV1WorkspaceWorkflowWorkflowRealTimeStatisticsProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        longestTaskWaitingSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WT[0-9a-fA-F]{32}$")),
        ),
        workflowSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WW[0-9a-fA-F]{32}$")),
        ),
        workspaceSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WS[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

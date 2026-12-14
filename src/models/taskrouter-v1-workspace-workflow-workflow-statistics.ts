import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskrouterV1WorkspaceWorkflowWorkflowStatistics = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Workflow
   * resource.
   */
  accountSid?: string | null;
  /** An object that contains the cumulative statistics for the Workflow. */
  cumulative?: unknown;
  /** An object that contains the real-time statistics for the Workflow. */
  realtime?: unknown;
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

const taskrouterV1WorkspaceWorkflowWorkflowStatisticsProperties: s.Shape<TaskrouterV1WorkspaceWorkflowWorkflowStatistics> =
  {
    accountSid: s.optionalNullable(s.string()),
    cumulative: s.optional(s.unknown()),
    realtime: s.optional(s.unknown()),
    workflowSid: s.optionalNullable(s.string()),
    workspaceSid: s.optionalNullable(s.string()),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      workflowSid: "workflow_sid",
      workspaceSid: "workspace_sid",
    },
  };

export const taskrouterV1WorkspaceWorkflowWorkflowStatisticsInternalSchema: Schema<TaskrouterV1WorkspaceWorkflowWorkflowStatistics> =
  s.object<TaskrouterV1WorkspaceWorkflowWorkflowStatistics>(
    taskrouterV1WorkspaceWorkflowWorkflowStatisticsProperties,
    { additionalProperties: s.json() },
  );

export const taskrouterV1WorkspaceWorkflowWorkflowStatisticsSchema: Schema<TaskrouterV1WorkspaceWorkflowWorkflowStatistics> =
  s.lazySchema(() =>
    s.object<TaskrouterV1WorkspaceWorkflowWorkflowStatistics>(
      {
        ...taskrouterV1WorkspaceWorkflowWorkflowStatisticsProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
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

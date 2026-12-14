import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskrouterV1WorkspaceWorkerWorkersRealTimeStatistics = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Worker
   * resource.
   */
  accountSid?: string | null;
  /** The number of current Workers by Activity. */
  activityStatistics?: unknown[] | null;
  /** The total number of Workers. @default 0 */
  totalWorkers?: number;
  /** The SID of the Workspace that contains the Workers. */
  workspaceSid?: string | null;
  /** The absolute URL of the Workers statistics resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const taskrouterV1WorkspaceWorkerWorkersRealTimeStatisticsProperties: s.Shape<TaskrouterV1WorkspaceWorkerWorkersRealTimeStatistics> =
  {
    accountSid: s.optionalNullable(s.string()),
    activityStatistics: s.optionalNullable(s.array(s.unknown())),
    totalWorkers: s.defaulted(s.int(), 0),
    workspaceSid: s.optionalNullable(s.string()),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      activityStatistics: "activity_statistics",
      totalWorkers: "total_workers",
      workspaceSid: "workspace_sid",
    },
  };

export const taskrouterV1WorkspaceWorkerWorkersRealTimeStatisticsInternalSchema: Schema<TaskrouterV1WorkspaceWorkerWorkersRealTimeStatistics> =
  s.object<TaskrouterV1WorkspaceWorkerWorkersRealTimeStatistics>(
    taskrouterV1WorkspaceWorkerWorkersRealTimeStatisticsProperties,
    { additionalProperties: s.json() },
  );

export const taskrouterV1WorkspaceWorkerWorkersRealTimeStatisticsSchema: Schema<TaskrouterV1WorkspaceWorkerWorkersRealTimeStatistics> =
  s.lazySchema(() =>
    s.object<TaskrouterV1WorkspaceWorkerWorkersRealTimeStatistics>(
      {
        ...taskrouterV1WorkspaceWorkerWorkersRealTimeStatisticsProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        workspaceSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WS[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

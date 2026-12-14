import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskrouterV1WorkspaceWorkerWorkerInstanceStatistics = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Worker
   * resource.
   */
  accountSid?: string | null;
  /** An object that contains the cumulative statistics for the Worker. */
  cumulative?: unknown;
  /** The SID of the Worker that contains the WorkerChannel. */
  workerSid?: string | null;
  /** The SID of the Workspace that contains the WorkerChannel. */
  workspaceSid?: string | null;
  /** The absolute URL of the WorkerChannel statistics resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const taskrouterV1WorkspaceWorkerWorkerInstanceStatisticsProperties: s.Shape<TaskrouterV1WorkspaceWorkerWorkerInstanceStatistics> =
  {
    accountSid: s.optionalNullable(s.string()),
    cumulative: s.optional(s.unknown()),
    workerSid: s.optionalNullable(s.string()),
    workspaceSid: s.optionalNullable(s.string()),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      workerSid: "worker_sid",
      workspaceSid: "workspace_sid",
    },
  };

export const taskrouterV1WorkspaceWorkerWorkerInstanceStatisticsInternalSchema: Schema<TaskrouterV1WorkspaceWorkerWorkerInstanceStatistics> =
  s.object<TaskrouterV1WorkspaceWorkerWorkerInstanceStatistics>(
    taskrouterV1WorkspaceWorkerWorkerInstanceStatisticsProperties,
    { additionalProperties: s.json() },
  );

export const taskrouterV1WorkspaceWorkerWorkerInstanceStatisticsSchema: Schema<TaskrouterV1WorkspaceWorkerWorkerInstanceStatistics> =
  s.lazySchema(() =>
    s.object<TaskrouterV1WorkspaceWorkerWorkerInstanceStatistics>(
      {
        ...taskrouterV1WorkspaceWorkerWorkerInstanceStatisticsProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        workerSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WK[0-9a-fA-F]{32}$")),
        ),
        workspaceSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WS[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskrouterV1WorkspaceWorkerWorkerStatistics = {
  /** An object that contains the real-time statistics for the Worker. */
  realtime?: unknown;
  /** An object that contains the cumulative statistics for the Worker. */
  cumulative?: unknown;
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Worker
   * resource.
   */
  accountSid?: string | null;
  /** The SID of the Workspace that contains the Worker. */
  workspaceSid?: string | null;
  /** The absolute URL of the Worker statistics resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const taskrouterV1WorkspaceWorkerWorkerStatisticsProperties: s.Shape<TaskrouterV1WorkspaceWorkerWorkerStatistics> =
  {
    realtime: s.optional(s.unknown()),
    cumulative: s.optional(s.unknown()),
    accountSid: s.optionalNullable(s.string()),
    workspaceSid: s.optionalNullable(s.string()),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      workspaceSid: "workspace_sid",
    },
  };

export const taskrouterV1WorkspaceWorkerWorkerStatisticsInternalSchema: Schema<TaskrouterV1WorkspaceWorkerWorkerStatistics> =
  s.object<TaskrouterV1WorkspaceWorkerWorkerStatistics>(
    taskrouterV1WorkspaceWorkerWorkerStatisticsProperties,
    { additionalProperties: s.json() },
  );

export const taskrouterV1WorkspaceWorkerWorkerStatisticsSchema: Schema<TaskrouterV1WorkspaceWorkerWorkerStatistics> =
  s.lazySchema(() =>
    s.object<TaskrouterV1WorkspaceWorkerWorkerStatistics>(
      {
        ...taskrouterV1WorkspaceWorkerWorkerStatisticsProperties,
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

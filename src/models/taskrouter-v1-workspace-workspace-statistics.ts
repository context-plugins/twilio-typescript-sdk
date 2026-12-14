import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TaskrouterV1WorkspaceWorkspaceStatistics = {
  /** An object that contains the real-time statistics for the Workspace. */
  realtime?: unknown;
  /** An object that contains the cumulative statistics for the Workspace. */
  cumulative?: unknown;
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the
   * Workspace resource.
   */
  accountSid?: string | null;
  /** The SID of the Workspace. */
  workspaceSid?: string | null;
  /** The absolute URL of the Workspace statistics resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const taskrouterV1WorkspaceWorkspaceStatisticsProperties: s.Shape<TaskrouterV1WorkspaceWorkspaceStatistics> =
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

export const taskrouterV1WorkspaceWorkspaceStatisticsInternalSchema: Schema<TaskrouterV1WorkspaceWorkspaceStatistics> =
  s.object<TaskrouterV1WorkspaceWorkspaceStatistics>(taskrouterV1WorkspaceWorkspaceStatisticsProperties, {
    additionalProperties: s.json(),
  });

export const taskrouterV1WorkspaceWorkspaceStatisticsSchema: Schema<TaskrouterV1WorkspaceWorkspaceStatistics> =
  s.lazySchema(() =>
    s.object<TaskrouterV1WorkspaceWorkspaceStatistics>(
      {
        ...taskrouterV1WorkspaceWorkspaceStatisticsProperties,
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

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V3InsightsDomainsConversationsMetadata429ErrorFetchMetadata = {
  /** Twilio-specific error code */
  code: number;
  /** A human readable error message */
  message: string;
  /** HTTP response status code */
  httpStatusCode: number;
  /** Whether the error is a user error (true) or a system error (false) */
  userError?: boolean;
  /**
   * A map of parameters related to the error, for example, a `params.twilioErrorCodeUrl` might hold
   * a URL or link to additional information
   */
  params?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v3InsightsDomainsConversationsMetadata429ErrorFetchMetadataSchema: Schema<V3InsightsDomainsConversationsMetadata429ErrorFetchMetadata> =
  s.object<V3InsightsDomainsConversationsMetadata429ErrorFetchMetadata>(
    {
      code: s.int(),
      message: s.string(),
      httpStatusCode: s.int(),
      userError: s.optional(s.boolean()),
      params: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );

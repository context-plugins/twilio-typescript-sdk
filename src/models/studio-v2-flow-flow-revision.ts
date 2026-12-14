import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { flowRevisionEnumStatusSchema, type FlowRevisionEnumStatus } from "./flow-revision-enum-status.js";

export type StudioV2FlowFlowRevision = {
  /** The unique string that we created to identify the Flow resource. */
  sid?: string | null;
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Flow
   * resource.
   */
  accountSid?: string | null;
  /** The SID of the User that created or last updated the Flow. */
  authorSid?: string | null;
  /** The string that you assigned to describe the Flow. */
  friendlyName?: string | null;
  /** JSON representation of flow definition. */
  definition?: unknown;
  /** The status of the Flow. Can be: `draft` or `published`. */
  status?: FlowRevisionEnumStatus;
  /** The latest revision number of the Flow's definition. @default 0 */
  revision?: number;
  /** Description of change made in the revision. */
  commitMessage?: string | null;
  /** Boolean if the flow definition is valid. */
  valid?: boolean | null;
  /** List of error in the flow definition. */
  errors?: unknown[] | null;
  /**
   * The date and time in GMT when the resource was created specified in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateCreated?: Date | null;
  /**
   * The date and time in GMT when the resource was last updated specified in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateUpdated?: Date | null;
  /** The absolute URL of the resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const studioV2FlowFlowRevisionProperties: s.Shape<StudioV2FlowFlowRevision> = {
  sid: s.optionalNullable(s.string()),
  accountSid: s.optionalNullable(s.string()),
  authorSid: s.optionalNullable(s.string()),
  friendlyName: s.optionalNullable(s.string()),
  definition: s.optional(s.unknown()),
  status: s.optional(s.lazy(() => flowRevisionEnumStatusSchema)),
  revision: s.defaulted(s.int(), 0),
  commitMessage: s.optionalNullable(s.string()),
  valid: s.optionalNullable(s.boolean()),
  errors: s.optionalNullable(s.array(s.unknown())),
  dateCreated: s.optionalNullable(s.dateTime()),
  dateUpdated: s.optionalNullable(s.dateTime()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    authorSid: "author_sid",
    friendlyName: "friendly_name",
    commitMessage: "commit_message",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
  },
};

export const studioV2FlowFlowRevisionInternalSchema: Schema<StudioV2FlowFlowRevision> =
  s.object<StudioV2FlowFlowRevision>(studioV2FlowFlowRevisionProperties, { additionalProperties: s.json() });

export const studioV2FlowFlowRevisionSchema: Schema<StudioV2FlowFlowRevision> = s.lazySchema(() =>
  s.object<StudioV2FlowFlowRevision>(
    {
      ...studioV2FlowFlowRevisionProperties,
      sid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
      ),
      accountSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
      authorSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^US[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

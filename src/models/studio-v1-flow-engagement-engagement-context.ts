import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StudioV1FlowEngagementEngagementContext = {
  /** The SID of the Account. */
  accountSid?: string | null;
  /**
   * As your flow executes, we save the state in what's called the Flow Context. Any data in the
   * flow context can be accessed by your widgets as variables, either in configuration fields or in
   * text areas as variable substitution.
   */
  context?: unknown;
  /** The SID of the Engagement. */
  engagementSid?: string | null;
  /** The SID of the Flow. */
  flowSid?: string | null;
  /** The URL of the resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const studioV1FlowEngagementEngagementContextProperties: s.Shape<StudioV1FlowEngagementEngagementContext> = {
  accountSid: s.optionalNullable(s.string()),
  context: s.optional(s.unknown()),
  engagementSid: s.optionalNullable(s.string()),
  flowSid: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    engagementSid: "engagement_sid",
    flowSid: "flow_sid",
  },
};

export const studioV1FlowEngagementEngagementContextInternalSchema: Schema<StudioV1FlowEngagementEngagementContext> =
  s.object<StudioV1FlowEngagementEngagementContext>(studioV1FlowEngagementEngagementContextProperties, {
    additionalProperties: s.json(),
  });

export const studioV1FlowEngagementEngagementContextSchema: Schema<StudioV1FlowEngagementEngagementContext> =
  s.lazySchema(() =>
    s.object<StudioV1FlowEngagementEngagementContext>(
      {
        ...studioV1FlowEngagementEngagementContextProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        engagementSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FN[0-9a-fA-F]{32}$")),
        ),
        flowSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

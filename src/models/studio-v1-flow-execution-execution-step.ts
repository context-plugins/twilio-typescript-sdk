import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StudioV1FlowExecutionExecutionStep = {
  /** The unique string that we created to identify the ExecutionStep resource. */
  sid?: string | null;
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the
   * ExecutionStep resource.
   */
  accountSid?: string | null;
  /** The SID of the Flow. */
  flowSid?: string | null;
  /** The SID of the Step's Execution resource. */
  executionSid?: string | null;
  /**
   * This field shows the Step SID of the Widget in the parent Flow that started the Subflow. If
   * this Step is not part of a Subflow execution, the value is null.
   */
  parentStepSid?: string | null;
  /** The event that caused the Flow to transition to the Step. */
  name?: string | null;
  /**
   * The current state of the Flow's Execution. As a flow executes, we save its state in this
   * context. We save data that your widgets can access as variables in configuration fields or in
   * text areas as variable substitution.
   */
  context?: unknown;
  /** The Widget that preceded the Widget for the Step. */
  transitionedFrom?: string | null;
  /** The Widget that will follow the Widget for the Step. */
  transitionedTo?: string | null;
  /** The type of the widget that was executed. */
  type?: string | null;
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
  /** The URLs of related resources. */
  links?: Record<string, unknown> | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const studioV1FlowExecutionExecutionStepProperties: s.Shape<StudioV1FlowExecutionExecutionStep> = {
  sid: s.optionalNullable(s.string()),
  accountSid: s.optionalNullable(s.string()),
  flowSid: s.optionalNullable(s.string()),
  executionSid: s.optionalNullable(s.string()),
  parentStepSid: s.optionalNullable(s.string()),
  name: s.optionalNullable(s.string()),
  context: s.optional(s.unknown()),
  transitionedFrom: s.optionalNullable(s.string()),
  transitionedTo: s.optionalNullable(s.string()),
  type: s.optionalNullable(s.string()),
  dateCreated: s.optionalNullable(s.dateTime()),
  dateUpdated: s.optionalNullable(s.dateTime()),
  url: s.optionalNullable(s.string()),
  links: s.optionalNullable(s.record(s.string(), s.unknown())),
  _keysMap: {
    accountSid: "account_sid",
    flowSid: "flow_sid",
    executionSid: "execution_sid",
    parentStepSid: "parent_step_sid",
    transitionedFrom: "transitioned_from",
    transitionedTo: "transitioned_to",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
  },
};

export const studioV1FlowExecutionExecutionStepInternalSchema: Schema<StudioV1FlowExecutionExecutionStep> =
  s.object<StudioV1FlowExecutionExecutionStep>(studioV1FlowExecutionExecutionStepProperties, {
    additionalProperties: s.json(),
  });

export const studioV1FlowExecutionExecutionStepSchema: Schema<StudioV1FlowExecutionExecutionStep> =
  s.lazySchema(() =>
    s.object<StudioV1FlowExecutionExecutionStep>(
      {
        ...studioV1FlowExecutionExecutionStepProperties,
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FT[0-9a-fA-F]{32}$")),
        ),
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        flowSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
        ),
        executionSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FN[0-9a-fA-F]{32}$")),
        ),
        parentStepSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FT[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

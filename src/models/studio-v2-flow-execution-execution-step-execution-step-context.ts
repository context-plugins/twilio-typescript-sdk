import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StudioV2FlowExecutionExecutionStepExecutionStepContext = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the
   * ExecutionStepContext resource.
   */
  accountSid?: string | null;
  /**
   * The current state of the Flow's Execution. As a flow executes, we save its state in this
   * context. We save data that your widgets can access as variables in configuration fields or in
   * text areas as variable substitution.
   */
  context?: unknown;
  /** The SID of the context's Execution resource. */
  executionSid?: string | null;
  /** The SID of the Flow. */
  flowSid?: string | null;
  /** The SID of the Step that the context is associated with. */
  stepSid?: string | null;
  /** The absolute URL of the resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const studioV2FlowExecutionExecutionStepExecutionStepContextProperties: s.Shape<StudioV2FlowExecutionExecutionStepExecutionStepContext> =
  {
    accountSid: s.optionalNullable(s.string()),
    context: s.optional(s.unknown()),
    executionSid: s.optionalNullable(s.string()),
    flowSid: s.optionalNullable(s.string()),
    stepSid: s.optionalNullable(s.string()),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      executionSid: "execution_sid",
      flowSid: "flow_sid",
      stepSid: "step_sid",
    },
  };

export const studioV2FlowExecutionExecutionStepExecutionStepContextInternalSchema: Schema<StudioV2FlowExecutionExecutionStepExecutionStepContext> =
  s.object<StudioV2FlowExecutionExecutionStepExecutionStepContext>(
    studioV2FlowExecutionExecutionStepExecutionStepContextProperties,
    { additionalProperties: s.json() },
  );

export const studioV2FlowExecutionExecutionStepExecutionStepContextSchema: Schema<StudioV2FlowExecutionExecutionStepExecutionStepContext> =
  s.lazySchema(() =>
    s.object<StudioV2FlowExecutionExecutionStepExecutionStepContext>(
      {
        ...studioV2FlowExecutionExecutionStepExecutionStepContextProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        executionSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FN[0-9a-fA-F]{32}$")),
        ),
        flowSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
        ),
        stepSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FT[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

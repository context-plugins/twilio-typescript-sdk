import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StudioV2FlowExecutionExecutionContext = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the
   * ExecutionContext resource.
   */
  accountSid?: string | null;
  /**
   * The current state of the Flow's Execution. As a flow executes, we save its state in this
   * context. We save data that your widgets can access as variables in configuration fields or in
   * text areas as variable substitution.
   */
  context?: unknown;
  /** The SID of the Flow. */
  flowSid?: string | null;
  /** The SID of the context's Execution resource. */
  executionSid?: string | null;
  /** The absolute URL of the resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const studioV2FlowExecutionExecutionContextProperties: s.Shape<StudioV2FlowExecutionExecutionContext> = {
  accountSid: s.optionalNullable(s.string()),
  context: s.optional(s.unknown()),
  flowSid: s.optionalNullable(s.string()),
  executionSid: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    flowSid: "flow_sid",
    executionSid: "execution_sid",
  },
};

export const studioV2FlowExecutionExecutionContextInternalSchema: Schema<StudioV2FlowExecutionExecutionContext> =
  s.object<StudioV2FlowExecutionExecutionContext>(studioV2FlowExecutionExecutionContextProperties, {
    additionalProperties: s.json(),
  });

export const studioV2FlowExecutionExecutionContextSchema: Schema<StudioV2FlowExecutionExecutionContext> =
  s.lazySchema(() =>
    s.object<StudioV2FlowExecutionExecutionContext>(
      {
        ...studioV2FlowExecutionExecutionContextProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        flowSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FW[0-9a-fA-F]{32}$")),
        ),
        executionSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FN[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

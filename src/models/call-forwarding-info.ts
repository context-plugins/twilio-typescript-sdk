import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CallForwardingInfo = {
  callForwardingEnabled?: boolean;
  errorCode?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const callForwardingInfoSchema: Schema<CallForwardingInfo> = s.object<CallForwardingInfo>(
  {
    callForwardingEnabled: s.optional(s.boolean()),
    errorCode: s.optional(s.int()),
    _keysMap: {
      callForwardingEnabled: "call_forwarding_enabled",
      errorCode: "error_code",
    },
  },
  { additionalProperties: s.json() },
);

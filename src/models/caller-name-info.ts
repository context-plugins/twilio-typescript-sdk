import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CallerNameInfo = {
  callerName?: string;
  callerType?: string;
  errorCode?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const callerNameInfoSchema: Schema<CallerNameInfo> = s.object<CallerNameInfo>(
  {
    callerName: s.optional(s.string()),
    callerType: s.optional(s.string()),
    errorCode: s.optional(s.int()),
    _keysMap: {
      callerName: "caller_name",
      callerType: "caller_type",
      errorCode: "error_code",
    },
  },
  { additionalProperties: s.json() },
);

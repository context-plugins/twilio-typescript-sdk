import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LineStatusInfo = {
  status?: string;
  errorCode?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lineStatusInfoSchema: Schema<LineStatusInfo> = s.object<LineStatusInfo>(
  {
    status: s.optional(s.string()),
    errorCode: s.optional(s.int()),
    _keysMap: {
      errorCode: "error_code",
    },
  },
  { additionalProperties: s.json() },
);

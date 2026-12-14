import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReassignedNumberInfo = {
  lastVerifiedDate?: string;
  isNumberReassigned?: string;
  errorCode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reassignedNumberInfoSchema: Schema<ReassignedNumberInfo> = s.object<ReassignedNumberInfo>(
  {
    lastVerifiedDate: s.optional(s.string()),
    isNumberReassigned: s.optional(s.string()),
    errorCode: s.optional(s.string()),
    _keysMap: {
      lastVerifiedDate: "last_verified_date",
      isNumberReassigned: "is_number_reassigned",
      errorCode: "error_code",
    },
  },
  { additionalProperties: s.json() },
);

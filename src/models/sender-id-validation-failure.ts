import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SenderIdValidationFailure = {
  /** Associated error code with validation failure */
  errorCode: number;
  /** Friendly description of error for validation failure */
  reason: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const senderIdValidationFailureSchema: Schema<SenderIdValidationFailure> =
  s.object<SenderIdValidationFailure>(
    {
      errorCode: s.int(),
      reason: s.string(),
      _keysMap: {
        errorCode: "error_code",
      },
    },
    { additionalProperties: s.json() },
  );

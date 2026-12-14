import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1SenderIdRegistrations500ErrorCreateSenderIdRegistration = {
  /** Twilio-specific error code */
  code?: number;
  /** Error message */
  message?: string;
  /** Link to Error Code References */
  moreInfo?: string;
  /** HTTP response status code */
  status?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1SenderIdRegistrations500ErrorCreateSenderIdRegistrationSchema: Schema<V1SenderIdRegistrations500ErrorCreateSenderIdRegistration> =
  s.object<V1SenderIdRegistrations500ErrorCreateSenderIdRegistration>(
    {
      code: s.optional(s.int()),
      message: s.optional(s.string()),
      moreInfo: s.optional(s.string()),
      status: s.optional(s.int()),
      _keysMap: {
        moreInfo: "more_info",
      },
    },
    { additionalProperties: s.json() },
  );

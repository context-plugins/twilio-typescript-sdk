import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PhoneNumberTwilioNumbers = {
  /** Phone number to be ported. This must be in the E164 Format. */
  phoneNumber: string;
  /**
   * Some losing carriers require a PIN to authorize the port of a phone number. If the phone number
   * is a US mobile phone number, the PIN is mandatory to process a porting request. Other carriers
   * and number types may also require a PIN, you'll need to contact the losing carrier to determine
   * what your phone number's PIN is.
   */
  pin?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberTwilioNumbersSchema: Schema<PhoneNumberTwilioNumbers> =
  s.object<PhoneNumberTwilioNumbers>(
    {
      phoneNumber: s.string(),
      pin: s.optional(s.string()),
      _keysMap: {
        phoneNumber: "phone_number",
      },
    },
    { additionalProperties: s.json() },
  );

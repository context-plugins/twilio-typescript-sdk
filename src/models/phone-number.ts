import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PhoneNumber = {
  phoneNumber?: string;
  label?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const phoneNumberSchema: Schema<PhoneNumber> = s.object<PhoneNumber>(
  {
    phoneNumber: s.optional(s.string()),
    label: s.optional(s.string()),
    _keysMap: {
      phoneNumber: "phone_number",
    },
  },
  { additionalProperties: s.json() },
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The certifications required for the phone number. */
export type Certifications = {
  resident?: boolean;
  nonResident?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificationsSchema: Schema<Certifications> = s.object<Certifications>(
  {
    resident: s.optional(s.boolean()),
    nonResident: s.optional(s.boolean()),
    _keysMap: {
      resident: "Resident",
      nonResident: "Non-Resident",
    },
  },
  { additionalProperties: s.json() },
);

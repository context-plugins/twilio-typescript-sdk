import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The flags that describe the phone number features. */
export type Flags = {
  national?: boolean;
  international?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flagsSchema: Schema<Flags> = s.object<Flags>(
  {
    national: s.optional(s.boolean()),
    international: s.optional(s.boolean()),
    _keysMap: {
      national: "National",
      international: "International",
    },
  },
  { additionalProperties: s.json() },
);

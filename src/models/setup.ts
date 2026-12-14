import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Setup = {
  chargesApply: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const setupSchema: Schema<Setup> = s.object<Setup>(
  {
    chargesApply: s.boolean(),
    _keysMap: {
      chargesApply: "charges_apply",
    },
  },
  { additionalProperties: s.json() },
);

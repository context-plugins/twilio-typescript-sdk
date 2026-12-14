import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSenderIdCountryDefault = {
  /** Default Sender Id to use for replacement */
  default?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSenderIdCountryDefaultSchema: Schema<UpdateSenderIdCountryDefault> =
  s.object<UpdateSenderIdCountryDefault>(
    {
      default: s.optional(s.boolean()),
    },
    { additionalProperties: s.json() },
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReassignedNumberParameters = {
  lastVerifiedDate?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reassignedNumberParametersProperties: s.Shape<ReassignedNumberParameters> = {
  lastVerifiedDate: s.optional(s.string()),
  _keysMap: {
    lastVerifiedDate: "last_verified_date",
  },
};

export const reassignedNumberParametersInternalSchema: Schema<ReassignedNumberParameters> =
  s.object<ReassignedNumberParameters>(reassignedNumberParametersProperties, {
    additionalProperties: s.json(),
  });

export const reassignedNumberParametersSchema: Schema<ReassignedNumberParameters> = s.lazySchema(() =>
  s.object<ReassignedNumberParameters>(
    {
      ...reassignedNumberParametersProperties,
      lastVerifiedDate: s.optional(s.string().check(s.maxLength(8))),
    },
    { additionalProperties: s.json() },
  ),
);

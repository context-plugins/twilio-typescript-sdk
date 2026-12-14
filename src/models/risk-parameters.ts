import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RiskParameters = {
  partnerSubId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const riskParametersProperties: s.Shape<RiskParameters> = {
  partnerSubId: s.optional(s.string()),
  _keysMap: {
    partnerSubId: "partner_sub_id",
  },
};

export const riskParametersInternalSchema: Schema<RiskParameters> = s.object<RiskParameters>(
  riskParametersProperties,
  { additionalProperties: s.json() },
);

export const riskParametersSchema: Schema<RiskParameters> = s.lazySchema(() =>
  s.object<RiskParameters>(
    {
      ...riskParametersProperties,
      partnerSubId: s.optional(s.string().check(s.maxLength(64))),
    },
    { additionalProperties: s.json() },
  ),
);

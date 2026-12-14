import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { fieldSchema, type Field } from "./field.js";
import { identityMatchParametersSchema, type IdentityMatchParameters } from "./identity-match-parameters.js";
import {
  reassignedNumberParametersInternalSchema,
  reassignedNumberParametersSchema,
  type ReassignedNumberParameters,
} from "./reassigned-number-parameters.js";
import {
  riskParametersInternalSchema,
  riskParametersSchema,
  type RiskParameters,
} from "./risk-parameters.js";

export type LookupRequestWithCorId = {
  /** Unique identifier used to match request with response */
  correlationId?: string;
  phoneNumber: string;
  fields?: Field[];
  countryCode?: string;
  identityMatch?: IdentityMatchParameters;
  reassignedNumber?: ReassignedNumberParameters;
  smsPumpingRisk?: RiskParameters;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const lookupRequestWithCorIdProperties: s.Shape<LookupRequestWithCorId> = {
  correlationId: s.optional(s.string()),
  phoneNumber: s.string(),
  fields: s.optional(s.array(s.lazy(() => fieldSchema))),
  countryCode: s.optional(s.string()),
  identityMatch: s.optional(s.lazy(() => identityMatchParametersSchema)),
  reassignedNumber: s.optional(s.lazy(() => reassignedNumberParametersInternalSchema)),
  smsPumpingRisk: s.optional(s.lazy(() => riskParametersInternalSchema)),
  _keysMap: {
    correlationId: "correlation_id",
    phoneNumber: "phone_number",
    countryCode: "country_code",
    identityMatch: "identity_match",
    reassignedNumber: "reassigned_number",
    smsPumpingRisk: "sms_pumping_risk",
  },
};

export const lookupRequestWithCorIdInternalSchema: Schema<LookupRequestWithCorId> =
  s.object<LookupRequestWithCorId>(lookupRequestWithCorIdProperties, { additionalProperties: s.json() });

export const lookupRequestWithCorIdSchema: Schema<LookupRequestWithCorId> = s.lazySchema(() =>
  s.object<LookupRequestWithCorId>(
    {
      ...lookupRequestWithCorIdProperties,
      reassignedNumber: s.optional(s.lazy(() => reassignedNumberParametersSchema)),
      smsPumpingRisk: s.optional(s.lazy(() => riskParametersSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

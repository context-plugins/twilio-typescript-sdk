import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  numbersV1A2PRegistrationDetailsInternalSchema,
  numbersV1A2PRegistrationDetailsSchema,
  type NumbersV1A2PRegistrationDetails,
} from "./numbers-v1-a2-pregistration-details.js";

export type NumbersV1A2PRegistrationDetailsList = {
  data: NumbersV1A2PRegistrationDetails[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const numbersV1A2PRegistrationDetailsListProperties: s.Shape<NumbersV1A2PRegistrationDetailsList> = {
  data: s.array(s.lazy(() => numbersV1A2PRegistrationDetailsInternalSchema)),
};

export const numbersV1A2PRegistrationDetailsListInternalSchema: Schema<NumbersV1A2PRegistrationDetailsList> =
  s.object<NumbersV1A2PRegistrationDetailsList>(numbersV1A2PRegistrationDetailsListProperties, {
    additionalProperties: s.json(),
  });

export const numbersV1A2PRegistrationDetailsListSchema: Schema<NumbersV1A2PRegistrationDetailsList> =
  s.lazySchema(() =>
    s.object<NumbersV1A2PRegistrationDetailsList>(
      {
        ...numbersV1A2PRegistrationDetailsListProperties,
        data: s.array(s.lazy(() => numbersV1A2PRegistrationDetailsSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

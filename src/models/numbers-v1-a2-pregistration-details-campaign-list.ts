import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  numbersV1A2PRegistrationDetailsInternalSchema,
  numbersV1A2PRegistrationDetailsSchema,
  type NumbersV1A2PRegistrationDetails,
} from "./numbers-v1-a2-pregistration-details.js";

export type NumbersV1A2PRegistrationDetailsCampaignList = {
  /** List of A2P registration details for numbers in the campaign */
  data: NumbersV1A2PRegistrationDetails[];
  /** Token for pagination to retrieve the next page of results */
  nextToken?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const numbersV1A2PRegistrationDetailsCampaignListProperties: s.Shape<NumbersV1A2PRegistrationDetailsCampaignList> =
  {
    data: s.array(s.lazy(() => numbersV1A2PRegistrationDetailsInternalSchema)),
    nextToken: s.optionalNullable(s.string()),
  };

export const numbersV1A2PRegistrationDetailsCampaignListInternalSchema: Schema<NumbersV1A2PRegistrationDetailsCampaignList> =
  s.object<NumbersV1A2PRegistrationDetailsCampaignList>(
    numbersV1A2PRegistrationDetailsCampaignListProperties,
    { additionalProperties: s.json() },
  );

export const numbersV1A2PRegistrationDetailsCampaignListSchema: Schema<NumbersV1A2PRegistrationDetailsCampaignList> =
  s.lazySchema(() =>
    s.object<NumbersV1A2PRegistrationDetailsCampaignList>(
      {
        ...numbersV1A2PRegistrationDetailsCampaignListProperties,
        data: s.array(s.lazy(() => numbersV1A2PRegistrationDetailsSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

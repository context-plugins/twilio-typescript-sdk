import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrusthubV1ComplianceInquiry = {
  /** The unique ID used to start an embedded compliance registration session. */
  inquiryId?: string | null;
  /** The session token used to start an embedded compliance registration session. */
  inquirySessionToken?: string | null;
  /**
   * The CustomerID matching the Customer Profile that should be resumed or resubmitted for editing.
   */
  customerId?: string | null;
  /** The URL of this resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const trusthubV1ComplianceInquiryProperties: s.Shape<TrusthubV1ComplianceInquiry> = {
  inquiryId: s.optionalNullable(s.string()),
  inquirySessionToken: s.optionalNullable(s.string()),
  customerId: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    inquiryId: "inquiry_id",
    inquirySessionToken: "inquiry_session_token",
    customerId: "customer_id",
  },
};

export const trusthubV1ComplianceInquiryInternalSchema: Schema<TrusthubV1ComplianceInquiry> =
  s.object<TrusthubV1ComplianceInquiry>(trusthubV1ComplianceInquiryProperties, {
    additionalProperties: s.json(),
  });

export const trusthubV1ComplianceInquirySchema: Schema<TrusthubV1ComplianceInquiry> = s.lazySchema(() =>
  s.object<TrusthubV1ComplianceInquiry>(
    {
      ...trusthubV1ComplianceInquiryProperties,
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

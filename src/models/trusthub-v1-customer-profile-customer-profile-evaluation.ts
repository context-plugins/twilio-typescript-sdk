import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  customerProfileEvaluationEnumStatusSchema,
  type CustomerProfileEvaluationEnumStatus,
} from "./customer-profile-evaluation-enum-status.js";

export type TrusthubV1CustomerProfileCustomerProfileEvaluation = {
  /** The unique string that identifies the Evaluation resource. */
  sid?: string | null;
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the
   * customer_profile resource.
   */
  accountSid?: string | null;
  /** The unique string of a policy that is associated to the customer_profile resource. */
  policySid?: string | null;
  /** The unique string that we created to identify the customer_profile resource. */
  customerProfileSid?: string | null;
  /** The compliance status of the Evaluation resource. */
  status?: CustomerProfileEvaluationEnumStatus;
  /** The results of the Evaluation which includes the valid and invalid attributes. */
  results?: unknown[] | null;
  dateCreated?: Date | null;
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const trusthubV1CustomerProfileCustomerProfileEvaluationProperties: s.Shape<TrusthubV1CustomerProfileCustomerProfileEvaluation> =
  {
    sid: s.optionalNullable(s.string()),
    accountSid: s.optionalNullable(s.string()),
    policySid: s.optionalNullable(s.string()),
    customerProfileSid: s.optionalNullable(s.string()),
    status: s.optional(s.lazy(() => customerProfileEvaluationEnumStatusSchema)),
    results: s.optionalNullable(s.array(s.unknown())),
    dateCreated: s.optionalNullable(s.dateTime()),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      policySid: "policy_sid",
      customerProfileSid: "customer_profile_sid",
      dateCreated: "date_created",
    },
  };

export const trusthubV1CustomerProfileCustomerProfileEvaluationInternalSchema: Schema<TrusthubV1CustomerProfileCustomerProfileEvaluation> =
  s.object<TrusthubV1CustomerProfileCustomerProfileEvaluation>(
    trusthubV1CustomerProfileCustomerProfileEvaluationProperties,
    { additionalProperties: s.json() },
  );

export const trusthubV1CustomerProfileCustomerProfileEvaluationSchema: Schema<TrusthubV1CustomerProfileCustomerProfileEvaluation> =
  s.lazySchema(() =>
    s.object<TrusthubV1CustomerProfileCustomerProfileEvaluation>(
      {
        ...trusthubV1CustomerProfileCustomerProfileEvaluationProperties,
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^EL[0-9a-fA-F]{32}$")),
        ),
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        policySid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RN[0-9a-fA-F]{32}$")),
        ),
        customerProfileSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BU[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

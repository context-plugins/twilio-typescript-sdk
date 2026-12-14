import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  trustProductEvaluationEnumStatusSchema,
  type TrustProductEvaluationEnumStatus,
} from "./trust-product-evaluation-enum-status.js";

export type TrusthubV1TrustProductTrustProductEvaluation = {
  /** The unique string that identifies the Evaluation resource. */
  sid?: string | null;
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the
   * trust_product resource.
   */
  accountSid?: string | null;
  /** The unique string of a policy that is associated to the trust_product resource. */
  policySid?: string | null;
  /** The unique string that we created to identify the trust_product resource. */
  trustProductSid?: string | null;
  /** The compliance status of the Evaluation resource. */
  status?: TrustProductEvaluationEnumStatus;
  /** The results of the Evaluation which includes the valid and invalid attributes. */
  results?: unknown[] | null;
  dateCreated?: Date | null;
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const trusthubV1TrustProductTrustProductEvaluationProperties: s.Shape<TrusthubV1TrustProductTrustProductEvaluation> =
  {
    sid: s.optionalNullable(s.string()),
    accountSid: s.optionalNullable(s.string()),
    policySid: s.optionalNullable(s.string()),
    trustProductSid: s.optionalNullable(s.string()),
    status: s.optional(s.lazy(() => trustProductEvaluationEnumStatusSchema)),
    results: s.optionalNullable(s.array(s.unknown())),
    dateCreated: s.optionalNullable(s.dateTime()),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      policySid: "policy_sid",
      trustProductSid: "trust_product_sid",
      dateCreated: "date_created",
    },
  };

export const trusthubV1TrustProductTrustProductEvaluationInternalSchema: Schema<TrusthubV1TrustProductTrustProductEvaluation> =
  s.object<TrusthubV1TrustProductTrustProductEvaluation>(
    trusthubV1TrustProductTrustProductEvaluationProperties,
    { additionalProperties: s.json() },
  );

export const trusthubV1TrustProductTrustProductEvaluationSchema: Schema<TrusthubV1TrustProductTrustProductEvaluation> =
  s.lazySchema(() =>
    s.object<TrusthubV1TrustProductTrustProductEvaluation>(
      {
        ...trusthubV1TrustProductTrustProductEvaluationProperties,
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^EL[0-9a-fA-F]{32}$")),
        ),
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        policySid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RN[0-9a-fA-F]{32}$")),
        ),
        trustProductSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BU[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SmsPumpingRiskInfo = {
  carrierRiskCategory?: string;
  numberBlocked?: boolean;
  numberBlockedDate?: Date;
  numberBlockedLast3Months?: boolean;
  smsPumpingRiskScore?: number;
  errorCode?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const smsPumpingRiskInfoSchema: Schema<SmsPumpingRiskInfo> = s.object<SmsPumpingRiskInfo>(
  {
    carrierRiskCategory: s.optional(s.string()),
    numberBlocked: s.optional(s.boolean()),
    numberBlockedDate: s.optional(s.dateTime()),
    numberBlockedLast3Months: s.optional(s.boolean()),
    smsPumpingRiskScore: s.optional(s.int()),
    errorCode: s.optional(s.int()),
    _keysMap: {
      carrierRiskCategory: "carrier_risk_category",
      numberBlocked: "number_blocked",
      numberBlockedDate: "number_blocked_date",
      numberBlockedLast3Months: "number_blocked_last_3_months",
      smsPumpingRiskScore: "sms_pumping_risk_score",
      errorCode: "error_code",
    },
  },
  { additionalProperties: s.json() },
);

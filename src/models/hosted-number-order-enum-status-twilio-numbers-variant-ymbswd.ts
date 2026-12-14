import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const HostedNumberOrderEnumStatusTwilioNumbersVariantYmbswd = {
  TwilioProcessing: "twilio-processing",
  Received: "received",
  PendingVerification: "pending-verification",
  Verified: "verified",
  PendingLoa: "pending-loa",
  CarrierProcessing: "carrier-processing",
  Testing: "testing",
  Completed: "completed",
  Failed: "failed",
  ActionRequired: "action-required",
} as const;
export type HostedNumberOrderEnumStatusTwilioNumbersVariantYmbswd =
  | (typeof HostedNumberOrderEnumStatusTwilioNumbersVariantYmbswd)[keyof typeof HostedNumberOrderEnumStatusTwilioNumbersVariantYmbswd]
  | (string & {});

export const hostedNumberOrderEnumStatusTwilioNumbersVariantYmbswdSchema: EnumSchema<HostedNumberOrderEnumStatusTwilioNumbersVariantYmbswd> =
  s.enumOf<HostedNumberOrderEnumStatusTwilioNumbersVariantYmbswd>(
    HostedNumberOrderEnumStatusTwilioNumbersVariantYmbswd,
  );

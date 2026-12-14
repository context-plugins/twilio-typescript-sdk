import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  numbersV1PortingBulkPhoneNumberUpdateDetailSchema,
  type NumbersV1PortingBulkPhoneNumberUpdateDetail,
} from "./numbers-v1-porting-bulk-phone-number-update-detail.js";

export type NumbersV1PortingBulkUpdateStatusResponse = {
  successfulUpdates: NumbersV1PortingBulkPhoneNumberUpdateDetail[];
  failedUpdates: NumbersV1PortingBulkPhoneNumberUpdateDetail[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const numbersV1PortingBulkUpdateStatusResponseProperties: s.Shape<NumbersV1PortingBulkUpdateStatusResponse> =
  {
    successfulUpdates: s.array(s.lazy(() => numbersV1PortingBulkPhoneNumberUpdateDetailSchema)),
    failedUpdates: s.array(s.lazy(() => numbersV1PortingBulkPhoneNumberUpdateDetailSchema)),
    _keysMap: {
      successfulUpdates: "successful_updates",
      failedUpdates: "failed_updates",
    },
  };

export const numbersV1PortingBulkUpdateStatusResponseInternalSchema: Schema<NumbersV1PortingBulkUpdateStatusResponse> =
  s.object<NumbersV1PortingBulkUpdateStatusResponse>(numbersV1PortingBulkUpdateStatusResponseProperties, {
    additionalProperties: s.json(),
  });

export const numbersV1PortingBulkUpdateStatusResponseSchema: Schema<NumbersV1PortingBulkUpdateStatusResponse> =
  s.lazySchema(() =>
    s.object<NumbersV1PortingBulkUpdateStatusResponse>(
      {
        ...numbersV1PortingBulkUpdateStatusResponseProperties,
        successfulUpdates: s
          .array(s.lazy(() => numbersV1PortingBulkPhoneNumberUpdateDetailSchema))
          .check(s.minLength(0)),
        failedUpdates: s
          .array(s.lazy(() => numbersV1PortingBulkPhoneNumberUpdateDetailSchema))
          .check(s.minLength(0)),
      },
      { additionalProperties: s.json() },
    ),
  );

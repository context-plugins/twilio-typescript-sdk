import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { newStatusSchema, type NewStatus } from "./new-status.js";
import {
  portInPhoneNumberRequestInternalSchema,
  portInPhoneNumberRequestSchema,
  type PortInPhoneNumberRequest,
} from "./port-in-phone-number-request.js";

export type NumbersV1PortingBulkUpdateStatusRequest = {
  /** The new status to set for the port in request. */
  newStatus: NewStatus;
  portInPhoneNumberRequests: PortInPhoneNumberRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const numbersV1PortingBulkUpdateStatusRequestProperties: s.Shape<NumbersV1PortingBulkUpdateStatusRequest> = {
  newStatus: newStatusSchema,
  portInPhoneNumberRequests: s.array(s.lazy(() => portInPhoneNumberRequestInternalSchema)),
  _keysMap: {
    newStatus: "new_status",
    portInPhoneNumberRequests: "port_in_phone_number_requests",
  },
};

export const numbersV1PortingBulkUpdateStatusRequestInternalSchema: Schema<NumbersV1PortingBulkUpdateStatusRequest> =
  s.object<NumbersV1PortingBulkUpdateStatusRequest>(numbersV1PortingBulkUpdateStatusRequestProperties, {
    additionalProperties: s.json(),
  });

export const numbersV1PortingBulkUpdateStatusRequestSchema: Schema<NumbersV1PortingBulkUpdateStatusRequest> =
  s.lazySchema(() =>
    s.object<NumbersV1PortingBulkUpdateStatusRequest>(
      {
        ...numbersV1PortingBulkUpdateStatusRequestProperties,
        portInPhoneNumberRequests: s
          .array(s.lazy(() => portInPhoneNumberRequestSchema))
          .check(s.minLength(1), s.maxLength(100)),
      },
      { additionalProperties: s.json() },
    ),
  );

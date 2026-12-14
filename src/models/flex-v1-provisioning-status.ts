import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  provisioningStatusEnumStatusSchema,
  type ProvisioningStatusEnumStatus,
} from "./provisioning-status-enum-status.js";

export type FlexV1ProvisioningStatus = {
  /** Email Provisioning Status */
  status?: ProvisioningStatusEnumStatus;
  /** The absolute URL of the resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV1ProvisioningStatusProperties: s.Shape<FlexV1ProvisioningStatus> = {
  status: s.optional(s.lazy(() => provisioningStatusEnumStatusSchema)),
  url: s.optionalNullable(s.string()),
};

export const flexV1ProvisioningStatusInternalSchema: Schema<FlexV1ProvisioningStatus> =
  s.object<FlexV1ProvisioningStatus>(flexV1ProvisioningStatusProperties, { additionalProperties: s.json() });

export const flexV1ProvisioningStatusSchema: Schema<FlexV1ProvisioningStatus> = s.lazySchema(() =>
  s.object<FlexV1ProvisioningStatus>(
    {
      ...flexV1ProvisioningStatusProperties,
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

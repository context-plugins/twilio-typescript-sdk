import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusTwilioFlexSchema, type StatusTwilioFlex } from "./status-twilio-flex.js";

export type FlexV1Instance = {
  flexInstanceSid?: string;
  accountSid?: string;
  status?: StatusTwilioFlex;
  dateCreated?: Date;
  dateUpdated?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV1InstanceProperties: s.Shape<FlexV1Instance> = {
  flexInstanceSid: s.optional(s.string()),
  accountSid: s.optional(s.string()),
  status: s.optional(s.lazy(() => statusTwilioFlexSchema)),
  dateCreated: s.optional(s.dateTime()),
  dateUpdated: s.optional(s.dateTime()),
  _keysMap: {
    flexInstanceSid: "flex_instance_sid",
    accountSid: "account_sid",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
  },
};

export const flexV1InstanceInternalSchema: Schema<FlexV1Instance> = s.object<FlexV1Instance>(
  flexV1InstanceProperties,
  { additionalProperties: s.json() },
);

export const flexV1InstanceSchema: Schema<FlexV1Instance> = s.lazySchema(() =>
  s.object<FlexV1Instance>(
    {
      ...flexV1InstanceProperties,
      flexInstanceSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^GO[0-9a-fA-F]{32}$")),
      ),
      accountSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);

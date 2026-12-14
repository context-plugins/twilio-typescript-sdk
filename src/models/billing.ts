import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The billing information for the phone number. */
export type Billing = {
  recurringBillableItemSid?: string;
  setupBillableItemSid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const billingProperties: s.Shape<Billing> = {
  recurringBillableItemSid: s.optional(s.string()),
  setupBillableItemSid: s.optional(s.string()),
  _keysMap: {
    recurringBillableItemSid: "RecurringBillableItemSid",
    setupBillableItemSid: "SetupBillableItemSid",
  },
};

export const billingInternalSchema: Schema<Billing> = s.object<Billing>(billingProperties, {
  additionalProperties: s.json(),
});

export const billingSchema: Schema<Billing> = s.lazySchema(() =>
  s.object<Billing>(
    {
      ...billingProperties,
      recurringBillableItemSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BI[0-9a-fA-F]{32}$")),
      ),
      setupBillableItemSid: s.optional(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BI[0-9a-fA-F]{32}$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);

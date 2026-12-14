import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endUserEnumTypeSchema, type EndUserEnumType } from "./end-user-enum-type.js";

export type NumbersV2RegulatoryComplianceEndUser = {
  /** The unique string created by Twilio to identify the End User resource. */
  sid?: string | null;
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the End User
   * resource.
   */
  accountSid?: string | null;
  /** The string that you assigned to describe the resource. */
  friendlyName?: string | null;
  /** The type of end user of the Bundle resource - can be `individual` or `business`. */
  type?: EndUserEnumType;
  /**
   * The set of parameters that are the attributes of the End Users resource which are listed in the
   * End User Types.
   */
  attributes?: unknown;
  /**
   * The date and time in GMT when the resource was created specified in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateCreated?: Date | null;
  /**
   * The date and time in GMT when the resource was last updated specified in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateUpdated?: Date | null;
  /** The absolute URL of the End User resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const numbersV2RegulatoryComplianceEndUserProperties: s.Shape<NumbersV2RegulatoryComplianceEndUser> = {
  sid: s.optionalNullable(s.string()),
  accountSid: s.optionalNullable(s.string()),
  friendlyName: s.optionalNullable(s.string()),
  type: s.optional(s.lazy(() => endUserEnumTypeSchema)),
  attributes: s.optional(s.unknown()),
  dateCreated: s.optionalNullable(s.dateTime()),
  dateUpdated: s.optionalNullable(s.dateTime()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    friendlyName: "friendly_name",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
  },
};

export const numbersV2RegulatoryComplianceEndUserInternalSchema: Schema<NumbersV2RegulatoryComplianceEndUser> =
  s.object<NumbersV2RegulatoryComplianceEndUser>(numbersV2RegulatoryComplianceEndUserProperties, {
    additionalProperties: s.json(),
  });

export const numbersV2RegulatoryComplianceEndUserSchema: Schema<NumbersV2RegulatoryComplianceEndUser> =
  s.lazySchema(() =>
    s.object<NumbersV2RegulatoryComplianceEndUser>(
      {
        ...numbersV2RegulatoryComplianceEndUserProperties,
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^IT[0-9a-fA-F]{32}$")),
        ),
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TrusthubV1CustomerProfileCustomerProfileEntityAssignment = {
  /** The unique string that we created to identify the Item Assignment resource. */
  sid?: string | null;
  /** The unique string that we created to identify the CustomerProfile resource. */
  customerProfileSid?: string | null;
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Item
   * Assignment resource.
   */
  accountSid?: string | null;
  /** The SID of an object bag that holds information of the different items. */
  objectSid?: string | null;
  /**
   * The date and time in GMT when the resource was created specified in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateCreated?: Date | null;
  /** The absolute URL of the Identity resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const trusthubV1CustomerProfileCustomerProfileEntityAssignmentProperties: s.Shape<TrusthubV1CustomerProfileCustomerProfileEntityAssignment> =
  {
    sid: s.optionalNullable(s.string()),
    customerProfileSid: s.optionalNullable(s.string()),
    accountSid: s.optionalNullable(s.string()),
    objectSid: s.optionalNullable(s.string()),
    dateCreated: s.optionalNullable(s.dateTime()),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      customerProfileSid: "customer_profile_sid",
      accountSid: "account_sid",
      objectSid: "object_sid",
      dateCreated: "date_created",
    },
  };

export const trusthubV1CustomerProfileCustomerProfileEntityAssignmentInternalSchema: Schema<TrusthubV1CustomerProfileCustomerProfileEntityAssignment> =
  s.object<TrusthubV1CustomerProfileCustomerProfileEntityAssignment>(
    trusthubV1CustomerProfileCustomerProfileEntityAssignmentProperties,
    { additionalProperties: s.json() },
  );

export const trusthubV1CustomerProfileCustomerProfileEntityAssignmentSchema: Schema<TrusthubV1CustomerProfileCustomerProfileEntityAssignment> =
  s.lazySchema(() =>
    s.object<TrusthubV1CustomerProfileCustomerProfileEntityAssignment>(
      {
        ...trusthubV1CustomerProfileCustomerProfileEntityAssignmentProperties,
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BV[0-9a-fA-F]{32}$")),
        ),
        customerProfileSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BU[0-9a-fA-F]{32}$")),
        ),
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        objectSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^[a-zA-Z]{2}[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

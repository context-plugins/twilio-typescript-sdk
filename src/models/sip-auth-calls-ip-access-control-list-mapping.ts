import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SipAuthCallsIpAccessControlListMapping = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the
   * IpAccessControlListMapping resource.
   */
  accountSid?: string | null;
  /**
   * The date and time in GMT that the resource was created specified in [RFC
   * 2822](https://www.ietf.org/rfc/rfc2822.txt) format.
   */
  dateCreated?: string | null;
  /**
   * The date and time in GMT that the resource was last updated specified in [RFC
   * 2822](https://www.ietf.org/rfc/rfc2822.txt) format.
   */
  dateUpdated?: string | null;
  /** The string that you assigned to describe the resource. */
  friendlyName?: string | null;
  /** The unique string that that we created to identify the IpAccessControlListMapping resource. */
  sid?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const sipAuthCallsIpAccessControlListMappingProperties: s.Shape<SipAuthCallsIpAccessControlListMapping> = {
  accountSid: s.optionalNullable(s.string()),
  dateCreated: s.optionalNullable(s.string()),
  dateUpdated: s.optionalNullable(s.string()),
  friendlyName: s.optionalNullable(s.string()),
  sid: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
    friendlyName: "friendly_name",
  },
};

export const sipAuthCallsIpAccessControlListMappingInternalSchema: Schema<SipAuthCallsIpAccessControlListMapping> =
  s.object<SipAuthCallsIpAccessControlListMapping>(sipAuthCallsIpAccessControlListMappingProperties, {
    additionalProperties: s.json(),
  });

export const sipAuthCallsIpAccessControlListMappingSchema: Schema<SipAuthCallsIpAccessControlListMapping> =
  s.lazySchema(() =>
    s.object<SipAuthCallsIpAccessControlListMapping>(
      {
        ...sipAuthCallsIpAccessControlListMappingProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AL[0-9a-fA-F]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

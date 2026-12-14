import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IncomingPhoneNumberAssignedAddOnExtension = {
  /** The unique string that that we created to identify the resource. */
  sid?: string | null;
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the
   * resource.
   */
  accountSid?: string | null;
  /** The SID of the Phone Number to which the Add-on is assigned. */
  resourceSid?: string | null;
  /** The SID that uniquely identifies the assigned Add-on installation. */
  assignedAddOnSid?: string | null;
  /** The string that you assigned to describe the resource. */
  friendlyName?: string | null;
  /** A string that you assigned to describe the Product this Extension is used within. */
  productName?: string | null;
  /**
   * An application-defined string that uniquely identifies the resource. It can be used in place of
   * the resource's `sid` in the URL to address the resource.
   */
  uniqueName?: string | null;
  /** The URI of the resource, relative to `https://api.twilio.com`. */
  uri?: string | null;
  /** Whether the Extension will be invoked. */
  enabled?: boolean | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const incomingPhoneNumberAssignedAddOnExtensionProperties: s.Shape<IncomingPhoneNumberAssignedAddOnExtension> =
  {
    sid: s.optionalNullable(s.string()),
    accountSid: s.optionalNullable(s.string()),
    resourceSid: s.optionalNullable(s.string()),
    assignedAddOnSid: s.optionalNullable(s.string()),
    friendlyName: s.optionalNullable(s.string()),
    productName: s.optionalNullable(s.string()),
    uniqueName: s.optionalNullable(s.string()),
    uri: s.optionalNullable(s.string()),
    enabled: s.optionalNullable(s.boolean()),
    _keysMap: {
      accountSid: "account_sid",
      resourceSid: "resource_sid",
      assignedAddOnSid: "assigned_add_on_sid",
      friendlyName: "friendly_name",
      productName: "product_name",
      uniqueName: "unique_name",
    },
  };

export const incomingPhoneNumberAssignedAddOnExtensionInternalSchema: Schema<IncomingPhoneNumberAssignedAddOnExtension> =
  s.object<IncomingPhoneNumberAssignedAddOnExtension>(incomingPhoneNumberAssignedAddOnExtensionProperties, {
    additionalProperties: s.json(),
  });

export const incomingPhoneNumberAssignedAddOnExtensionSchema: Schema<IncomingPhoneNumberAssignedAddOnExtension> =
  s.lazySchema(() =>
    s.object<IncomingPhoneNumberAssignedAddOnExtension>(
      {
        ...incomingPhoneNumberAssignedAddOnExtensionProperties,
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^XF[0-9a-fA-F]{32}$")),
        ),
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        resourceSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^PN[0-9a-fA-F]{32}$")),
        ),
        assignedAddOnSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^XE[0-9a-fA-F]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

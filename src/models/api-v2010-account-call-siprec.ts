import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { siprecEnumStatusSchema, type SiprecEnumStatus } from "./siprec-enum-status.js";

export type ApiV2010AccountCallSiprec = {
  /** The SID of the Siprec resource. */
  sid?: string | null;
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created this Siprec
   * resource.
   */
  accountSid?: string | null;
  /**
   * The SID of the [Call](https://www.twilio.com/docs/voice/api/call-resource) the Siprec resource
   * is associated with.
   */
  callSid?: string | null;
  /**
   * The user-specified name of this Siprec, if one was given when the Siprec was created. This may
   * be used to stop the Siprec.
   */
  name?: string | null;
  /** The status - one of `stopped`, `in-progress` */
  status?: SiprecEnumStatus;
  /**
   * The date and time in GMT that this resource was last updated, specified in [RFC
   * 2822](https://www.ietf.org/rfc/rfc2822.txt) format.
   */
  dateUpdated?: string | null;
  /** The URI of the resource, relative to `https://api.twilio.com`. */
  uri?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV2010AccountCallSiprecProperties: s.Shape<ApiV2010AccountCallSiprec> = {
  sid: s.optionalNullable(s.string()),
  accountSid: s.optionalNullable(s.string()),
  callSid: s.optionalNullable(s.string()),
  name: s.optionalNullable(s.string()),
  status: s.optional(s.lazy(() => siprecEnumStatusSchema)),
  dateUpdated: s.optionalNullable(s.string()),
  uri: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    callSid: "call_sid",
    dateUpdated: "date_updated",
  },
};

export const apiV2010AccountCallSiprecInternalSchema: Schema<ApiV2010AccountCallSiprec> =
  s.object<ApiV2010AccountCallSiprec>(apiV2010AccountCallSiprecProperties, {
    additionalProperties: s.json(),
  });

export const apiV2010AccountCallSiprecSchema: Schema<ApiV2010AccountCallSiprec> = s.lazySchema(() =>
  s.object<ApiV2010AccountCallSiprec>(
    {
      ...apiV2010AccountCallSiprecProperties,
      sid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^SR[0-9a-fA-F]{32}$")),
      ),
      accountSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
      callSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CA[0-9a-fA-F]{32}$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSenderIdRegistrationBundleInquiryResponse = {
  /** The unique identifier of the inquiry. */
  inquiryId?: string;
  /** The session token for the inquiry. */
  inquirySessionToken?: string;
  /** The unique identifier of the Sender ID Registration Application. */
  applicationSid?: string;
  /** The Bundle SID associated with the inquiry. */
  bundleSid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createSenderIdRegistrationBundleInquiryResponseProperties: s.Shape<CreateSenderIdRegistrationBundleInquiryResponse> =
  {
    inquiryId: s.optional(s.string()),
    inquirySessionToken: s.optional(s.string()),
    applicationSid: s.optional(s.string()),
    bundleSid: s.optional(s.string()),
    _keysMap: {
      inquiryId: "inquiry_id",
      inquirySessionToken: "inquiry_session_token",
      applicationSid: "application_sid",
      bundleSid: "bundle_sid",
    },
  };

export const createSenderIdRegistrationBundleInquiryResponseInternalSchema: Schema<CreateSenderIdRegistrationBundleInquiryResponse> =
  s.object<CreateSenderIdRegistrationBundleInquiryResponse>(
    createSenderIdRegistrationBundleInquiryResponseProperties,
    { additionalProperties: s.json() },
  );

export const createSenderIdRegistrationBundleInquiryResponseSchema: Schema<CreateSenderIdRegistrationBundleInquiryResponse> =
  s.lazySchema(() =>
    s.object<CreateSenderIdRegistrationBundleInquiryResponse>(
      {
        ...createSenderIdRegistrationBundleInquiryResponseProperties,
        applicationSid: s.optional(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WF[0-9a-fA-F]{32}$")),
        ),
        bundleSid: s.optional(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BU[0-9a-fA-F]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

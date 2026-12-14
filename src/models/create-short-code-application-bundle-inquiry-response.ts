import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateShortCodeApplicationBundleInquiryResponse = {
  /** The unique identifier of the inquiry. */
  inquiryId?: string;
  /** The session token for the inquiry. */
  inquirySessionToken?: string;
  /** The unique identifier of the Short Code Application. */
  applicationSid?: string;
  /** The Bundle SID associated with the inquiry. */
  bundleSid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createShortCodeApplicationBundleInquiryResponseProperties: s.Shape<CreateShortCodeApplicationBundleInquiryResponse> =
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

export const createShortCodeApplicationBundleInquiryResponseInternalSchema: Schema<CreateShortCodeApplicationBundleInquiryResponse> =
  s.object<CreateShortCodeApplicationBundleInquiryResponse>(
    createShortCodeApplicationBundleInquiryResponseProperties,
    { additionalProperties: s.json() },
  );

export const createShortCodeApplicationBundleInquiryResponseSchema: Schema<CreateShortCodeApplicationBundleInquiryResponse> =
  s.lazySchema(() =>
    s.object<CreateShortCodeApplicationBundleInquiryResponse>(
      {
        ...createShortCodeApplicationBundleInquiryResponseProperties,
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

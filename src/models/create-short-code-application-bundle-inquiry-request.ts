import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateShortCodeApplicationBundleInquiryRequest = {
  /** The unique identifier of the Short Code Application. */
  applicationSid: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createShortCodeApplicationBundleInquiryRequestProperties: s.Shape<CreateShortCodeApplicationBundleInquiryRequest> =
  {
    applicationSid: s.string(),
    _keysMap: {
      applicationSid: "application_sid",
    },
  };

export const createShortCodeApplicationBundleInquiryRequestInternalSchema: Schema<CreateShortCodeApplicationBundleInquiryRequest> =
  s.object<CreateShortCodeApplicationBundleInquiryRequest>(
    createShortCodeApplicationBundleInquiryRequestProperties,
    { additionalProperties: s.json() },
  );

export const createShortCodeApplicationBundleInquiryRequestSchema: Schema<CreateShortCodeApplicationBundleInquiryRequest> =
  s.lazySchema(() =>
    s.object<CreateShortCodeApplicationBundleInquiryRequest>(
      {
        ...createShortCodeApplicationBundleInquiryRequestProperties,
        applicationSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WF[0-9a-fA-F]{32}$")),
      },
      { additionalProperties: s.json() },
    ),
  );

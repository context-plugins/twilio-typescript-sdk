import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResumeInquiryResponse = {
  /** Persona inquiry ID (existing or new) */
  inquiryId: string;
  /** Persona session token (always new, expires in 24 hours) */
  inquirySessionToken: string;
  /** Bundle SID */
  bundleSid: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const resumeInquiryResponseProperties: s.Shape<ResumeInquiryResponse> = {
  inquiryId: s.string(),
  inquirySessionToken: s.string(),
  bundleSid: s.string(),
  _keysMap: {
    inquiryId: "inquiry_id",
    inquirySessionToken: "inquiry_session_token",
    bundleSid: "bundle_sid",
  },
};

export const resumeInquiryResponseInternalSchema: Schema<ResumeInquiryResponse> =
  s.object<ResumeInquiryResponse>(resumeInquiryResponseProperties, { additionalProperties: s.json() });

export const resumeInquiryResponseSchema: Schema<ResumeInquiryResponse> = s.lazySchema(() =>
  s.object<ResumeInquiryResponse>(
    {
      ...resumeInquiryResponseProperties,
      bundleSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BU[0-9a-fA-F]{32}$")),
    },
    { additionalProperties: s.json() },
  ),
);

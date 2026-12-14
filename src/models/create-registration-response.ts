import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateRegistrationResponse = {
  /** Bundle SID (same as bundle_sid in KYC Orchestration) */
  bundleSid: string;
  /** Persona inquiry ID */
  inquiryId: string;
  /** Persona session token for embedding Persona UI */
  inquirySessionToken: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createRegistrationResponseProperties: s.Shape<CreateRegistrationResponse> = {
  bundleSid: s.string(),
  inquiryId: s.string(),
  inquirySessionToken: s.string(),
  _keysMap: {
    bundleSid: "bundle_sid",
    inquiryId: "inquiry_id",
    inquirySessionToken: "inquiry_session_token",
  },
};

export const createRegistrationResponseInternalSchema: Schema<CreateRegistrationResponse> =
  s.object<CreateRegistrationResponse>(createRegistrationResponseProperties, {
    additionalProperties: s.json(),
  });

export const createRegistrationResponseSchema: Schema<CreateRegistrationResponse> = s.lazySchema(() =>
  s.object<CreateRegistrationResponse>(
    {
      ...createRegistrationResponseProperties,
      bundleSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^BU[0-9a-fA-F]{32}$")),
    },
    { additionalProperties: s.json() },
  ),
);

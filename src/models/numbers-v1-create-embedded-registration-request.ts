import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type NumbersV1CreateEmbeddedRegistrationRequest = {
  /** The regulation for this registration. */
  regulationId: string;
  /** The regulation version. */
  regulationVersion: number;
  /** Human-readable name for the registration. */
  friendlyName: string;
  /** Email address for registration status notifications. */
  statusNotificationEmail?: string;
  /** The URL of this resource. */
  statusCallbackUrl?: string | null;
  /** Additional comments about the registration. */
  comments?: string;
  /** Theme ID for the Compliance Embeddable UI. */
  themeSetId?: string;
  /**
   * Registration data organized by section (alphanumericSender, business, useCase,
   * authorizedRepresentative, officer, businessAddress).
   */
  data: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const numbersV1CreateEmbeddedRegistrationRequestProperties: s.Shape<NumbersV1CreateEmbeddedRegistrationRequest> =
  {
    regulationId: s.string(),
    regulationVersion: s.int(),
    friendlyName: s.string(),
    statusNotificationEmail: s.optional(s.string()),
    statusCallbackUrl: s.optionalNullable(s.string()),
    comments: s.optional(s.string()),
    themeSetId: s.optional(s.string()),
    data: s.record(s.string(), s.unknown()),
  };

export const numbersV1CreateEmbeddedRegistrationRequestInternalSchema: Schema<NumbersV1CreateEmbeddedRegistrationRequest> =
  s.object<NumbersV1CreateEmbeddedRegistrationRequest>(numbersV1CreateEmbeddedRegistrationRequestProperties, {
    additionalProperties: s.json(),
  });

export const numbersV1CreateEmbeddedRegistrationRequestSchema: Schema<NumbersV1CreateEmbeddedRegistrationRequest> =
  s.lazySchema(() =>
    s.object<NumbersV1CreateEmbeddedRegistrationRequest>(
      {
        ...numbersV1CreateEmbeddedRegistrationRequestProperties,
        regulationId: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RN[0-9a-fA-F]{32}$")),
        regulationVersion: s.int().check(s.gte(1)),
        friendlyName: s.string().check(s.maxLength(255)),
        statusNotificationEmail: s.optional(s.string().check(s.maxLength(255), s.email())),
        statusCallbackUrl: s.optionalNullable(s.string().check(s.url())),
        comments: s.optional(s.string().check(s.maxLength(255))),
        themeSetId: s.optional(s.string().check(s.maxLength(255))),
      },
      { additionalProperties: s.json() },
    ),
  );

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessagingV1DomainDnsValidation = {
  /** The unique string that we created to identify the Domain resource. */
  domainSid?: string | null;
  isValid?: boolean | null;
  reason?: string | null;
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const messagingV1DomainDnsValidationProperties: s.Shape<MessagingV1DomainDnsValidation> = {
  domainSid: s.optionalNullable(s.string()),
  isValid: s.optionalNullable(s.boolean()),
  reason: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    domainSid: "domain_sid",
    isValid: "is_valid",
  },
};

export const messagingV1DomainDnsValidationInternalSchema: Schema<MessagingV1DomainDnsValidation> =
  s.object<MessagingV1DomainDnsValidation>(messagingV1DomainDnsValidationProperties, {
    additionalProperties: s.json(),
  });

export const messagingV1DomainDnsValidationSchema: Schema<MessagingV1DomainDnsValidation> = s.lazySchema(() =>
  s.object<MessagingV1DomainDnsValidation>(
    {
      ...messagingV1DomainDnsValidationProperties,
      domainSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^DN[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

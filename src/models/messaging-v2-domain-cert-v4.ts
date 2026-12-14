import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessagingV2DomainCertV4 = {
  /** The unique string that we created to identify the Domain resource. */
  domainSid?: string | null;
  /** Date that this Domain was last updated. */
  dateUpdated?: Date | null;
  /**
   * Date that the private certificate associated with this domain expires. You will need to update
   * the certificate before that date to ensure your shortened links will continue to work.
   */
  dateExpires?: Date | null;
  /** Date that this Domain was registered to the Twilio platform to create a new Domain object. */
  dateCreated?: Date | null;
  /** Full url path for this domain. */
  domainName?: string | null;
  /** The unique string that we created to identify this Certificate resource. */
  certificateSid?: string | null;
  /**
   * Boolean field that indicates whether the certificate is managed by Twilio or uploaded by the
   * customer.
   */
  managed?: boolean | null;
  /**
   * Boolean field that indicates whether a Twilio managed cert request is in progress or completed.
   * True indicates a request is in progress and false indicates the request has completed or not
   * requested yet.
   */
  requesting?: boolean | null;
  url?: string | null;
  /**
   * Optional JSON field describing the status and upload date of a new certificate in the process
   * of validation
   */
  certInValidation?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const messagingV2DomainCertV4Properties: s.Shape<MessagingV2DomainCertV4> = {
  domainSid: s.optionalNullable(s.string()),
  dateUpdated: s.optionalNullable(s.dateTime()),
  dateExpires: s.optionalNullable(s.dateTime()),
  dateCreated: s.optionalNullable(s.dateTime()),
  domainName: s.optionalNullable(s.string()),
  certificateSid: s.optionalNullable(s.string()),
  managed: s.optionalNullable(s.boolean()),
  requesting: s.optionalNullable(s.boolean()),
  url: s.optionalNullable(s.string()),
  certInValidation: s.optional(s.unknown()),
  _keysMap: {
    domainSid: "domain_sid",
    dateUpdated: "date_updated",
    dateExpires: "date_expires",
    dateCreated: "date_created",
    domainName: "domain_name",
    certificateSid: "certificate_sid",
    certInValidation: "cert_in_validation",
  },
};

export const messagingV2DomainCertV4InternalSchema: Schema<MessagingV2DomainCertV4> =
  s.object<MessagingV2DomainCertV4>(messagingV2DomainCertV4Properties, { additionalProperties: s.json() });

export const messagingV2DomainCertV4Schema: Schema<MessagingV2DomainCertV4> = s.lazySchema(() =>
  s.object<MessagingV2DomainCertV4>(
    {
      ...messagingV2DomainCertV4Properties,
      domainSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^DN[0-9a-fA-F]{32}$")),
      ),
      domainName: s.optionalNullable(s.string().check(s.url())),
      certificateSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CW[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

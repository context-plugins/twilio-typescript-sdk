import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessagingV1DomainConfigMessagingService = {
  /** The unique string that we created to identify the Domain resource. */
  domainSid?: string | null;
  /** The unique string that we created to identify the Domain config (prefix ZK). */
  configSid?: string | null;
  /** The unique string that identifies the messaging service */
  messagingServiceSid?: string | null;
  /**
   * Any requests we receive to this domain that do not match an existing shortened message will be
   * redirected to the fallback url. These will likely be either expired messages, random
   * misdirected traffic, or intentional scraping.
   */
  fallbackUrl?: string | null;
  /**
   * URL to receive click events to your webhook whenever the recipients click on the shortened
   * links.
   */
  callbackUrl?: string | null;
  /**
   * Boolean field to set customer delivery preference when there is a failure in linkShortening
   * service
   */
  continueOnFailure?: boolean | null;
  /** Date this Domain Config was created. */
  dateCreated?: Date | null;
  /** Date that this Domain Config was last updated. */
  dateUpdated?: Date | null;
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const messagingV1DomainConfigMessagingServiceProperties: s.Shape<MessagingV1DomainConfigMessagingService> = {
  domainSid: s.optionalNullable(s.string()),
  configSid: s.optionalNullable(s.string()),
  messagingServiceSid: s.optionalNullable(s.string()),
  fallbackUrl: s.optionalNullable(s.string()),
  callbackUrl: s.optionalNullable(s.string()),
  continueOnFailure: s.optionalNullable(s.boolean()),
  dateCreated: s.optionalNullable(s.dateTime()),
  dateUpdated: s.optionalNullable(s.dateTime()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    domainSid: "domain_sid",
    configSid: "config_sid",
    messagingServiceSid: "messaging_service_sid",
    fallbackUrl: "fallback_url",
    callbackUrl: "callback_url",
    continueOnFailure: "continue_on_failure",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
  },
};

export const messagingV1DomainConfigMessagingServiceInternalSchema: Schema<MessagingV1DomainConfigMessagingService> =
  s.object<MessagingV1DomainConfigMessagingService>(messagingV1DomainConfigMessagingServiceProperties, {
    additionalProperties: s.json(),
  });

export const messagingV1DomainConfigMessagingServiceSchema: Schema<MessagingV1DomainConfigMessagingService> =
  s.lazySchema(() =>
    s.object<MessagingV1DomainConfigMessagingService>(
      {
        ...messagingV1DomainConfigMessagingServiceProperties,
        domainSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^DN[0-9a-fA-F]{32}$")),
        ),
        configSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^ZK[0-9a-fA-F]{32}$")),
        ),
        messagingServiceSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^MG[0-9a-fA-F]{32}$")),
        ),
        fallbackUrl: s.optionalNullable(s.string().check(s.url())),
        callbackUrl: s.optionalNullable(s.string().check(s.url())),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

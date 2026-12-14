import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessagingV1LinkshorteningMessagingService = {
  /** The unique string identifies the domain resource */
  domainSid?: string | null;
  /** The unique string that identifies the messaging service */
  messagingServiceSid?: string | null;
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const messagingV1LinkshorteningMessagingServiceProperties: s.Shape<MessagingV1LinkshorteningMessagingService> =
  {
    domainSid: s.optionalNullable(s.string()),
    messagingServiceSid: s.optionalNullable(s.string()),
    url: s.optionalNullable(s.string()),
    _keysMap: {
      domainSid: "domain_sid",
      messagingServiceSid: "messaging_service_sid",
    },
  };

export const messagingV1LinkshorteningMessagingServiceInternalSchema: Schema<MessagingV1LinkshorteningMessagingService> =
  s.object<MessagingV1LinkshorteningMessagingService>(messagingV1LinkshorteningMessagingServiceProperties, {
    additionalProperties: s.json(),
  });

export const messagingV1LinkshorteningMessagingServiceSchema: Schema<MessagingV1LinkshorteningMessagingService> =
  s.lazySchema(() =>
    s.object<MessagingV1LinkshorteningMessagingService>(
      {
        ...messagingV1LinkshorteningMessagingServiceProperties,
        domainSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^DN[0-9a-fA-F]{32}$")),
        ),
        messagingServiceSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^MG[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

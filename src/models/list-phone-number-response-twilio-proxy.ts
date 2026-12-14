import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  proxyV1ServicePhoneNumberInternalSchema,
  proxyV1ServicePhoneNumberSchema,
  type ProxyV1ServicePhoneNumber,
} from "./proxy-v1-service-phone-number.js";

export type ListPhoneNumberResponseTwilioProxy = {
  phoneNumbers?: ProxyV1ServicePhoneNumber[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPhoneNumberResponseTwilioProxyProperties: s.Shape<ListPhoneNumberResponseTwilioProxy> = {
  phoneNumbers: s.optional(s.array(s.lazy(() => proxyV1ServicePhoneNumberInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    phoneNumbers: "phone_numbers",
  },
};

export const listPhoneNumberResponseTwilioProxyInternalSchema: Schema<ListPhoneNumberResponseTwilioProxy> =
  s.object<ListPhoneNumberResponseTwilioProxy>(listPhoneNumberResponseTwilioProxyProperties, {
    additionalProperties: s.json(),
  });

export const listPhoneNumberResponseTwilioProxySchema: Schema<ListPhoneNumberResponseTwilioProxy> =
  s.lazySchema(() =>
    s.object<ListPhoneNumberResponseTwilioProxy>(
      {
        ...listPhoneNumberResponseTwilioProxyProperties,
        phoneNumbers: s.optional(s.array(s.lazy(() => proxyV1ServicePhoneNumberSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

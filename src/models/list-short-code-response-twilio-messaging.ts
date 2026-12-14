import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messagingV1ServiceShortCodeInternalSchema,
  messagingV1ServiceShortCodeSchema,
  type MessagingV1ServiceShortCode,
} from "./messaging-v1-service-short-code.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListShortCodeResponseTwilioMessaging = {
  shortCodes?: MessagingV1ServiceShortCode[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listShortCodeResponseTwilioMessagingProperties: s.Shape<ListShortCodeResponseTwilioMessaging> = {
  shortCodes: s.optional(s.array(s.lazy(() => messagingV1ServiceShortCodeInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    shortCodes: "short_codes",
  },
};

export const listShortCodeResponseTwilioMessagingInternalSchema: Schema<ListShortCodeResponseTwilioMessaging> =
  s.object<ListShortCodeResponseTwilioMessaging>(listShortCodeResponseTwilioMessagingProperties, {
    additionalProperties: s.json(),
  });

export const listShortCodeResponseTwilioMessagingSchema: Schema<ListShortCodeResponseTwilioMessaging> =
  s.lazySchema(() =>
    s.object<ListShortCodeResponseTwilioMessaging>(
      {
        ...listShortCodeResponseTwilioMessagingProperties,
        shortCodes: s.optional(s.array(s.lazy(() => messagingV1ServiceShortCodeSchema))),
        meta: s.optional(s.lazy(() => metaSchema)),
      },
      { additionalProperties: s.json() },
    ),
  );

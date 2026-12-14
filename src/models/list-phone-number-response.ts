import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  messagingV1ServicePhoneNumberInternalSchema,
  messagingV1ServicePhoneNumberSchema,
  type MessagingV1ServicePhoneNumber,
} from "./messaging-v1-service-phone-number.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";

export type ListPhoneNumberResponse = {
  phoneNumbers?: MessagingV1ServicePhoneNumber[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listPhoneNumberResponseProperties: s.Shape<ListPhoneNumberResponse> = {
  phoneNumbers: s.optional(s.array(s.lazy(() => messagingV1ServicePhoneNumberInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
  _keysMap: {
    phoneNumbers: "phone_numbers",
  },
};

export const listPhoneNumberResponseInternalSchema: Schema<ListPhoneNumberResponse> =
  s.object<ListPhoneNumberResponse>(listPhoneNumberResponseProperties, { additionalProperties: s.json() });

export const listPhoneNumberResponseSchema: Schema<ListPhoneNumberResponse> = s.lazySchema(() =>
  s.object<ListPhoneNumberResponse>(
    {
      ...listPhoneNumberResponseProperties,
      phoneNumbers: s.optional(s.array(s.lazy(() => messagingV1ServicePhoneNumberSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

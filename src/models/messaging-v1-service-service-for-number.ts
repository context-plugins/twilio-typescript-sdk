import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessagingV1ServiceServiceForNumber = {
  /** The SID to identify the number resource. */
  numberSid?: string | null;
  /** The SID of the messaging service that the phone number is in. */
  sid?: string | null;
  /** The string that you assigned to describe the messaging service resource. */
  friendlyName?: string | null;
  /** The absolute URL of the Service resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const messagingV1ServiceServiceForNumberProperties: s.Shape<MessagingV1ServiceServiceForNumber> = {
  numberSid: s.optionalNullable(s.string()),
  sid: s.optionalNullable(s.string()),
  friendlyName: s.optionalNullable(s.string()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    numberSid: "number_sid",
    friendlyName: "friendly_name",
  },
};

export const messagingV1ServiceServiceForNumberInternalSchema: Schema<MessagingV1ServiceServiceForNumber> =
  s.object<MessagingV1ServiceServiceForNumber>(messagingV1ServiceServiceForNumberProperties, {
    additionalProperties: s.json(),
  });

export const messagingV1ServiceServiceForNumberSchema: Schema<MessagingV1ServiceServiceForNumber> =
  s.lazySchema(() =>
    s.object<MessagingV1ServiceServiceForNumber>(
      {
        ...messagingV1ServiceServiceForNumberProperties,
        numberSid: s.optionalNullable(s.string().check(s.minLength(34), s.maxLength(34))),
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^MG[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

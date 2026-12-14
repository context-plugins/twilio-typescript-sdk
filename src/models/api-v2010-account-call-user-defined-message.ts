import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV2010AccountCallUserDefinedMessage = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created User Defined
   * Message.
   */
  accountSid?: string | null;
  /**
   * The SID of the [Call](https://www.twilio.com/docs/voice/api/call-resource) the User Defined
   * Message is associated with.
   */
  callSid?: string | null;
  /** The SID that uniquely identifies this User Defined Message. */
  sid?: string | null;
  /** The date that this User Defined Message was created, given in RFC 2822 format. */
  dateCreated?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV2010AccountCallUserDefinedMessageProperties: s.Shape<ApiV2010AccountCallUserDefinedMessage> = {
  accountSid: s.optionalNullable(s.string()),
  callSid: s.optionalNullable(s.string()),
  sid: s.optionalNullable(s.string()),
  dateCreated: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    callSid: "call_sid",
    dateCreated: "date_created",
  },
};

export const apiV2010AccountCallUserDefinedMessageInternalSchema: Schema<ApiV2010AccountCallUserDefinedMessage> =
  s.object<ApiV2010AccountCallUserDefinedMessage>(apiV2010AccountCallUserDefinedMessageProperties, {
    additionalProperties: s.json(),
  });

export const apiV2010AccountCallUserDefinedMessageSchema: Schema<ApiV2010AccountCallUserDefinedMessage> =
  s.lazySchema(() =>
    s.object<ApiV2010AccountCallUserDefinedMessage>(
      {
        ...apiV2010AccountCallUserDefinedMessageProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        callSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CA[0-9a-fA-F]{32}$")),
        ),
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^KX[0-9a-fA-F]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

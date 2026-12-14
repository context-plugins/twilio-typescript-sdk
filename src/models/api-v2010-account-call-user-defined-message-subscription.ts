import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiV2010AccountCallUserDefinedMessageSubscription = {
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that subscribed to the
   * User Defined Messages.
   */
  accountSid?: string | null;
  /**
   * The SID of the [Call](https://www.twilio.com/docs/voice/api/call-resource) the User Defined
   * Message Subscription is associated with. This refers to the Call SID that is producing the User
   * Defined Messages.
   */
  callSid?: string | null;
  /** The SID that uniquely identifies this User Defined Message Subscription. */
  sid?: string | null;
  /** The date that this User Defined Message Subscription was created, given in RFC 2822 format. */
  dateCreated?: string | null;
  /**
   * The URI of the User Defined Message Subscription Resource, relative to
   * `https://api.twilio.com`.
   */
  uri?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const apiV2010AccountCallUserDefinedMessageSubscriptionProperties: s.Shape<ApiV2010AccountCallUserDefinedMessageSubscription> =
  {
    accountSid: s.optionalNullable(s.string()),
    callSid: s.optionalNullable(s.string()),
    sid: s.optionalNullable(s.string()),
    dateCreated: s.optionalNullable(s.string()),
    uri: s.optionalNullable(s.string()),
    _keysMap: {
      accountSid: "account_sid",
      callSid: "call_sid",
      dateCreated: "date_created",
    },
  };

export const apiV2010AccountCallUserDefinedMessageSubscriptionInternalSchema: Schema<ApiV2010AccountCallUserDefinedMessageSubscription> =
  s.object<ApiV2010AccountCallUserDefinedMessageSubscription>(
    apiV2010AccountCallUserDefinedMessageSubscriptionProperties,
    { additionalProperties: s.json() },
  );

export const apiV2010AccountCallUserDefinedMessageSubscriptionSchema: Schema<ApiV2010AccountCallUserDefinedMessageSubscription> =
  s.lazySchema(() =>
    s.object<ApiV2010AccountCallUserDefinedMessageSubscription>(
      {
        ...apiV2010AccountCallUserDefinedMessageSubscriptionProperties,
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        callSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CA[0-9a-fA-F]{32}$")),
        ),
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^ZY[0-9a-fA-F]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

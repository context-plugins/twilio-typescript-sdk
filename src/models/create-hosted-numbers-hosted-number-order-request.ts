import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  hostedNumberOrderEnumVerificationTypeTwilioNumbersPhonebillSchema,
  type HostedNumberOrderEnumVerificationTypeTwilioNumbersPhonebill,
} from "./hosted-number-order-enum-verification-type-twilio-numbers-phonebill.js";
import {
  smsFallbackMethodTwilioNumbersSchema,
  type SmsFallbackMethodTwilioNumbers,
} from "./sms-fallback-method-twilio-numbers.js";
import { smsMethodTwilioNumbersSchema, type SmsMethodTwilioNumbers } from "./sms-method-twilio-numbers.js";
import {
  statusCallbackMethodTwilioNumbersSchema,
  type StatusCallbackMethodTwilioNumbers,
} from "./status-callback-method-twilio-numbers.js";

export type CreateHostedNumbersHostedNumberOrderRequest = {
  /** The number to host in [+E.164](https://en.wikipedia.org/wiki/E.164) format */
  phoneNumber: string;
  /** Used to specify that the SMS capability will be hosted on Twilio's platform. */
  smsCapability: boolean;
  /**
   * This defaults to the AccountSid of the authorization the user is using. This can be provided to
   * specify a subaccount to add the HostedNumberOrder to.
   */
  accountSid?: string;
  /** A 64 character string that is a human readable text that describes this resource. */
  friendlyName?: string;
  /**
   * Optional. Provides a unique and addressable name to be assigned to this HostedNumberOrder,
   * assigned by the developer, to be optionally used in addition to SID.
   */
  uniqueName?: string;
  /**
   * Optional. A list of emails that the LOA document for this HostedNumberOrder will be carbon
   * copied to.
   */
  ccEmails?: string[];
  /**
   * The URL that Twilio should request when somebody sends an SMS to the phone number. This will be
   * copied onto the IncomingPhoneNumber resource.
   */
  smsUrl?: string;
  /**
   * The HTTP method that should be used to request the SmsUrl. Must be either `GET` or `POST`. This
   * will be copied onto the IncomingPhoneNumber resource.
   */
  smsMethod?: SmsMethodTwilioNumbers;
  /**
   * A URL that Twilio will request if an error occurs requesting or executing the TwiML defined by
   * SmsUrl. This will be copied onto the IncomingPhoneNumber resource.
   */
  smsFallbackUrl?: string;
  /**
   * The HTTP method that should be used to request the SmsFallbackUrl. Must be either `GET` or
   * `POST`. This will be copied onto the IncomingPhoneNumber resource.
   */
  smsFallbackMethod?: SmsFallbackMethodTwilioNumbers;
  /** Optional. The Status Callback URL attached to the IncomingPhoneNumber resource. */
  statusCallbackUrl?: string;
  /** Optional. The Status Callback Method attached to the IncomingPhoneNumber resource. */
  statusCallbackMethod?: StatusCallbackMethodTwilioNumbers;
  /**
   * Optional. The 34 character sid of the application Twilio should use to handle SMS messages sent
   * to this number. If a `SmsApplicationSid` is present, Twilio will ignore all of the SMS urls
   * above and use those set on the application.
   */
  smsApplicationSid?: string;
  /**
   * Optional. A 34 character string that uniquely identifies the Address resource that represents
   * the address of the owner of this phone number.
   */
  addressSid?: string;
  /** Optional. Email of the owner of this phone number that is being hosted. */
  email?: string;
  verificationType?: HostedNumberOrderEnumVerificationTypeTwilioNumbersPhonebill;
  /**
   * Optional. The unique sid identifier of the Identity Document that represents the document for
   * verifying ownership of the number to be hosted. Required when VerificationType is phone-bill.
   */
  verificationDocumentSid?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createHostedNumbersHostedNumberOrderRequestProperties: s.Shape<CreateHostedNumbersHostedNumberOrderRequest> =
  {
    phoneNumber: s.string(),
    smsCapability: s.boolean(),
    accountSid: s.optional(s.string()),
    friendlyName: s.optional(s.string()),
    uniqueName: s.optional(s.string()),
    ccEmails: s.optional(s.array(s.string())),
    smsUrl: s.optional(s.string()),
    smsMethod: s.optional(s.lazy(() => smsMethodTwilioNumbersSchema)),
    smsFallbackUrl: s.optional(s.string()),
    smsFallbackMethod: s.optional(s.lazy(() => smsFallbackMethodTwilioNumbersSchema)),
    statusCallbackUrl: s.optional(s.string()),
    statusCallbackMethod: s.optional(s.lazy(() => statusCallbackMethodTwilioNumbersSchema)),
    smsApplicationSid: s.optional(s.string()),
    addressSid: s.optional(s.string()),
    email: s.optional(s.string()),
    verificationType: s.optional(
      s.lazy(() => hostedNumberOrderEnumVerificationTypeTwilioNumbersPhonebillSchema),
    ),
    verificationDocumentSid: s.optional(s.string()),
  };

export const createHostedNumbersHostedNumberOrderRequestInternalSchema: Schema<CreateHostedNumbersHostedNumberOrderRequest> =
  s.object<CreateHostedNumbersHostedNumberOrderRequest>(
    createHostedNumbersHostedNumberOrderRequestProperties,
    { additionalProperties: s.json() },
  );

export const createHostedNumbersHostedNumberOrderRequestSchema: Schema<CreateHostedNumbersHostedNumberOrderRequest> =
  s.lazySchema(() =>
    s.object<CreateHostedNumbersHostedNumberOrderRequest>(
      {
        ...createHostedNumbersHostedNumberOrderRequestProperties,
        accountSid: s.optional(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        smsUrl: s.optional(s.string().check(s.url())),
        smsFallbackUrl: s.optional(s.string().check(s.url())),
        statusCallbackUrl: s.optional(s.string().check(s.url())),
        smsApplicationSid: s.optional(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AP[0-9a-fA-F]{32}$")),
        ),
        addressSid: s.optional(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AD[0-9a-fA-F]{32}$")),
        ),
        verificationDocumentSid: s.optional(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RI[0-9a-fA-F]{32}$")),
        ),
      },
      { additionalProperties: s.json() },
    ),
  );

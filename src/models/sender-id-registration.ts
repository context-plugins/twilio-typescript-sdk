import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { senderIdPurposeSchema, type SenderIdPurpose } from "./sender-id-purpose.js";
import {
  statusSenderIdRegistrationSchema,
  type StatusSenderIdRegistration,
} from "./status-sender-id-registration.js";

export type SenderIdRegistration = {
  /** Sender ID Registration Application SID */
  applicationSid: string;
  /** Owning Account SID of the Sender ID */
  accountSid: string;
  /** Status of the Sender ID Registration Application */
  status: StatusSenderIdRegistration;
  /** List of Sender ID Registration information */
  registrationInfo: Record<string, unknown>[];
  /** Purpose for using Sender ID */
  purpose?: SenderIdPurpose;
  /** Whether registering on behalf of subsidiary */
  companySubsidiary?: boolean;
  /** List of emails to send Sender ID Application updates */
  emailsForNotification: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const senderIdRegistrationProperties: s.Shape<SenderIdRegistration> = {
  applicationSid: s.string(),
  accountSid: s.string(),
  status: statusSenderIdRegistrationSchema,
  registrationInfo: s.array(s.record(s.string(), s.unknown())),
  purpose: s.optional(s.lazy(() => senderIdPurposeSchema)),
  companySubsidiary: s.optional(s.boolean()),
  emailsForNotification: s.array(s.string()),
  _keysMap: {
    applicationSid: "application_sid",
    accountSid: "account_sid",
    registrationInfo: "registration_info",
    companySubsidiary: "company_subsidiary",
    emailsForNotification: "emails_for_notification",
  },
};

export const senderIdRegistrationInternalSchema: Schema<SenderIdRegistration> =
  s.object<SenderIdRegistration>(senderIdRegistrationProperties, { additionalProperties: s.json() });

export const senderIdRegistrationSchema: Schema<SenderIdRegistration> = s.lazySchema(() =>
  s.object<SenderIdRegistration>(
    {
      ...senderIdRegistrationProperties,
      applicationSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^WF[0-9a-fA-F]{32}$")),
      accountSid: s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      emailsForNotification: s.array(s.string()).check(s.maxLength(5)),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  businessInformationWithManagingCompanyProfileSchema,
  type BusinessInformationWithManagingCompanyProfile,
} from "./business-information-with-managing-company-profile.js";
import { complianceKeywordsSchema, type ComplianceKeywords } from "./compliance-keywords.js";
import { contentExamplesSchema, type ContentExamples } from "./content-examples.js";
import { setupWithRequestTypeSchema, type SetupWithRequestType } from "./setup-with-request-type.js";
import { smsCampaignDetailsSchema, type SmsCampaignDetails } from "./sms-campaign-details.js";
import { stateSchema, type State } from "./state.js";
import { userSignUpSchema, type UserSignUp } from "./user-sign-up.js";

export type CreateShortCodeApplicationResponse = {
  /** The unique identifier of the Short Code Application. */
  sid?: string;
  /** The Application Requirements SID. */
  applicationRequirementsSid?: string;
  /** The version of the application requirements. */
  applicationRequirementsVersion?: number;
  /** The Account SID associated with the application. */
  accountSid?: string;
  /** The Bundle SID for regulatory compliance. */
  bundleSid?: string;
  /** The reviewer of the application. */
  reviewer?: string;
  /** The Zendesk ticket ID associated with the application. */
  zendeskTicketId?: string;
  /** The friendly name of the application. */
  friendlyName?: string;
  /** The notification emails for the application. */
  notificationEmails?: string[];
  /** The ISO country code. */
  isoCountry?: string;
  /** The state of the application. */
  state?: State;
  /** Setup configuration for the application. */
  setup?: SetupWithRequestType;
  /** Business information associated with the application. */
  businessInformation?: BusinessInformationWithManagingCompanyProfile;
  /** User sign-up configuration for the application. */
  userSignUp?: UserSignUp;
  /** Compliance keywords for the application. */
  complianceKeywords?: ComplianceKeywords;
  /** Content examples for the application. */
  contentExamples?: ContentExamples;
  /** SMS campaign details for the application. */
  smsCampaignDetails?: SmsCampaignDetails;
  /** The date and time the application was created. */
  dateCreated?: Date;
  /** The date and time the application was last updated. */
  dateUpdated?: Date;
  /** The identity of the user who created the application. */
  createdBy?: string;
  /** The identity of the user who last updated the application. */
  updatedBy?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createShortCodeApplicationResponseProperties: s.Shape<CreateShortCodeApplicationResponse> = {
  sid: s.optional(s.string()),
  applicationRequirementsSid: s.optional(s.string()),
  applicationRequirementsVersion: s.optional(s.int()),
  accountSid: s.optional(s.string()),
  bundleSid: s.optional(s.string()),
  reviewer: s.optional(s.string()),
  zendeskTicketId: s.optional(s.string()),
  friendlyName: s.optional(s.string()),
  notificationEmails: s.optional(s.array(s.string())),
  isoCountry: s.optional(s.string()),
  state: s.optional(s.lazy(() => stateSchema)),
  setup: s.optional(s.lazy(() => setupWithRequestTypeSchema)),
  businessInformation: s.optional(s.lazy(() => businessInformationWithManagingCompanyProfileSchema)),
  userSignUp: s.optional(s.lazy(() => userSignUpSchema)),
  complianceKeywords: s.optional(s.lazy(() => complianceKeywordsSchema)),
  contentExamples: s.optional(s.lazy(() => contentExamplesSchema)),
  smsCampaignDetails: s.optional(s.lazy(() => smsCampaignDetailsSchema)),
  dateCreated: s.optional(s.dateTime()),
  dateUpdated: s.optional(s.dateTime()),
  createdBy: s.optional(s.string()),
  updatedBy: s.optional(s.string()),
  _keysMap: {
    applicationRequirementsSid: "application_requirements_sid",
    applicationRequirementsVersion: "application_requirements_version",
    accountSid: "account_sid",
    bundleSid: "bundle_sid",
    zendeskTicketId: "zendesk_ticket_id",
    friendlyName: "friendly_name",
    notificationEmails: "notification_emails",
    isoCountry: "iso_country",
    businessInformation: "business_information",
    userSignUp: "user_sign_up",
    complianceKeywords: "compliance_keywords",
    contentExamples: "content_examples",
    smsCampaignDetails: "sms_campaign_details",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
    createdBy: "created_by",
    updatedBy: "updated_by",
  },
};

export const createShortCodeApplicationResponseInternalSchema: Schema<CreateShortCodeApplicationResponse> =
  s.object<CreateShortCodeApplicationResponse>(createShortCodeApplicationResponseProperties, {
    additionalProperties: s.json(),
  });

export const createShortCodeApplicationResponseSchema: Schema<CreateShortCodeApplicationResponse> =
  s.lazySchema(() =>
    s.object<CreateShortCodeApplicationResponse>(
      {
        ...createShortCodeApplicationResponseProperties,
        reviewer: s.optional(s.string().check(s.maxLength(34))),
        zendeskTicketId: s.optional(s.string().check(s.maxLength(34))),
        notificationEmails: s.optional(s.array(s.string()).check(s.maxLength(5))),
        isoCountry: s.optional(s.string().check(s.minLength(2), s.maxLength(2))),
      },
      { additionalProperties: s.json() },
    ),
  );

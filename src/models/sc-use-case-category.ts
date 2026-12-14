import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ScUseCaseCategory = {
  TwoFactorAuthentication: "TWO_FACTOR_AUTHENTICATION",
  AccountNotifications: "ACCOUNT_NOTIFICATIONS",
  CustomerCare: "CUSTOMER_CARE",
  CharityNonprofit: "CHARITY_NONPROFIT",
  DeliveryNotifications: "DELIVERY_NOTIFICATIONS",
  FraudAlertMessaging: "FRAUD_ALERT_MESSAGING",
  Events: "EVENTS",
  HigherEducation: "HIGHER_EDUCATION",
  K12: "K12",
  Marketing: "MARKETING",
  PollingAndVotingNonPolitical: "POLLING_AND_VOTING_NON_POLITICAL",
  PoliticalElectionCampaigns: "POLITICAL_ELECTION_CAMPAIGNS",
  PublicServiceAnnouncement: "PUBLIC_SERVICE_ANNOUNCEMENT",
  SecurityAlert: "SECURITY_ALERT",
} as const;
export type ScUseCaseCategory = (typeof ScUseCaseCategory)[keyof typeof ScUseCaseCategory] | (string & {});

export const scUseCaseCategorySchema: EnumSchema<ScUseCaseCategory> =
  s.enumOf<ScUseCaseCategory>(ScUseCaseCategory);

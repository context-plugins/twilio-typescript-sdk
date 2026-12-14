import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexV1FlexTeamContext = {
  teamSetupComplete?: boolean | null;
  conversationalInsightsEnabled?: boolean | null;
  historicalReportingEnabled?: boolean | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const flexV1FlexTeamContextSchema: Schema<FlexV1FlexTeamContext> = s.object<FlexV1FlexTeamContext>(
  {
    teamSetupComplete: s.optionalNullable(s.boolean()),
    conversationalInsightsEnabled: s.optionalNullable(s.boolean()),
    historicalReportingEnabled: s.optionalNullable(s.boolean()),
    _keysMap: {
      teamSetupComplete: "team_setup_complete",
      conversationalInsightsEnabled: "conversational_insights_enabled",
      historicalReportingEnabled: "historical_reporting_enabled",
    },
  },
  { additionalProperties: s.json() },
);

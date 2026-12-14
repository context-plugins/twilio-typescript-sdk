import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metricEnumStreamDirectionSchema,
  type MetricEnumStreamDirection,
} from "./metric-enum-stream-direction.js";
import { metricEnumTwilioEdgeSchema, type MetricEnumTwilioEdge } from "./metric-enum-twilio-edge.js";

export type InsightsV1CallMetric = {
  /**
   * Timestamp of metric sample. Samples are taken every 10 seconds and contain the metrics for the
   * previous 10 seconds.
   */
  timestamp?: string | null;
  /** The unique SID identifier of the Call. */
  callSid?: string | null;
  /** The unique SID identifier of the Account. */
  accountSid?: string | null;
  edge?: MetricEnumTwilioEdge;
  direction?: MetricEnumStreamDirection;
  /** Contains metrics and properties for the Twilio media gateway of a PSTN call. */
  carrierEdge?: unknown;
  /**
   * Contains metrics and properties for the Twilio media gateway of a SIP Interface or Trunking
   * call.
   */
  sipEdge?: unknown;
  /** Contains metrics and properties for the SDK sensor library for Client calls. */
  sdkEdge?: unknown;
  /** Contains metrics and properties for the Twilio media gateway of a Client call. */
  clientEdge?: unknown;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const insightsV1CallMetricProperties: s.Shape<InsightsV1CallMetric> = {
  timestamp: s.optionalNullable(s.string()),
  callSid: s.optionalNullable(s.string()),
  accountSid: s.optionalNullable(s.string()),
  edge: s.optional(s.lazy(() => metricEnumTwilioEdgeSchema)),
  direction: s.optional(s.lazy(() => metricEnumStreamDirectionSchema)),
  carrierEdge: s.optional(s.unknown()),
  sipEdge: s.optional(s.unknown()),
  sdkEdge: s.optional(s.unknown()),
  clientEdge: s.optional(s.unknown()),
  _keysMap: {
    callSid: "call_sid",
    accountSid: "account_sid",
    carrierEdge: "carrier_edge",
    sipEdge: "sip_edge",
    sdkEdge: "sdk_edge",
    clientEdge: "client_edge",
  },
};

export const insightsV1CallMetricInternalSchema: Schema<InsightsV1CallMetric> =
  s.object<InsightsV1CallMetric>(insightsV1CallMetricProperties, { additionalProperties: s.json() });

export const insightsV1CallMetricSchema: Schema<InsightsV1CallMetric> = s.lazySchema(() =>
  s.object<InsightsV1CallMetric>(
    {
      ...insightsV1CallMetricProperties,
      callSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^CA[0-9a-fA-F]{32}$")),
      ),
      accountSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
    },
    { additionalProperties: s.json() },
  ),
);

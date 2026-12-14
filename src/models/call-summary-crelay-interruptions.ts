import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CallSummaryCrelayInterruptions = {
  /** @default 0 */
  customerToAgent?: number;
  /** @default 0 */
  agentToCustomer?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const callSummaryCrelayInterruptionsSchema: Schema<CallSummaryCrelayInterruptions> =
  s.object<CallSummaryCrelayInterruptions>(
    {
      customerToAgent: s.defaulted(s.int(), 0),
      agentToCustomer: s.defaulted(s.int(), 0),
      _keysMap: {
        customerToAgent: "customer_to_agent",
        agentToCustomer: "agent_to_customer",
      },
    },
    { additionalProperties: s.json() },
  );

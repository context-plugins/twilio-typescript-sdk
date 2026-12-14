import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusStatusOverrideInfoSchema,
  type StatusStatusOverrideInfo,
} from "./status-status-override-info.js";

/** The override status of the country for the sender Id */
export type StatusOverrideInfo = {
  status?: StatusStatusOverrideInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statusOverrideInfoSchema: Schema<StatusOverrideInfo> = s.object<StatusOverrideInfo>(
  {
    status: s.optional(s.lazy(() => statusStatusOverrideInfoSchema)),
  },
  { additionalProperties: s.json() },
);

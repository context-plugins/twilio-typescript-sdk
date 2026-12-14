import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusStatusOverrideInfo = {
  Live: "LIVE",
  NotLive: "NOT_LIVE",
} as const;
export type StatusStatusOverrideInfo =
  | (typeof StatusStatusOverrideInfo)[keyof typeof StatusStatusOverrideInfo]
  | (string & {});

export const statusStatusOverrideInfoSchema: EnumSchema<StatusStatusOverrideInfo> =
  s.enumOf<StatusStatusOverrideInfo>(StatusStatusOverrideInfo);

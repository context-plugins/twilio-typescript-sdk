import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusTwilioFlex = {
  Unknown: "unknown",
  CreationInProgress: "creation-in-progress",
  Ready: "ready",
  CreationFailed: "creation-failed",
  DeletionInProgress: "deletion-in-progress",
  Deleted: "deleted",
  DeletionFailed: "deletion-failed",
} as const;
export type StatusTwilioFlex = (typeof StatusTwilioFlex)[keyof typeof StatusTwilioFlex] | (string & {});

export const statusTwilioFlexSchema: EnumSchema<StatusTwilioFlex> =
  s.enumOf<StatusTwilioFlex>(StatusTwilioFlex);

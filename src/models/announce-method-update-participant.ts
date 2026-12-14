import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method we should use to call `announce_url`. Can be: `GET` or `POST` and defaults to
 * `POST`.
 */
export const AnnounceMethodUpdateParticipant = {
  Get: "GET",
  Post: "POST",
} as const;
export type AnnounceMethodUpdateParticipant =
  | (typeof AnnounceMethodUpdateParticipant)[keyof typeof AnnounceMethodUpdateParticipant]
  | (string & {});

export const announceMethodUpdateParticipantSchema: EnumSchema<AnnounceMethodUpdateParticipant> =
  s.enumOf<AnnounceMethodUpdateParticipant>(AnnounceMethodUpdateParticipant);

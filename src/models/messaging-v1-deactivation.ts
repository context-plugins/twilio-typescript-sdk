import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MessagingV1Deactivation = {
  /**
   * Returns an authenticated url that redirects to a file containing the deactivated numbers for
   * the requested day. This url is valid for up to two minutes.
   */
  redirectTo?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const messagingV1DeactivationProperties: s.Shape<MessagingV1Deactivation> = {
  redirectTo: s.optionalNullable(s.string()),
  _keysMap: {
    redirectTo: "redirect_to",
  },
};

export const messagingV1DeactivationInternalSchema: Schema<MessagingV1Deactivation> =
  s.object<MessagingV1Deactivation>(messagingV1DeactivationProperties, { additionalProperties: s.json() });

export const messagingV1DeactivationSchema: Schema<MessagingV1Deactivation> = s.lazySchema(() =>
  s.object<MessagingV1Deactivation>(
    {
      ...messagingV1DeactivationProperties,
      redirectTo: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

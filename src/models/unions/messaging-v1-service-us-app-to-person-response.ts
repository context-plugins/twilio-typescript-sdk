import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  messagingV1ServiceUsAppToPersonV2InternalSchema,
  messagingV1ServiceUsAppToPersonV2Schema,
  type MessagingV1ServiceUsAppToPersonV2,
} from "../messaging-v1-service-us-app-to-person-v2.js";
import {
  messagingV1ServiceUsAppToPersonInternalSchema,
  messagingV1ServiceUsAppToPersonSchema,
  type MessagingV1ServiceUsAppToPerson,
} from "../messaging-v1-service-us-app-to-person.js";

export type MessagingV1ServiceUsAppToPersonResponse =
  | MessagingV1ServiceUsAppToPersonV2
  | MessagingV1ServiceUsAppToPerson;

export const messagingV1ServiceUsAppToPersonResponseInternalSchema: Schema<MessagingV1ServiceUsAppToPersonResponse> =
  s.of<MessagingV1ServiceUsAppToPersonResponse>(
    s.union([
      s.lazy(() => messagingV1ServiceUsAppToPersonV2InternalSchema),
      s.lazy(() => messagingV1ServiceUsAppToPersonInternalSchema),
    ]),
  );

export const messagingV1ServiceUsAppToPersonResponseSchema: Schema<MessagingV1ServiceUsAppToPersonResponse> =
  s.lazySchema(() =>
    s.of<MessagingV1ServiceUsAppToPersonResponse>(
      s.union([
        s.lazy(() => messagingV1ServiceUsAppToPersonV2Schema),
        s.lazy(() => messagingV1ServiceUsAppToPersonSchema),
      ]),
    ),
  );

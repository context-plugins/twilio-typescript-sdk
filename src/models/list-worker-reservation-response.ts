import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  taskrouterV1WorkspaceWorkerWorkerReservationInternalSchema,
  taskrouterV1WorkspaceWorkerWorkerReservationSchema,
  type TaskrouterV1WorkspaceWorkerWorkerReservation,
} from "./taskrouter-v1-workspace-worker-worker-reservation.js";

export type ListWorkerReservationResponse = {
  reservations?: TaskrouterV1WorkspaceWorkerWorkerReservation[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listWorkerReservationResponseProperties: s.Shape<ListWorkerReservationResponse> = {
  reservations: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceWorkerWorkerReservationInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listWorkerReservationResponseInternalSchema: Schema<ListWorkerReservationResponse> =
  s.object<ListWorkerReservationResponse>(listWorkerReservationResponseProperties, {
    additionalProperties: s.json(),
  });

export const listWorkerReservationResponseSchema: Schema<ListWorkerReservationResponse> = s.lazySchema(() =>
  s.object<ListWorkerReservationResponse>(
    {
      ...listWorkerReservationResponseProperties,
      reservations: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceWorkerWorkerReservationSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

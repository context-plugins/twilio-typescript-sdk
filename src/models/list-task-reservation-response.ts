import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  taskrouterV1WorkspaceTaskTaskReservationInternalSchema,
  taskrouterV1WorkspaceTaskTaskReservationSchema,
  type TaskrouterV1WorkspaceTaskTaskReservation,
} from "./taskrouter-v1-workspace-task-task-reservation.js";

export type ListTaskReservationResponse = {
  reservations?: TaskrouterV1WorkspaceTaskTaskReservation[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listTaskReservationResponseProperties: s.Shape<ListTaskReservationResponse> = {
  reservations: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceTaskTaskReservationInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listTaskReservationResponseInternalSchema: Schema<ListTaskReservationResponse> =
  s.object<ListTaskReservationResponse>(listTaskReservationResponseProperties, {
    additionalProperties: s.json(),
  });

export const listTaskReservationResponseSchema: Schema<ListTaskReservationResponse> = s.lazySchema(() =>
  s.object<ListTaskReservationResponse>(
    {
      ...listTaskReservationResponseProperties,
      reservations: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceTaskTaskReservationSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  taskrouterV1WorkspaceEventInternalSchema,
  taskrouterV1WorkspaceEventSchema,
  type TaskrouterV1WorkspaceEvent,
} from "./taskrouter-v1-workspace-event.js";

export type ListEventResponse = {
  events?: TaskrouterV1WorkspaceEvent[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listEventResponseProperties: s.Shape<ListEventResponse> = {
  events: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceEventInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listEventResponseInternalSchema: Schema<ListEventResponse> = s.object<ListEventResponse>(
  listEventResponseProperties,
  { additionalProperties: s.json() },
);

export const listEventResponseSchema: Schema<ListEventResponse> = s.lazySchema(() =>
  s.object<ListEventResponse>(
    {
      ...listEventResponseProperties,
      events: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceEventSchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

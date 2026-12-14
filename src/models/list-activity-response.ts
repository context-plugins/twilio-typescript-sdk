import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  taskrouterV1WorkspaceActivityInternalSchema,
  taskrouterV1WorkspaceActivitySchema,
  type TaskrouterV1WorkspaceActivity,
} from "./taskrouter-v1-workspace-activity.js";

export type ListActivityResponse = {
  activities?: TaskrouterV1WorkspaceActivity[];
  meta?: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const listActivityResponseProperties: s.Shape<ListActivityResponse> = {
  activities: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceActivityInternalSchema))),
  meta: s.optional(s.lazy(() => metaInternalSchema)),
};

export const listActivityResponseInternalSchema: Schema<ListActivityResponse> =
  s.object<ListActivityResponse>(listActivityResponseProperties, { additionalProperties: s.json() });

export const listActivityResponseSchema: Schema<ListActivityResponse> = s.lazySchema(() =>
  s.object<ListActivityResponse>(
    {
      ...listActivityResponseProperties,
      activities: s.optional(s.array(s.lazy(() => taskrouterV1WorkspaceActivitySchema))),
      meta: s.optional(s.lazy(() => metaSchema)),
    },
    { additionalProperties: s.json() },
  ),
);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directionSchema, type Direction } from "./direction.js";

export type OrderBy = {
  /** Dimension or measure to order by */
  field?: string;
  /** Sort order direction, ascending or descending */
  direction?: Direction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderBySchema: Schema<OrderBy> = s.object<OrderBy>(
  {
    field: s.optional(s.string()),
    direction: s.optional(s.lazy(() => directionSchema)),
  },
  { additionalProperties: s.json() },
);

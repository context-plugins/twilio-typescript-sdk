import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { expressionSchema, type Expression } from "./expression.js";
import { opSchema, type Op } from "./op.js";

export type Filter = {
  op?: Op;
  expressions: Expression[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    op: s.optional(s.lazy(() => opSchema)),
    expressions: s.array(s.lazy(() => expressionSchema)),
  },
  { additionalProperties: s.json() },
);

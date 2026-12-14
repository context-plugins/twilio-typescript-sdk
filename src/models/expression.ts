import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { opSchema, type Op } from "./op.js";

export type Expression = {
  op: Op;
  field: string;
  values?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const expressionSchema: Schema<Expression> = s.object<Expression>(
  {
    op: opSchema,
    field: s.string(),
    values: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);

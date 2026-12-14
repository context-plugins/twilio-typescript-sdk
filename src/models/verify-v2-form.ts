import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formEnumFormTypesSchema, type FormEnumFormTypes } from "./form-enum-form-types.js";

export type VerifyV2Form = {
  /** The Type of this Form. Currently only `form-push` is supported. */
  formType?: FormEnumFormTypes;
  /**
   * Object that contains the available forms for this type. This available forms are given in the
   * standard [JSON Schema](https://json-schema.org/) format
   */
  forms?: unknown;
  /**
   * Additional information for the available forms for this type. E.g. The separator string used
   * for `binding` in a Factor push.
   */
  formMeta?: unknown;
  /** The URL to access the forms for this type. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const verifyV2FormProperties: s.Shape<VerifyV2Form> = {
  formType: s.optional(s.lazy(() => formEnumFormTypesSchema)),
  forms: s.optional(s.unknown()),
  formMeta: s.optional(s.unknown()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    formType: "form_type",
    formMeta: "form_meta",
  },
};

export const verifyV2FormInternalSchema: Schema<VerifyV2Form> = s.object<VerifyV2Form>(
  verifyV2FormProperties,
  { additionalProperties: s.json() },
);

export const verifyV2FormSchema: Schema<VerifyV2Form> = s.lazySchema(() =>
  s.object<VerifyV2Form>(
    {
      ...verifyV2FormProperties,
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

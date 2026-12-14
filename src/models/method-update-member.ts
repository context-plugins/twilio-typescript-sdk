import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * How to pass the update request data. Can be `GET` or `POST` and the default is `POST`. `POST`
 * sends the data as encoded form data and `GET` sends the data as query parameters.
 */
export const MethodUpdateMember = {
  Get: "GET",
  Post: "POST",
} as const;
export type MethodUpdateMember = (typeof MethodUpdateMember)[keyof typeof MethodUpdateMember] | (string & {});

export const methodUpdateMemberSchema: EnumSchema<MethodUpdateMember> =
  s.enumOf<MethodUpdateMember>(MethodUpdateMember);

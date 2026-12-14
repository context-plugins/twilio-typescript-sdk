import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP method we use to call `inbound_request_url`. Can be `GET` or `POST`. */
export const InboundMethod = {
  Get: "GET",
  Post: "POST",
} as const;
export type InboundMethod = (typeof InboundMethod)[keyof typeof InboundMethod] | (string & {});

export const inboundMethodSchema: EnumSchema<InboundMethod> = s.enumOf<InboundMethod>(InboundMethod);

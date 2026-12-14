import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The HTTP method we should use to call `inbound_request_url`. Can be `GET` or `POST` and the
 * default is `POST`.
 */
export const InboundMethodVariantZzbjka = {
  Get: "GET",
  Post: "POST",
} as const;
export type InboundMethodVariantZzbjka =
  | (typeof InboundMethodVariantZzbjka)[keyof typeof InboundMethodVariantZzbjka]
  | (string & {});

export const inboundMethodVariantZzbjkaSchema: EnumSchema<InboundMethodVariantZzbjka> =
  s.enumOf<InboundMethodVariantZzbjka>(InboundMethodVariantZzbjka);

import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  numbersV2AddressInternalSchema,
  numbersV2AddressSchema,
  type NumbersV2Address,
} from "./numbers-v2-address.js";
import { pagingSchema, type Paging } from "./paging.js";

export type NumbersV2AddressList = {
  /** List of address resources. */
  addresses?: NumbersV2Address[];
  /** Paging metadata for the list. */
  paging?: Paging;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const numbersV2AddressListProperties: s.Shape<NumbersV2AddressList> = {
  addresses: s.optional(s.array(s.lazy(() => numbersV2AddressInternalSchema))),
  paging: s.optional(s.lazy(() => pagingSchema)),
};

export const numbersV2AddressListInternalSchema: Schema<NumbersV2AddressList> =
  s.object<NumbersV2AddressList>(numbersV2AddressListProperties, { additionalProperties: s.json() });

export const numbersV2AddressListSchema: Schema<NumbersV2AddressList> = s.lazySchema(() =>
  s.object<NumbersV2AddressList>(
    {
      ...numbersV2AddressListProperties,
      addresses: s.optional(s.array(s.lazy(() => numbersV2AddressSchema))),
    },
    { additionalProperties: s.json() },
  ),
);

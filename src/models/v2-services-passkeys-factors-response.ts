import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  factorEnumFactorStatusesSchema,
  type FactorEnumFactorStatuses,
} from "./factor-enum-factor-statuses.js";
import { factorEnumFactorTypesSchema, type FactorEnumFactorTypes } from "./factor-enum-factor-types.js";

export type V2ServicesPasskeysFactorsResponse = {
  /** A 34 character string that uniquely identifies this Factor. */
  sid?: string | null;
  /** The unique SID identifier of the Account. */
  accountSid?: string | null;
  /** The unique SID identifier of the Service. */
  serviceSid?: string | null;
  /** The unique SID identifier of the Entity. */
  entitySid?: string | null;
  /** Customer unique identity for the Entity owner of the Factor. */
  identity?: string | null;
  /**
   * Contains the `factor_type` specific secret and metadata. The Binding property is ONLY returned
   * upon Factor creation.
   */
  binding?: unknown;
  options?: unknown;
  /**
   * The date that this Factor was created, given in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateCreated?: Date | null;
  /**
   * The date that this Factor was updated, given in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateUpdated?: Date | null;
  /**
   * The friendly name of this Factor. This can be any string up to 64 characters, meant for humans
   * to distinguish between Factors.
   */
  friendlyName?: string | null;
  /** The Status of this Factor. One of `unverified` or `verified`. */
  status?: FactorEnumFactorStatuses;
  /** The Type of this Factor. Currently `push` and `totp` are supported. */
  factorType?: FactorEnumFactorTypes;
  /** An object that contains configurations specific to a `factor_type`. */
  config?: unknown;
  /** Custom metadata associated with the factor. */
  metadata?: unknown;
  /** The URL of this resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v2ServicesPasskeysFactorsResponseProperties: s.Shape<V2ServicesPasskeysFactorsResponse> = {
  sid: s.optionalNullable(s.string()),
  accountSid: s.optionalNullable(s.string()),
  serviceSid: s.optionalNullable(s.string()),
  entitySid: s.optionalNullable(s.string()),
  identity: s.optionalNullable(s.string()),
  binding: s.optional(s.unknown()),
  options: s.optional(s.unknown()),
  dateCreated: s.optionalNullable(s.dateTime()),
  dateUpdated: s.optionalNullable(s.dateTime()),
  friendlyName: s.optionalNullable(s.string()),
  status: s.optional(s.lazy(() => factorEnumFactorStatusesSchema)),
  factorType: s.optional(s.lazy(() => factorEnumFactorTypesSchema)),
  config: s.optional(s.unknown()),
  metadata: s.optional(s.unknown()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    serviceSid: "service_sid",
    entitySid: "entity_sid",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
    friendlyName: "friendly_name",
    factorType: "factor_type",
  },
};

export const v2ServicesPasskeysFactorsResponseInternalSchema: Schema<V2ServicesPasskeysFactorsResponse> =
  s.object<V2ServicesPasskeysFactorsResponse>(v2ServicesPasskeysFactorsResponseProperties, {
    additionalProperties: s.json(),
  });

export const v2ServicesPasskeysFactorsResponseSchema: Schema<V2ServicesPasskeysFactorsResponse> =
  s.lazySchema(() =>
    s.object<V2ServicesPasskeysFactorsResponse>(
      {
        ...v2ServicesPasskeysFactorsResponseProperties,
        sid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^YF[0-9a-fA-F]{32}$")),
        ),
        accountSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
        ),
        serviceSid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^VA[0-9a-fA-F]{32}$")),
        ),
        entitySid: s.optionalNullable(
          s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^YE[0-9a-fA-F]{32}$")),
        ),
        url: s.optionalNullable(s.string().check(s.url())),
      },
      { additionalProperties: s.json() },
    ),
  );

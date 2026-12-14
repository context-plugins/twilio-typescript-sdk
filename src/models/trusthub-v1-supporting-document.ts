import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  supportingDocumentEnumStatusTwilioTrusthubSchema,
  type SupportingDocumentEnumStatusTwilioTrusthub,
} from "./supporting-document-enum-status-twilio-trusthub.js";

export type TrusthubV1SupportingDocument = {
  /** The unique string created by Twilio to identify the Supporting Document resource. */
  sid?: string | null;
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Document
   * resource.
   */
  accountSid?: string | null;
  /** The string that you assigned to describe the resource. */
  friendlyName?: string | null;
  /** The image type uploaded in the Supporting Document container. */
  mimeType?: string | null;
  /** The verification status of the Supporting Document resource. */
  status?: SupportingDocumentEnumStatusTwilioTrusthub;
  /** The type of the Supporting Document. */
  type?: string | null;
  /**
   * The set of parameters that are the attributes of the Supporting Documents resource which are
   * listed in the Supporting Document Types.
   */
  attributes?: unknown;
  /**
   * The date and time in GMT when the resource was created specified in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateCreated?: Date | null;
  /**
   * The date and time in GMT when the resource was last updated specified in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateUpdated?: Date | null;
  /** The absolute URL of the Supporting Document resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const trusthubV1SupportingDocumentProperties: s.Shape<TrusthubV1SupportingDocument> = {
  sid: s.optionalNullable(s.string()),
  accountSid: s.optionalNullable(s.string()),
  friendlyName: s.optionalNullable(s.string()),
  mimeType: s.optionalNullable(s.string()),
  status: s.optional(s.lazy(() => supportingDocumentEnumStatusTwilioTrusthubSchema)),
  type: s.optionalNullable(s.string()),
  attributes: s.optional(s.unknown()),
  dateCreated: s.optionalNullable(s.dateTime()),
  dateUpdated: s.optionalNullable(s.dateTime()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    accountSid: "account_sid",
    friendlyName: "friendly_name",
    mimeType: "mime_type",
    dateCreated: "date_created",
    dateUpdated: "date_updated",
  },
};

export const trusthubV1SupportingDocumentInternalSchema: Schema<TrusthubV1SupportingDocument> =
  s.object<TrusthubV1SupportingDocument>(trusthubV1SupportingDocumentProperties, {
    additionalProperties: s.json(),
  });

export const trusthubV1SupportingDocumentSchema: Schema<TrusthubV1SupportingDocument> = s.lazySchema(() =>
  s.object<TrusthubV1SupportingDocument>(
    {
      ...trusthubV1SupportingDocumentProperties,
      sid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^RD[0-9a-fA-F]{32}$")),
      ),
      accountSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

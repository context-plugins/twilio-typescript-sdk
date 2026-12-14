import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FlexV1PluginPluginVersion = {
  /** The unique string that we created to identify the Flex Plugin Version resource. */
  sid?: string | null;
  /** The SID of the Flex Plugin resource this Flex Plugin Version belongs to. */
  pluginSid?: string | null;
  /**
   * The SID of the [Account](https://www.twilio.com/docs/iam/api/account) that created the Flex
   * Plugin Version resource and owns this resource.
   */
  accountSid?: string | null;
  /** The unique version of this Flex Plugin Version. */
  version?: string | null;
  /** The URL of where the Flex Plugin Version JavaScript bundle is hosted on. */
  pluginUrl?: string | null;
  /** A changelog that describes the changes this Flex Plugin Version brings. */
  changelog?: string | null;
  /** Whether the Flex Plugin Version is validated. The default value is false. */
  private?: boolean | null;
  /** Whether the Flex Plugin Version is archived. The default value is false. */
  archived?: boolean | null;
  validated?: boolean | null;
  /**
   * The date and time in GMT when the Flex Plugin Version was created specified in [ISO
   * 8601](https://en.wikipedia.org/wiki/ISO_8601) format.
   */
  dateCreated?: Date | null;
  /** The absolute URL of the Flex Plugin Version resource. */
  url?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const flexV1PluginPluginVersionProperties: s.Shape<FlexV1PluginPluginVersion> = {
  sid: s.optionalNullable(s.string()),
  pluginSid: s.optionalNullable(s.string()),
  accountSid: s.optionalNullable(s.string()),
  version: s.optionalNullable(s.string()),
  pluginUrl: s.optionalNullable(s.string()),
  changelog: s.optionalNullable(s.string()),
  private: s.optionalNullable(s.boolean()),
  archived: s.optionalNullable(s.boolean()),
  validated: s.optionalNullable(s.boolean()),
  dateCreated: s.optionalNullable(s.dateTime()),
  url: s.optionalNullable(s.string()),
  _keysMap: {
    pluginSid: "plugin_sid",
    accountSid: "account_sid",
    pluginUrl: "plugin_url",
    dateCreated: "date_created",
  },
};

export const flexV1PluginPluginVersionInternalSchema: Schema<FlexV1PluginPluginVersion> =
  s.object<FlexV1PluginPluginVersion>(flexV1PluginPluginVersionProperties, {
    additionalProperties: s.json(),
  });

export const flexV1PluginPluginVersionSchema: Schema<FlexV1PluginPluginVersion> = s.lazySchema(() =>
  s.object<FlexV1PluginPluginVersion>(
    {
      ...flexV1PluginPluginVersionProperties,
      sid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FV[0-9a-fA-F]{32}$")),
      ),
      pluginSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^FP[0-9a-fA-F]{32}$")),
      ),
      accountSid: s.optionalNullable(
        s.string().check(s.minLength(34), s.maxLength(34), s.pattern("^AC[0-9a-fA-F]{32}$")),
      ),
      pluginUrl: s.optionalNullable(s.string().check(s.url())),
      url: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);

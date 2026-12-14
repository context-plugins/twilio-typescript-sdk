import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultTwilioMessaging: (subPath: string) => UrlTemplate;
  defaultTwilioContent: (subPath: string) => UrlTemplate;
  defaultTwilioVerify: (subPath: string) => UrlTemplate;
  defaultTwilioLookups: (subPath: string) => UrlTemplate;
  defaultTwilioNumbers: (subPath: string) => UrlTemplate;
  defaultTwilioVideo: (subPath: string) => UrlTemplate;
  defaultTwilioConversations: (subPath: string) => UrlTemplate;
  defaultTwilioTaskrouter: (subPath: string) => UrlTemplate;
  defaultTwilioTrusthub: (subPath: string) => UrlTemplate;
  defaultTwilioProxy: (subPath: string) => UrlTemplate;
  defaultTwilioStudio: (subPath: string) => UrlTemplate;
  defaultTwilioSync: (subPath: string) => UrlTemplate;
  defaultTwilioFlex: (subPath: string) => UrlTemplate;
  defaultTwilioInsights: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: { baseUrl: s.of(s.defaulted(s.string(), "https://api.twilio.com")) },
  defaultTwilioMessaging: { baseUrl: s.of(s.defaulted(s.string(), "https://messaging.twilio.com")) },
  defaultTwilioContent: { baseUrl: s.of(s.defaulted(s.string(), "https://content.twilio.com")) },
  defaultTwilioVerify: { baseUrl: s.of(s.defaulted(s.string(), "https://verify.twilio.com")) },
  defaultTwilioLookups: { baseUrl: s.of(s.defaulted(s.string(), "https://lookups.twilio.com")) },
  defaultTwilioNumbers: { baseUrl: s.of(s.defaulted(s.string(), "https://numbers.twilio.com")) },
  defaultTwilioVideo: { baseUrl: s.of(s.defaulted(s.string(), "https://video.twilio.com")) },
  defaultTwilioConversations: { baseUrl: s.of(s.defaulted(s.string(), "https://conversations.twilio.com")) },
  defaultTwilioTaskrouter: { baseUrl: s.of(s.defaulted(s.string(), "https://taskrouter.twilio.com")) },
  defaultTwilioTrusthub: { baseUrl: s.of(s.defaulted(s.string(), "https://trusthub.twilio.com")) },
  defaultTwilioProxy: { baseUrl: s.of(s.defaulted(s.string(), "https://proxy.twilio.com")) },
  defaultTwilioStudio: { baseUrl: s.of(s.defaulted(s.string(), "https://studio.twilio.com")) },
  defaultTwilioSync: { baseUrl: s.of(s.defaulted(s.string(), "https://sync.twilio.com")) },
  defaultTwilioFlex: { baseUrl: s.of(s.defaulted(s.string(), "https://flex-api.twilio.com")) },
  defaultTwilioInsights: { baseUrl: s.of(s.defaulted(s.string(), "https://insights.twilio.com")) },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultTwilioMessaging: resolveBaseUrl(defaultTwilioMessagingServer(options)),
    defaultTwilioContent: resolveBaseUrl(defaultTwilioContentServer(options)),
    defaultTwilioVerify: resolveBaseUrl(defaultTwilioVerifyServer(options)),
    defaultTwilioLookups: resolveBaseUrl(defaultTwilioLookupsServer(options)),
    defaultTwilioNumbers: resolveBaseUrl(defaultTwilioNumbersServer(options)),
    defaultTwilioVideo: resolveBaseUrl(defaultTwilioVideoServer(options)),
    defaultTwilioConversations: resolveBaseUrl(defaultTwilioConversationsServer(options)),
    defaultTwilioTaskrouter: resolveBaseUrl(defaultTwilioTaskrouterServer(options)),
    defaultTwilioTrusthub: resolveBaseUrl(defaultTwilioTrusthubServer(options)),
    defaultTwilioProxy: resolveBaseUrl(defaultTwilioProxyServer(options)),
    defaultTwilioStudio: resolveBaseUrl(defaultTwilioStudioServer(options)),
    defaultTwilioSync: resolveBaseUrl(defaultTwilioSyncServer(options)),
    defaultTwilioFlex: resolveBaseUrl(defaultTwilioFlexServer(options)),
    defaultTwilioInsights: resolveBaseUrl(defaultTwilioInsightsServer(options)),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultTwilioMessaging: (subPath) => ({ baseUrl: base.defaultTwilioMessaging, subPath }),
    defaultTwilioContent: (subPath) => ({ baseUrl: base.defaultTwilioContent, subPath }),
    defaultTwilioVerify: (subPath) => ({ baseUrl: base.defaultTwilioVerify, subPath }),
    defaultTwilioLookups: (subPath) => ({ baseUrl: base.defaultTwilioLookups, subPath }),
    defaultTwilioNumbers: (subPath) => ({ baseUrl: base.defaultTwilioNumbers, subPath }),
    defaultTwilioVideo: (subPath) => ({ baseUrl: base.defaultTwilioVideo, subPath }),
    defaultTwilioConversations: (subPath) => ({ baseUrl: base.defaultTwilioConversations, subPath }),
    defaultTwilioTaskrouter: (subPath) => ({ baseUrl: base.defaultTwilioTaskrouter, subPath }),
    defaultTwilioTrusthub: (subPath) => ({ baseUrl: base.defaultTwilioTrusthub, subPath }),
    defaultTwilioProxy: (subPath) => ({ baseUrl: base.defaultTwilioProxy, subPath }),
    defaultTwilioStudio: (subPath) => ({ baseUrl: base.defaultTwilioStudio, subPath }),
    defaultTwilioSync: (subPath) => ({ baseUrl: base.defaultTwilioSync, subPath }),
    defaultTwilioFlex: (subPath) => ({ baseUrl: base.defaultTwilioFlex, subPath }),
    defaultTwilioInsights: (subPath) => ({ baseUrl: base.defaultTwilioInsights, subPath }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return { baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl) };
}

function defaultTwilioMessagingServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultTwilioMessaging.baseUrl.decode(
      options.serverOptions?.defaultTwilioMessaging?.baseUrl,
    ),
  };
}

function defaultTwilioContentServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultTwilioContent.baseUrl.decode(
      options.serverOptions?.defaultTwilioContent?.baseUrl,
    ),
  };
}

function defaultTwilioVerifyServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultTwilioVerify.baseUrl.decode(
      options.serverOptions?.defaultTwilioVerify?.baseUrl,
    ),
  };
}

function defaultTwilioLookupsServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultTwilioLookups.baseUrl.decode(
      options.serverOptions?.defaultTwilioLookups?.baseUrl,
    ),
  };
}

function defaultTwilioNumbersServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultTwilioNumbers.baseUrl.decode(
      options.serverOptions?.defaultTwilioNumbers?.baseUrl,
    ),
  };
}

function defaultTwilioVideoServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultTwilioVideo.baseUrl.decode(
      options.serverOptions?.defaultTwilioVideo?.baseUrl,
    ),
  };
}

function defaultTwilioConversationsServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultTwilioConversations.baseUrl.decode(
      options.serverOptions?.defaultTwilioConversations?.baseUrl,
    ),
  };
}

function defaultTwilioTaskrouterServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultTwilioTaskrouter.baseUrl.decode(
      options.serverOptions?.defaultTwilioTaskrouter?.baseUrl,
    ),
  };
}

function defaultTwilioTrusthubServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultTwilioTrusthub.baseUrl.decode(
      options.serverOptions?.defaultTwilioTrusthub?.baseUrl,
    ),
  };
}

function defaultTwilioProxyServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultTwilioProxy.baseUrl.decode(
      options.serverOptions?.defaultTwilioProxy?.baseUrl,
    ),
  };
}

function defaultTwilioStudioServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultTwilioStudio.baseUrl.decode(
      options.serverOptions?.defaultTwilioStudio?.baseUrl,
    ),
  };
}

function defaultTwilioSyncServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultTwilioSync.baseUrl.decode(
      options.serverOptions?.defaultTwilioSync?.baseUrl,
    ),
  };
}

function defaultTwilioFlexServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultTwilioFlex.baseUrl.decode(
      options.serverOptions?.defaultTwilioFlex?.baseUrl,
    ),
  };
}

function defaultTwilioInsightsServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultTwilioInsights.baseUrl.decode(
      options.serverOptions?.defaultTwilioInsights?.baseUrl,
    ),
  };
}

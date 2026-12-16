<!-- Generated file — do not edit; regenerated with the SDK. -->

# SDK map — Twilio SDK (TypeScript)

> A generated table of contents for this SDK. Consult this map and its sub-pages to learn signatures, request-field placement, error types and server wiring **by lookup**. Model shapes and enum values are *not* duplicated here — the map names the file declaring each type and the schema value exported beside it; read the shape there. The compiler is the backstop: a wrong name fails to build.

|  |  |
| --- | --- |
| SDK display name | Twilio SDK |
| Package | `twilio-sdk` |
| Package version | `1.0.0` |
| API spec version | `1.0.0` |
| Import specifier | `twilio-sdk` — the package root is the **only** entry. Deep imports (`twilio-sdk/models/...`) do not resolve; the `exports` map exposes `.` and `./package.json` and nothing else |
| Module format | dual ESM + CommonJS, as folder dialects (`dist/esm`, `dist/commonjs`), each with its own `package.json` marker. No `.mjs`, `.cjs`, `.d.mts` or `.d.cts` files exist |
| Node floor | `>=20.3` (`engines.node`) |
| TypeScript floor | a resolver that reads `exports` (4.7+), plus whatever the pinned `zod` requires — `zod@4` needs 5.5 or later. The public `.d.ts` chain reaches `zod/v4-mini`, so this is a real constraint rather than a build-tool version |
| Runtime dependency | `zod` (`^4.1.0`), imported as `zod/v4-mini`. The only runtime dependency |
| Generator | APIMatic |

Staleness check: the API spec version above changes when the SDK is regenerated from a new spec. If a lookup here fails to compile, trust the compiler and re-read the source file named in the row.

All `Source` paths on this map and its sub-pages are relative to the **SDK root** — the directory holding this file and `package.json` — never to the page that carries them: a page two directories deep writes exactly what a page at the root would. The package ships its `src/` tree, so the same paths resolve inside `node_modules/twilio-sdk/` too. An import specifier ending `.js` inside that source is the NodeNext spelling of the sibling `.ts` file.

---

## Getting a client

```ts
import { TwilioSdkClient } from "twilio-sdk";

const client = new TwilioSdkClient({
  accountSidAuthToken: { username: "YOUR_USERNAME", password: "YOUR_PASSWORD" },
});
```

The only constructor is `new TwilioSdkClient(options: ClientOptions = {})`, so `new TwilioSdkClient()` is the minimum. Resources are memoized lazy getters on the client — `client.api20100401Account`, `client.api20100401AddOnResult`, `client.api20100401Address`, `client.api20100401AllTime`, `client.api20100401Application`, `client.api20100401AssignedAddOn`, `client.api20100401AssignedAddOnExtension`, `client.api20100401AuthCallsCredentialListMapping`, `client.api20100401AuthCallsIpAccessControlListMapping`, `client.api20100401AuthRegistrationsCredentialListMapping`, `client.api20100401AuthorizedConnectApp`, `client.api20100401AvailablePhoneNumberCountry`, `client.api20100401Balance`, `client.api20100401Call`, `client.api20100401CallNotification`, `client.api20100401CallRecording`, `client.api20100401CallTranscription`, `client.api20100401Conference`, `client.api20100401ConferenceRecording`, `client.api20100401ConnectApp`, `client.api20100401Credential`, `client.api20100401CredentialList`, `client.api20100401CredentialListMapping`, `client.api20100401Daily`, `client.api20100401Data`, `client.api20100401DependentPhoneNumber`, `client.api20100401Domain`, `client.api20100401Event`, `client.api20100401Feedback`, `client.api20100401IncomingPhoneNumber`, `client.api20100401IncomingPhoneNumberLocal`, `client.api20100401IncomingPhoneNumberMobile`, `client.api20100401IncomingPhoneNumberTollFree`, `client.api20100401IpAccessControlList`, `client.api20100401IpAccessControlListMapping`, `client.api20100401Key`, `client.api20100401LastMonth`, `client.api20100401Local`, `client.api20100401MachineToMachine`, `client.api20100401Media`, `client.api20100401MediaInstance`, `client.api20100401Member`, `client.api20100401Message`, `client.api20100401Mobile`, `client.api20100401Monthly`, `client.api20100401National`, `client.api20100401NewKey`, `client.api20100401NewSigningKey`, `client.api20100401Notification`, `client.api20100401OutgoingCallerId`, `client.api20100401Participant`, `client.api20100401Payload`, `client.api20100401Payment`, `client.api20100401Queue`, `client.api20100401Record`, `client.api20100401Recording`, `client.api20100401RecordingTranscription`, `client.api20100401SharedCost`, `client.api20100401ShortCode`, `client.api20100401SigningKey`, `client.api20100401SipIpAddress`, `client.api20100401Siprec`, `client.api20100401Stream`, `client.api20100401ThisMonth`, `client.api20100401Today`, `client.api20100401Token`, `client.api20100401TollFree`, `client.api20100401Transcription`, `client.api20100401Trigger`, `client.api20100401UserDefinedMessage`, `client.api20100401UserDefinedMessageSubscription`, `client.api20100401ValidationRequest`, `client.api20100401Voip`, `client.api20100401Yearly`, `client.api20100401Yesterday`, `client.messagingV1AlphaSender`, `client.messagingV1BrandRegistration`, `client.messagingV1BrandRegistrationOtp`, `client.messagingV1BrandVetting`, `client.messagingV1ChannelSender`, `client.messagingV1Deactivations`, `client.messagingV1DestinationAlphaSender`, `client.messagingV1DomainCerts`, `client.messagingV1DomainConfigApi`, `client.messagingV1DomainConfigMessagingServiceApi`, `client.messagingV1ExternalCampaignApi`, `client.messagingV1LinkshorteningMessagingServiceApi`, `client.messagingV1LinkshorteningMessagingServiceDomainAssociationApi`, `client.messagingV1PhoneNumber`, `client.messagingV1RequestManagedCertApi`, `client.messagingV1ServiceApi`, `client.messagingV1ShortCode`, `client.messagingV1TollfreeVerificationApi`, `client.messagingV1UsAppToPerson`, `client.messagingV1UsAppToPersonUsecase`, `client.messagingV1UsecaseApi`, `client.messagingV1DomainValidateDns`, `client.messagingV2ChannelsSender`, `client.messagingV2TypingIndicator`, `client.messagingV2DomainCerts`, `client.messagingV3TypingIndicator`, `client.contentv1ApprovalCreate`, `client.contentv1ApprovalFetch`, `client.contentv1ContentApi`, `client.contentv1ContentAndApprovalsApi`, `client.contentv1LegacyContentApi`, `client.contentV2Content`, `client.contentV2ContentAndApprovals`, `client.verifyV2AccessToken`, `client.verifyV2Bucket`, `client.verifyV2Challenge`, `client.verifyV2Entity`, `client.verifyV2Factor`, `client.verifyV2FormApi`, `client.verifyV2MessagingConfiguration`, `client.verifyV2NewFactor`, `client.verifyV2Notification`, `client.verifyV2RateLimit`, `client.verifyV2SafelistApi`, `client.verifyV2ServiceApi`, `client.verifyV2Template`, `client.verifyV2Verification`, `client.verifyV2VerificationAttemptApi`, `client.verifyV2VerificationAttemptsSummaryApi`, `client.verifyV2VerificationCheck`, `client.verifyV2Webhook`, `client.verifyV2NewChallenge`, `client.lookupsV1PhoneNumberApi`, `client.lookupsV2PhoneNumber`, `client.numbersV1BulkEligibilityApi`, `client.numbersV1EligibilityApi`, `client.numbersV1PortingPortInApi`, `client.numbersV1PortingPortInPhoneNumberApi`, `client.numbersV1PortingPortabilityApi`, `client.numbersV1PortingWebhookConfigurationApi`, `client.numbersV1PortingWebhookConfigurationDeleteApi`, `client.numbersV1PortingWebhookConfigurationFetchApi`, `client.numbersV1SigningRequestConfigurationApi`, `client.numbersV1SenderIdRegistration`, `client.numbersV1SenderIdRegistrationEmbeddedSession`, `client.numbersV2AuthorizationDocumentApi`, `client.numbersV2BulkHostedNumberOrderApi`, `client.numbersV2Bundle`, `client.numbersV2BundleCloneApi`, `client.numbersV2BundleCopy`, `client.numbersV2DependentHostedNumberOrder`, `client.numbersV2EndUser`, `client.numbersV2EndUserType`, `client.numbersV2Evaluation`, `client.numbersV2HostedNumberOrderApi`, `client.numbersV2ItemAssignment`, `client.numbersV2Regulation`, `client.numbersV2ReplaceItems`, `client.numbersV2SupportingDocument`, `client.numbersV2SupportingDocumentType`, `client.v2ShortCodeApplications`, `client.numbersV3HostedNumbersHostedNumberOrderApi`, `client.videoV1Anonymize`, `client.videoV1CompositionApi`, `client.videoV1CompositionHookApi`, `client.videoV1CompositionSettingsApi`, `client.videoV1Participant`, `client.videoV1PublishedTrack`, `client.videoV1RecordingApi`, `client.videoV1RecordingRules`, `client.videoV1RecordingSettingsApi`, `client.videoV1RoomApi`, `client.videoV1RoomRecording`, `client.videoV1SubscribeRules`, `client.videoV1SubscribedTrack`, `client.videoV1Transcriptions`, `client.conversationsV1AddressConfiguration`, `client.conversationsV1Binding`, `client.conversationsV1ConfigurationApi`, `client.conversationsV1ConversationApi`, `client.conversationsV1ConversationWithParticipantsApi`, `client.conversationsV1CredentialApi`, `client.conversationsV1DeliveryReceipt`, `client.conversationsV1Message`, `client.conversationsV1Notification`, `client.conversationsV1Participant`, `client.conversationsV1ParticipantConversationApi`, `client.conversationsV1RoleApi`, `client.conversationsV1ServiceApi`, `client.conversationsV1UserApi`, `client.conversationsV1UserConversation`, `client.conversationsV1Webhook`, `client.conversationsV2ConfigurationApi`, `client.conversationsV2ConversationApi`, `client.conversationsV2ParticipantApi`, `client.conversationsV2CommunicationApi`, `client.conversationsV2ActionApi`, `client.conversationsV2Operation`, `client.taskrouterV1Activity`, `client.taskrouterV1Event`, `client.taskrouterV1Task`, `client.taskrouterV1TaskChannel`, `client.taskrouterV1TaskQueue`, `client.taskrouterV1TaskQueueBulkRealTimeStatistics`, `client.taskrouterV1TaskQueueCumulativeStatistics`, `client.taskrouterV1TaskQueueRealTimeStatistics`, `client.taskrouterV1TaskQueueStatistics`, `client.taskrouterV1TaskQueuesStatistics`, `client.taskrouterV1TaskReservation`, `client.taskrouterV1Worker`, `client.taskrouterV1WorkerChannel`, `client.taskrouterV1WorkerReservation`, `client.taskrouterV1WorkerStatistics`, `client.taskrouterV1WorkersCumulativeStatistics`, `client.taskrouterV1WorkersRealTimeStatistics`, `client.taskrouterV1WorkersStatistics`, `client.taskrouterV1Workflow`, `client.taskrouterV1WorkflowCumulativeStatistics`, `client.taskrouterV1WorkflowRealTimeStatistics`, `client.taskrouterV1WorkflowStatistics`, `client.taskrouterV1WorkspaceApi`, `client.taskrouterV1WorkspaceCumulativeStatistics`, `client.taskrouterV1WorkspaceRealTimeStatistics`, `client.taskrouterV1WorkspaceStatistics`, `client.trusthubV1ComplianceInquiries`, `client.trusthubV1ComplianceRegistrationInquiries`, `client.trusthubV1ComplianceTollfreeInquiries`, `client.trusthubV1CustomerProfiles`, `client.trusthubV1CustomerProfilesChannelEndpointAssignment`, `client.trusthubV1CustomerProfilesEntityAssignments`, `client.trusthubV1CustomerProfilesEvaluations`, `client.trusthubV1EndUserApi`, `client.trusthubV1EndUserTypeApi`, `client.trusthubV1PoliciesApi`, `client.trusthubV1SupportingDocumentApi`, `client.trusthubV1SupportingDocumentTypeApi`, `client.trusthubV1TrustProducts`, `client.trusthubV1TrustProductsChannelEndpointAssignment`, `client.trusthubV1TrustProductsEntityAssignments`, `client.trusthubV1TrustProductsEvaluations`, `client.proxyV1Interaction`, `client.proxyV1MessageInteraction`, `client.proxyV1Participant`, `client.proxyV1PhoneNumber`, `client.proxyV1ServiceApi`, `client.proxyV1Session`, `client.studioV1Engagement`, `client.studioV1EngagementContext`, `client.studioV1Execution`, `client.studioV1ExecutionContext`, `client.studioV1ExecutionStep`, `client.studioV1ExecutionStepContext`, `client.studioV1FlowApi`, `client.studioV1Step`, `client.studioV1StepContext`, `client.studioV2Execution`, `client.studioV2ExecutionContext`, `client.studioV2ExecutionStep`, `client.studioV2ExecutionStepContext`, `client.studioV2FlowApi`, `client.studioV2FlowRevision`, `client.studioV2FlowTestUserApi`, `client.studioV2FlowValidateApi`, `client.syncV1Document`, `client.syncV1DocumentPermission`, `client.syncV1ServiceApi`, `client.syncV1StreamMessage`, `client.syncV1SyncList`, `client.syncV1SyncListItem`, `client.syncV1SyncListPermission`, `client.syncV1SyncMap`, `client.syncV1SyncMapItem`, `client.syncV1SyncMapPermission`, `client.syncV1SyncStream`, `client.flexV1Assessments`, `client.flexV1ChannelApi`, `client.flexV1ConfigurationApi`, `client.flexV1ConfiguredPlugin`, `client.flexV1FlexFlowApi`, `client.flexV1InsightsAssessmentsCommentApi`, `client.flexV1InsightsConversationsApi`, `client.flexV1InsightsQuestionnairesApi`, `client.flexV1InsightsQuestionnairesCategoryApi`, `client.flexV1InsightsQuestionnairesQuestionApi`, `client.flexV1InsightsSegmentsApi`, `client.flexV1InsightsSessionApi`, `client.flexV1InsightsSettingsAnswerSetsApi`, `client.flexV1InsightsSettingsCommentApi`, `client.flexV1InsightsUserRolesApi`, `client.flexV1InteractionApi`, `client.flexV1InteractionChannel`, `client.flexV1InteractionChannelInvite`, `client.flexV1InteractionChannelParticipant`, `client.flexV1InteractionTransfer`, `client.flexV1PluginApi`, `client.flexV1PluginArchiveApi`, `client.flexV1PluginConfigurationApi`, `client.flexV1PluginConfigurationArchiveApi`, `client.flexV1PluginReleaseApi`, `client.flexV1PluginVersionArchiveApi`, `client.flexV1PluginVersions`, `client.flexV1ProvisioningStatusApi`, `client.flexV1WebChannelApi`, `client.flexV2FlexUserApi`, `client.flexV2WebChannels`, `client.insightsV1Annotation`, `client.insightsV1CallApi`, `client.insightsV1CallSummariesApi`, `client.insightsV1CallSummaryApi`, `client.insightsV1ConferenceApi`, `client.insightsV1ConferenceParticipant`, `client.insightsV1Event`, `client.insightsV1Metric`, `client.insightsV1Participant`, `client.insightsV1Room`, `client.insightsV1Setting`, `client.insightsV1CreateAccountReport`, `client.insightsV1GetAccountReport`, `client.insightsV1CreateInboundPhoneNumbersReport`, `client.insightsV1GetInboundPhoneNumbersReport`, `client.insightsV1CreateOutboundPhoneNumbersReport`, `client.insightsV1GetOutboundPhoneNumbersReport`, `client.twilioInsights` — and their classes are exported only for their merged namespaces and for `instanceof`; their constructors take engine internals that are not exported, so reach a resource only through its getter. 11 operations are methods on the client itself.

All `ClientOptions` fields (source: `src/client-options.ts`; every field is `readonly`):

| Field | Type | Default |
| --- | --- | --- |
| `serverOptions` | the server's base-URL and template-variable overrides | `{}` — the resolver merges the declared defaults in |
| `retry` | `RetryOptions` | the `RetryOptions` defaults below |
| `logging` | `LoggingOptions` | off — the `LoggingOptions` defaults below |
| `hooks` | `HookOptions` | none — the `HookOptions` types below |
| `fetch` | `FetchLike \| undefined` | the global `fetch`, resolved by the transport |
| `accountSidAuthToken` | `BasicAuthCredentials \| undefined` | `TWILIO_SDK_ACCOUNT_SID_AUTH_TOKEN_USERNAME` and `TWILIO_SDK_ACCOUNT_SID_AUTH_TOKEN_PASSWORD`, else unset |

The 1 auth field is optional, and constructing the client fails over one only when a basic-auth username contains a colon. A credential field left unset is read from the environment variables its Default cell names, once, when the client is built. A call whose operation requires a credential that is still unset rejects with `AuthError` before anything is sent. What each one puts on the wire, which operations require it, and the rules for the environment are under Servers & auth.

When no `fetch` is reachable the **constructor** throws `ConfigurationError`, not the first call.

`RetryOptions` fields (source: `src/core/retry.ts`; exported from `twilio-sdk` as a type). Every field is optional, so pass only the fields you change — each one left out takes its default:

| Field | Type | Default |
| --- | --- | --- |
| `timeout` | `number` (ms) | `60_000` |
| `statusCodesToRetry` | `readonly number[]` | `[408, 429, 500, 502, 503, 504]` |
| `httpMethodsToRetry` | `readonly HttpMethod[]` | `["GET", "HEAD", "PUT", "OPTIONS"]` |
| `maxRetries` | `number` | `3` |
| `delay` | `number` (ms) | `1000` |
| `backoffFactor` | `number` | `2` |
| `useExponentialBackoff` | `boolean` | `true` |
| `maxJitter` | `number` (a fraction, `0` to `1`) | `0.25` |
| `onRetry` | `((attempt: RetryAttempt) => void) \| undefined` | unset |

`retry: { maxRetries: 0 }` turns retries off.

A call may override three of these through `RequestOptions.retry`, typed `RequestRetryOptions`: `maxRetries`, `timeout` and `statusCodesToRetry`.

Retry types named by the fields above — public members with their **declared types**, verbatim from source; every member is `readonly`, and both are exported as types:

| Type | Public members | Source |
| --- | --- | --- |
| `RetryAttempt` — the `onRetry` callback argument | `attemptNumber: number` · `delay: number` · `reason: RetryReason` | `src/core/retry.ts` |
| `RetryReason` — narrow on `kind` | `{ kind: "status"; status: number; headers: Headers }` or `{ kind: "fault"; error: ConnectionError \| TimeoutError }`, the two retryable leaves of `TwilioSdkError` | `src/core/retry.ts` |

`LoggingOptions` fields (source: `src/core/logging.ts`; exported from `twilio-sdk` as a type). Every field is optional, so pass only the fields you change — each one left out takes its default:

| Field | Type | Default |
| --- | --- | --- |
| `logger` | `Logger` | `console` |
| `level` | `LogLevel` — `"off" \| "error" \| "warn" \| "info" \| "debug"` | `"off"`; `"debug"` when `logger` is set |
| `logRequestHeaders` | `boolean` | `false` |
| `logResponseHeaders` | `boolean` | `false` |
| `logRequestBody` | `boolean` | `false` |
| `bodySizeLimit` | `number` (bytes of UTF-8) | `32_768` |
| `loggableContentTypes` | `readonly string[]` | `["application/json", "application/x-www-form-urlencoded"]` |
| `redactedHeaders` | `readonly string[]` | `[]` |
| `unmaskHeaders` | `readonly string[]` | `[]` |
| `redactedKeys` | `readonly string[]` | `["sig", "signature", "access_token", "apikey", "api_key", "client_secret", "password", "refresh_token", "code", "assertion", "client_assertion"]` |
| `redactionPlaceholder` | `string` | `"***"` |

A call may override one of these through `RequestOptions.logging`, typed `RequestLoggingOptions`: `level`.

Logging types named by the fields above — their **declared types**, verbatim from source; both are exported as types:

| Type | Public members | Source |
| --- | --- | --- |
| `Logger` — the `logger` field | `error(message: string, details: LogDetails): void` · `warn(message: string, details: LogDetails): void` · `info(message: string, details: LogDetails): void` · `debug(message: string, details: LogDetails): void` | `src/core/logging.ts` |
| `LogDetails` — narrow on `event` | `HttpRequestDetails \| RequestHeadersDetails \| RequestBodyDetails \| HttpResponseDetails \| ResponseHeadersDetails \| HttpRetryingDetails \| HttpFailedDetails`, each exported as a type | `src/core/logging.ts` |

**Hooks.** `ClientOptions.hooks` and `RequestOptions.hooks` each take a `HookOptions`: a `beforeRequest` list and an `afterResponse` list of plain functions (source: `src/core/hooks.ts`). Each `beforeRequest` hook is handed the attempt's `Request`, a `HookContext` and the call's signal once the credential is applied, before the request is logged and sent; set a header on it with `request.headers.set(…)` and return nothing, or return a `Request` to send in its place, built from the one handed in (`new Request(request, { … })`) so it keeps the call's signal. Each `afterResponse` hook is handed the `Response` once its headers arrive, before the retry decision; return nothing to keep it, or return a `Response` to put in its place: the retry decision and the decoder read the returned one, and a hook that returns a different response owns the one it was handed, so it reads it, builds on its body or cancels it. To read the body and keep the response, read `response.clone()`: nothing checks that a hook left the body unread, and one that uses it up without returning another response leaves the client nothing to decode, so the call fails with a `DecodeError`. Reading a clone waits for the whole body, so read only the status and headers of an event stream or a download: a hook that reads either one's clone holds the stream back until it ends and buffers the download whole. The client's hooks run first, then the call's, list by list, each hook handed what the one before it left, and a call's hooks never replace the client's. A hook may return a promise, which is awaited outside `retry.timeout`. Hooks run on every attempt. A hook that throws ends the call with what it threw, unretried. The client's lists are not read when the client is built: each call reads them as it starts. The values are not checked at runtime: one the types rule out, a list that is not iterable or an entry that is not a function, is the platform's `TypeError` from the call. A returned request changes what is sent, not the URL the log lines and the call's errors name.

| Type | Members | Source |
| --- | --- | --- |
| `HookOptions` | `beforeRequest?: readonly BeforeRequestHook[] \| undefined` · `afterResponse?: readonly AfterResponseHook[] \| undefined` | `src/core/hooks.ts` |
| `BeforeRequestHook` | `(request: Request, context: HookContext, signal: AbortSignal) => Request \| void \| Promise<Request \| void>` | `src/core/hooks.ts` |
| `AfterResponseHook` | `(response: Response, context: HookContext, signal: AbortSignal) => Response \| void \| Promise<Response \| void>` | `src/core/hooks.ts` |
| `HookContext` | `method: HttpMethod` · `uri: string` · `options: Omit<RequestOptions, "signal"> \| undefined` | `src/core/hooks.ts` |

All four are exported as types. `uri` is the URL the call dials without its query, the same `uri` its errors carry; a hook's third argument is the call's `signal`, or one that never aborts when the call passed none, and `options` is the call's `RequestOptions`, typed without that `signal`.

**`ClientOptions.fetch` replaces the transport** — a proxy, a custom agent and a mock go here; a header or a metric belongs in a hook. There is no middleware chain. The SDK calls a replacement with one argument, the `Request` of the attempt, and no `init`. A replacement **must forward that `Request`, or its `signal`,** to whatever actually performs the request. Drop the signal and both the per-call signal and `retry.timeout` go inert — the call neither aborts nor times out. To add a header, copy the `Request` with `new Request(request)` and set it on the copy's `headers`: passing `{ headers }` to the copy replaces every header the SDK set rather than adding to them. A replacement may reject with an error of its own when that signal aborts: a timeout is still a `TimeoutError` that is retried, and an abort of `RequestOptions.signal` still rejects with the caller's own `reason`.

**Cancellation.** The `signal` on `RequestOptions` is the per-request cancellation surface. Aborting rejects with the signal's **own `reason`** — whatever you passed to `abort()`, or the platform `DOMException` a bare `abort()` supplies — unwrapped, so it is **not** an `TwilioSdkError` and a `catch` that tests the family must rethrow it. An already-aborted signal rejects immediately. The `retry.timeout` that bounded the attempt is the SDK's own and does stay in the family, as `err.kind === "timeout"`. It starts once the credential is in hand and covers the request up to its response headers — not obtaining the credential and not reading the body, which only the signal bounds, so a body that stalls after its headers holds a call with no signal until the transport gives up.

The entire per-request surface is the optional second argument of every operation:

| Type | Members | Source |
| --- | --- | --- |
| `RequestOptions` | `signal?: AbortSignal \| undefined` · `retry?: RequestRetryOptions` · `logging?: RequestLoggingOptions` · `hooks?: HookOptions` | `src/core/api-request.ts` |
| `RequestRetryOptions` — `Pick<RetryOptions, "maxRetries" \| "timeout" \| "statusCodesToRetry">` | `maxRetries?: number` · `timeout?: number` · `statusCodesToRetry?: readonly number[]` | `src/core/retry.ts` |
| `RequestLoggingOptions` — `Pick<LoggingOptions, "level">` | `level?: LogLevel` | `src/core/logging.ts` |

**A per-call `retry` is merged field by field over the client's resolved policy**, so `{ retry: { maxRetries: 0 } }` changes that one field for that one call and leaves every other call alone.

**Not on this SDK.** These are absent by design, not undocumented. This table ships with `src/core/` and is versioned with it.

| You might reach for | Reality |
| --- | --- |
| middleware, interceptors, `onError` | none. `hooks` gives `beforeRequest` and `afterResponse`, above; nothing wraps the call, and an attempt with no response reaches no `afterResponse` hook |
| SSE, `text/event-stream` | no event streams. Every decoder reads the body to completion, bar a binary success, which hands its stream over unread |
| multipart <em>responses</em>, XML bodies | none. A multipart reply is not decoded and an XML body is not sent — an operation declaring either is still emitted, with no body to supply or read |
| per-request `headers`, `baseUrl`, idempotency key | not as fields. `RequestOptions` is `{ signal, retry, logging, hooks }`; a call's `beforeRequest` hook can set a header, the minted `Idempotency-Key` included, and a base URL cannot be set per call. Create a replacement key once per call, outside the hook: a hook runs on every attempt, so a key made inside it differs on each retry |
| the raw `fetch` `Response` | deliberately unreachable. `status` and `headers` are on `asApiResult()` and on a thrown `ResponseError` |

---

## Error-handling model (read once — applies to every operation)

Operations are **throw-based**, and every **operational** failure belongs to **one family**: `TwilioSdkError`, a union over seven leaves, so one `instanceof TwilioSdkError` sees all of them. It is not the whole escape set — four throwables sit outside it, enumerated below. Every leaf names the call it raised — `err.method` and `err.uri` — and `message` opens with that name. `instanceof` is reliable **within one dialect**: a process that loads both — `import` in one file, `require` in another — gets two independent copies of every error class, and `instanceof` across that boundary is `false`. Narrow on `err.kind` there, or on `err.name`, which is stable across copies.

Core types (public members with their declared types; all are `readonly`):

| Type | Public members | Source |
| --- | --- | --- |
| `TwilioSdkError` (declared as `CoreError`) | `kind: ErrorKind` · `method: HttpMethod` · `uri: string` · `message` · `cause` — the union every failure below belongs to | `src/core/errors.ts` |
| `ResponseError` | the rung the server answered on, `ApiError \| DecodeError`; adds `status: number` · `headers: Headers` | `src/core/errors.ts` |
| `ApiError` | `kind: "api"` · `payload` — the open arm, whose `kind` is `string`. **Not generic**: a typed operation's subclass redeclares `payload` with its own literal arms | `src/core/api-error.ts` |
| `TimeoutError` | `kind: "timeout"` · `timeout: number` | `src/core/errors.ts` |
| `DecodeError`, `EncodeError`, `ConnectionError`, `AuthError`, `PaginationError` | their `kind`, and nothing beyond the two rows above | `src/core/errors.ts` |
| `Declared<K, B>` | `kind: K` · `body: B` | `src/core/api-error.ts` |
| `Undeclared` | `kind: "undeclared"` · `rawBody: ArrayBuffer` — the last arm of every error class, carrying the untouched bytes of a status no arm covers, a middleware's included | `src/core/api-error.ts` |
| `ApiResult<T, E>` | on success `{ ok: true; status; headers; value: T }`, on failure `{ ok: false; status; headers; message: string; method: HttpMethod; uri: string; payload: P }`, `P` being the error class's payload union — the failure branch carries the error's own members, never the error object | `src/core/api-promise.ts` |

`TwilioSdkError` and `ResponseError` are each a **type and a value**: the type is the union, the value is the abstract class every leaf extends, so `instanceof` and `err.kind` select the same set. Neither can be constructed or extended. `uri` is the absolute URL the call dialled, with the server variables expanded and the path parameters filled. It carries no query, fragment or userinfo, so no query parameter reaches it. One failure names an unresolved URI: a path parameter rejected by its schema arrives as an `EncodeError` whose `uri` still shows the unfilled `{braces}` — an `undefined` one included, since a path parameter is always required, so its schema rejects it first.

`ErrorKind` is closed, so a `switch` over `err.kind` is exhaustive:

| `err.kind` | What happened | Adds |
| --- | --- | --- |
| `"api"` | the API answered with an error status | `status` · `headers` · `payload` |
| `"decode"` | the answer could not be turned into the declared value — the body was not JSON, failed its schema, arrived where none is declared, or died mid-read after the response line; `cause` carries the underlying failure | `status` · `headers` |
| `"encode"` | a request value did not match its declared type, so **nothing was sent**. `cause` is the `SchemaError` that rejected it | — |
| `"connection"` | `fetch` rejected before a response line arrived | — |
| `"timeout"` | `ClientOptions.retry.timeout` elapsed. `timeout` is the budget that ran out | `timeout` |
| `"auth"` | a credential the operation requires is **not configured**, so nothing was sent, or could not be **obtained**, per the paragraph below | — |
| `"pagination"` | a next link the API sent resolved to another origin, or was not a URL, so the walk stopped there. Raised inside a paged loop, after the page that carried the link; `uri` names the link, or the page that carried it when the link is not a URL | — |

**Four throwables sit outside the family**, so `instanceof TwilioSdkError` is `false` on each and a `catch` that tests it has to rethrow what is left. `ConfigurationError` comes out of the **`TwilioSdkClient` constructor**, synchronously and before any `ApiPromise` exists: no reachable `fetch`, a `accountSidAuthToken.username` containing a colon (invalid per RFC 7617 §2, because the first colon separates user-id from password), or a `ClientOptions.retry` or `ClientOptions.logging` whose reads throw. One call can reject with it too: a `RequestOptions.retry` or `RequestOptions.logging` whose reads throw. Either way the failed read is on `cause`. `SchemaError` is what a codec throws when called directly — `accountTypeSchema.decode(json)` — so it names no call; through an operation the same failure arrives one level down, on `DecodeError.cause` or `EncodeError.cause`, and a `serverOptions` override whose value is not a string raises it from the constructor too. Bugs stay outside the family and reach you raw — an unparseable `baseUrl` is a `TypeError`. And a caller abort arrives as the signal's own `reason`, unwrapped. The first two are exported from the package root; the other two are not ours to export.

**`AuthError` is about having and obtaining a credential, never about being refused one.** It is raised before anything is sent when a credential the operation requires is not configured, and its message names what to set: every missing member of a requirement that needs several, every alternative of one that accepts any of several. A 401 *from the API* is an `ApiError` like any other status.

```ts
try {
  const response = await client.createLookupPhoneNumberOverrides({
    field: "some example string",
    phoneNumber: "some example string",
  });
} catch (err) {
  if (err instanceof TwilioSdkError) {
    switch (err.kind) {
      case "api":
        // TODO: the API answered with an error status — read err.status and err.payload
        break;
      case "decode":
        // TODO: the answer did not fit the spec — read err.status and err.cause
        break;
      case "encode":
        // TODO: nothing was sent — err.cause is the SchemaError that rejected the value
        break;
      case "connection":
      case "timeout":
      case "auth":
        // TODO: no response was produced — err.kind says which
        break;
      case "pagination":
        // TODO: the walk stopped at a next link it could not follow — err.uri says where
        break;
    }
  } else {
    throw err;
  }
}
```

**Narrowing the payload.** A typed subclass declares its arms as literals, so `switch (err.payload.kind)` narrows `payload.body` to exactly one model. The `kind` is named after the arm's **body**, *not* its status code: a body that references a model takes that model's name in lower camel, any other body `error{Status}`, and a second arm that would land on the same name takes a numeric suffix. On the base `ApiError` — what an operation with no declared error bodies rejects with — `payload.kind` is `string`, so comparing it to `"undeclared"` narrows **nothing**: use `"rawBody" in err.payload`. Which arms an operation declares, with the status each covers, is the **Error arms** bullet on its page below.

**Matcher precedence** for a subclass with several arms, in two passes: an exact numeric status is looked up across the whole table **first**, then the first covering `[lo, hi]` range. A body that does not fit the arm it matched is a `DecodeError`. A status no row covers is the `"undeclared"` arm with its bytes untouched — a spec's `default` response is not a row, so a gateway's or a WAF's own status lands there rather than failing the `default` schema.

**The non-throwing form exists on every operation.** `.asApiResult()` returns `ApiResult<T, E>` and does **not** reject for an HTTP error status — every other failure still rejects, `DecodeError` included, so the `catch` stays. It must be called on the value the operation returned: `ApiPromise` overrides `Symbol.species`, so `.then()`, `.catch()` and `.finally()` hand back a plain `Promise` and the method is gone.

```ts
try {
  const result = await client
    .createLookupPhoneNumberOverrides({ field: "some example string", phoneNumber: "some example string" })
    .asApiResult();
  // TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
  if (result.ok) {
    // TODO: Use 'result.value' — what this operation resolves to
  } else {
    // TODO: Use 'result.message', 'result.method' and 'result.uri', and narrow 'result.payload'
  }
} catch (err) {
  if (err instanceof TwilioSdkError) {
    // TODO: no error status was produced — err.kind says which failure this is
  } else {
    throw err;
  }
}
```

`result.payload` is the same payload union a thrown `ApiError` carries on `err.payload`, and `result.message`, `result.method` and `result.uri` are that error's own members — so the **Error arms** bullet on an operation's page enumerates the payload either way, and the `catch` above it is for the rest of the family. `result.method` and `result.uri` are named on this map alone.

Of **898 operations**, **39** declare typed error bodies and **859** reject with the base `ApiError`, whose payload is always the `"undeclared"` arm.

---

## Operations — by resource (319 groups, 898 operations)

Each page below carries one block per operation, with bullets in the fixed order **Server**, **Signature**, **Wire**, **Auth**, **Request body**, **SDK-sent**, **Returns**, **Error**, **Error arms**, then a **Fields** table mapping every request field to the channel it travels on, and a **Type sources** table naming the declaring file and schema value of every type the operation mentions. With `api-reference.md` documenting operations only, that table is the route from an operation to the file declaring what it takes.

**Each block states what is specific to its operation. Everything in the table below holds for EVERY operation unless that operation says otherwise, so a block silent on one of these points is telling you the default here applies — take it and move on rather than opening the source to confirm it.**

| Applies to every operation | Stated where | A block departs from it only by |
| --- | --- | --- |
| **Call shape `op(request, options?)`** — one flat request object first, the per-call options second. When the request type has no required field the request is `request?:` and may be omitted — `client.createBulkLookup()` sends what `client.createBulkLookup({})` sends; 94 of the 898 operations are in that case. There is no positional overload. What the second argument carries is a `signal`, a `retry` override and a log level; a per-call base URL, header or auth override does not exist | here, Getting a client | never — it always holds |
| **The request object is flat and channel-blind.** A field named `body` *is* the whole request body; every other field is fanned out to path, query, header or form by the SDK. Nothing in the object is nested by channel | here | never — the **Fields** table `Channel` column always resolves it |
| **Throw-based, returning `ApiPromise<T, E>`.** `await` it for `T`; call `.asApiResult()` on the returned value for the non-throwing `ApiResult<T, E>`. No operation is result-only | here, Error-handling model | the operation is paged — it returns a `Pageable<TPage, TItem, E>`: a loop over it throws `E` at the first error status, and `.asApiResult()` on the returned value is the form whose `.pages()` yields one `ApiResult<TPage, E>` per page |
| **`E` is the base `ApiError`** and the payload is always the `"undeclared"` arm | Error-handling model | the spec declared error bodies — the **Error** bullet names a subclass and an **Error arms** bullet gives each arm's tag, status and body |
| **The request body and its media type are stated on every block**, by a **Request body** bullet that is never omitted. `none` means no body **and no `Content-Type` header**, and a named media type means the body is **required** — the request type's field is not optional | here | the spec declared the body optional — the bullet adds **Optional**, the field is `field?:`, and omitting it sends no body and no `Content-Type` header at all |
| **No SDK paging helper** — the call returns one `ApiPromise`, not a `Pageable`, so the SDK never fetches a second page for you. | here; **typescript-configuration-resilience** § *Pagination* (how to loop pages yourself, and the page cap) | the operation is paged — it returns a `Pageable` and its **Returns** bullet names the strategy |
| **Resolves once, to one whole value** — except a binary body, which resolves to a stream the caller reads. No SSE and no partial results | here, Not on this SDK | the operation is paged — it returns a `Pageable`, the first request goes out when a loop starts, and each page resolves on its own as the loop reaches it. Its **Returns** bullet says so |
| **Six identity headers ride every request** — `User-Agent`, `X-APIMatic-Lang`, `X-APIMatic-Package-Version`, `X-APIMatic-Gen-Version`, `X-APIMatic-OS` and `X-APIMatic-Runtime`. They identify the generated SDK, so **no option configures them** | here | the operation declared a header of the same name — the operation's layer is folded after the client's, so its value wins |
| **A fresh `Idempotency-Key` rides every non-GET call that does not declare that header itself**, minted per call in the operation's own header layer. It makes a *replayed* request safe, not a repeated one — a value that changes per call deduplicates nothing, so it is no substitute for a key the API documents. **No option sets it directly, and a call's `beforeRequest` hook can replace it**; once minted it is always sent — a runtime with no `crypto` global mints it from `Math.random` mixed with the clock and a per-process counter | here | the operation is a GET, or declared that header itself — then its own value stands and nothing is minted |
| **Server group `default`** | here, Servers & auth | the operation is on another group — its block carries a **Server** bullet |
| **Every operation states its auth requirement**, by an **Auth** bullet that is never omitted — one scheme, a composition over schemes, or `none` for a public operation; a client-credentials scheme names the scopes the operation asks for, and a requirement that also admits anonymous callers ends `or anonymous` | here, Servers & auth | never — the bullet is always present |
| **Every value is schema-encoded before the request is built** — a wrong type or format rejects and nothing is sent. **An omitted field that has a default is still sent, with that default**, filled by the SDK rather than by the server | here | the field has a default — it appears in the **Fields** table `Default` column |
| **Field names are TypeScript camelCase and the wire name is the same** | here | some field differs — the **Fields** table gains a `Wire` column, where an em dash means "same as the field name" |
| **Arrays repeat their key and objects bracket-expand** | the serialization block below | a query field declares a style — the **Fields** table gains a `Style` column naming it |

**Wire serialization, once, for every channel** (source: `src/core/param-value.ts`, `src/core/url.ts`, `src/core/headers.ts`, `src/core/params.ts`). This block ships with `src/core/` and is versioned with it:

- **`path`** takes no style. An array is comma-joined with each element percent-encoded **separately**; an object becomes one percent-encoded JSON document inside the segment. A field whose encoded value is `undefined` throws `TypeError` naming the unfilled placeholder — a guard no operation reaches, since a path parameter is always required and its schema rejects `undefined` first, as an `EncodeError`; `null` collapses the segment.
- **`header`** takes no style. An array is comma-joined un-encoded (OpenAPI `simple`). `undefined` says nothing, while `null` and an empty array are tombstones that remove the header. Later layers win by **lowercased** name, in the order body content type, then client defaults, then operation.
- **`query`** and **`form`** repeat an array's key and bracket-expand an object at any depth (`filter[status]=open`, `ranges[amount][min]=10`). An array of *objects* bracket-expands per element with **no index**, so element boundaries collapse.
- A **`query`** field whose **Style** is `csv`, `ssv` or `psv` is sent as **one** value instead: an array's elements, or an object's keys and values in turn (`color=R,100,G,200`), each percent-encoded on its own and joined on a comma, a space or a pipe. The comma travels **literally**, so a comma inside an item stays `%2C` (`tags=a%2Cb,c`); the space and the pipe go out as `%20` and `%7C` (`ids=1%202`, `codes=x%7Cy`). A nullish element keeps its position as an empty item (`a,,b`) and a nullish property is skipped; an empty array, or an object with no property left, sends no key. An element or property that is itself an object or array is written as its own JSON text.
- A **`query`** field whose **Style** is `spread` is written with no `name` and has no key of its own: each of the object's properties is sent as a top-level key (`status=open`), in the form an unstyled field of that name would take. A nullish property is skipped, and an object with none left sends nothing.
- Nullish **fields** are dropped from every channel except `path`, where `null` collapses the segment. A nullish array **element** is dropped, so an all-nullish array emits no key at all.
- `form` bodies use RFC 1866 encoding (space becomes `+`); `query` uses `%20`. On the wire both key and value go through `encodeURIComponent`, plus a further escape of `!`, `'`, `(`, `)` and `*`.

**The verb and route are on the pages below**, where a map for a language whose method names are derived from the route can leave them to the source. A TypeScript method name carries none of it, and a `path` field row is unreadable without the route template it fills.

**Endpoint prose is not on this map.** Where the *semantics* of an operation decide what you must pass — a field whose value changes server-side behaviour, an ordering or exclusivity rule between fields — read `api-reference.md`, whose entries are keyed by the same signature these pages print. Blocks here give you the contract: names, channels, types, defaults, errors.

| Resource (`client.X`) | Ops | Operations | Page |
| --- | --- | --- | --- |
| `client` (ungrouped) | 11 | `createBulkLookup` · `createLookupPhoneNumberOverrides` · `deleteLookupPhoneNumberOverrides` · `deleteLookupRateLimit` · `fetchLookupAccountRateLimits` · `fetchLookupPhoneNumberOverrides` · `fetchLookupRateLimit` · `updateChallengePasskeys` · `updateLookupPhoneNumberOverrides` · `updateLookupRateLimit` · `updatePasskeysFactor` | [map/operations/client.md](map/operations/client.md) |
| `api20100401Account` | 4 | `createAccount` · `fetchAccount` · `listAccount` · `updateAccount` | [map/operations/api20100401-account.md](map/operations/api20100401-account.md) |
| `api20100401AddOnResult` | 3 | `deleteRecordingAddOnResult` · `fetchRecordingAddOnResult` · `listRecordingAddOnResult` | [map/operations/api20100401-add-on-result.md](map/operations/api20100401-add-on-result.md) |
| `api20100401Address` | 5 | `createAddress` · `deleteAddress` · `fetchAddress` · `listAddress` · `updateAddress` | [map/operations/api20100401-address.md](map/operations/api20100401-address.md) |
| `api20100401AllTime` | 1 | `listUsageRecordAllTime` | [map/operations/api20100401-all-time.md](map/operations/api20100401-all-time.md) |
| `api20100401Application` | 5 | `createApplication` · `deleteApplication` · `fetchApplication` · `listApplication` · `updateApplication` | [map/operations/api20100401-application.md](map/operations/api20100401-application.md) |
| `api20100401AssignedAddOn` | 4 | `createIncomingPhoneNumberAssignedAddOn` · `deleteIncomingPhoneNumberAssignedAddOn` · `fetchIncomingPhoneNumberAssignedAddOn` · `listIncomingPhoneNumberAssignedAddOn` | [map/operations/api20100401-assigned-add-on.md](map/operations/api20100401-assigned-add-on.md) |
| `api20100401AssignedAddOnExtension` | 2 | `fetchIncomingPhoneNumberAssignedAddOnExtension` · `listIncomingPhoneNumberAssignedAddOnExtension` | [map/operations/api20100401-assigned-add-on-extension.md](map/operations/api20100401-assigned-add-on-extension.md) |
| `api20100401AuthCallsCredentialListMapping` | 4 | `createSipAuthCallsCredentialListMapping` · `deleteSipAuthCallsCredentialListMapping` · `fetchSipAuthCallsCredentialListMapping` · `listSipAuthCallsCredentialListMapping` | [map/operations/api20100401-auth-calls-credential-list-mapping.md](map/operations/api20100401-auth-calls-credential-list-mapping.md) |
| `api20100401AuthCallsIpAccessControlListMapping` | 4 | `createSipAuthCallsIpAccessControlListMapping` · `deleteSipAuthCallsIpAccessControlListMapping` · `fetchSipAuthCallsIpAccessControlListMapping` · `listSipAuthCallsIpAccessControlListMapping` | [map/operations/api20100401-auth-calls-ip-access-control-list-mapping.md](map/operations/api20100401-auth-calls-ip-access-control-list-mapping.md) |
| `api20100401AuthRegistrationsCredentialListMapping` | 4 | `createSipAuthRegistrationsCredentialListMapping` · `deleteSipAuthRegistrationsCredentialListMapping` · `fetchSipAuthRegistrationsCredentialListMapping` · `listSipAuthRegistrationsCredentialListMapping` | [map/operations/api20100401-auth-registrations-credential-list-mapping.md](map/operations/api20100401-auth-registrations-credential-list-mapping.md) |
| `api20100401AuthorizedConnectApp` | 2 | `fetchAuthorizedConnectApp` · `listAuthorizedConnectApp` | [map/operations/api20100401-authorized-connect-app.md](map/operations/api20100401-authorized-connect-app.md) |
| `api20100401AvailablePhoneNumberCountry` | 2 | `fetchAvailablePhoneNumberCountry` · `listAvailablePhoneNumberCountry` | [map/operations/api20100401-available-phone-number-country.md](map/operations/api20100401-available-phone-number-country.md) |
| `api20100401Balance` | 1 | `fetchBalance` | [map/operations/api20100401-balance.md](map/operations/api20100401-balance.md) |
| `api20100401Call` | 5 | `createCall` · `deleteCall` · `fetchCall` · `listCall` · `updateCall` | [map/operations/api20100401-call.md](map/operations/api20100401-call.md) |
| `api20100401CallNotification` | 2 | `fetchCallNotification` · `listCallNotification` | [map/operations/api20100401-call-notification.md](map/operations/api20100401-call-notification.md) |
| `api20100401CallRecording` | 5 | `createCallRecording` · `deleteCallRecording` · `fetchCallRecording` · `listCallRecording` · `updateCallRecording` | [map/operations/api20100401-call-recording.md](map/operations/api20100401-call-recording.md) |
| `api20100401CallTranscription` | 2 | `createRealtimeTranscription` · `updateRealtimeTranscription` | [map/operations/api20100401-call-transcription.md](map/operations/api20100401-call-transcription.md) |
| `api20100401Conference` | 3 | `fetchConference` · `listConference` · `updateConference` | [map/operations/api20100401-conference.md](map/operations/api20100401-conference.md) |
| `api20100401ConferenceRecording` | 4 | `deleteConferenceRecording` · `fetchConferenceRecording` · `listConferenceRecording` · `updateConferenceRecording` | [map/operations/api20100401-conference-recording.md](map/operations/api20100401-conference-recording.md) |
| `api20100401ConnectApp` | 4 | `deleteConnectApp` · `fetchConnectApp` · `listConnectApp` · `updateConnectApp` | [map/operations/api20100401-connect-app.md](map/operations/api20100401-connect-app.md) |
| `api20100401Credential` | 5 | `createSipCredential` · `deleteSipCredential` · `fetchSipCredential` · `listSipCredential` · `updateSipCredential` | [map/operations/api20100401-credential.md](map/operations/api20100401-credential.md) |
| `api20100401CredentialList` | 5 | `createSipCredentialList` · `deleteSipCredentialList` · `fetchSipCredentialList` · `listSipCredentialList` · `updateSipCredentialList` | [map/operations/api20100401-credential-list.md](map/operations/api20100401-credential-list.md) |
| `api20100401CredentialListMapping` | 4 | `createSipCredentialListMapping` · `deleteSipCredentialListMapping` · `fetchSipCredentialListMapping` · `listSipCredentialListMapping` | [map/operations/api20100401-credential-list-mapping.md](map/operations/api20100401-credential-list-mapping.md) |
| `api20100401Daily` | 1 | `listUsageRecordDaily` | [map/operations/api20100401-daily.md](map/operations/api20100401-daily.md) |
| `api20100401Data` | 1 | `fetchRecordingAddOnResultPayloadData` | [map/operations/api20100401-data.md](map/operations/api20100401-data.md) |
| `api20100401DependentPhoneNumber` | 1 | `listDependentPhoneNumber` | [map/operations/api20100401-dependent-phone-number.md](map/operations/api20100401-dependent-phone-number.md) |
| `api20100401Domain` | 5 | `createSipDomain` · `deleteSipDomain` · `fetchSipDomain` · `listSipDomain` · `updateSipDomain` | [map/operations/api20100401-domain.md](map/operations/api20100401-domain.md) |
| `api20100401Event` | 1 | `listCallEvent` | [map/operations/api20100401-event.md](map/operations/api20100401-event.md) |
| `api20100401Feedback` | 1 | `createMessageFeedback` | [map/operations/api20100401-feedback.md](map/operations/api20100401-feedback.md) |
| `api20100401IncomingPhoneNumber` | 5 | `createIncomingPhoneNumber` · `deleteIncomingPhoneNumber` · `fetchIncomingPhoneNumber` · `listIncomingPhoneNumber` · `updateIncomingPhoneNumber` | [map/operations/api20100401-incoming-phone-number.md](map/operations/api20100401-incoming-phone-number.md) |
| `api20100401IncomingPhoneNumberLocal` | 2 | `createIncomingPhoneNumberLocal` · `listIncomingPhoneNumberLocal` | [map/operations/api20100401-incoming-phone-number-local.md](map/operations/api20100401-incoming-phone-number-local.md) |
| `api20100401IncomingPhoneNumberMobile` | 2 | `createIncomingPhoneNumberMobile` · `listIncomingPhoneNumberMobile` | [map/operations/api20100401-incoming-phone-number-mobile.md](map/operations/api20100401-incoming-phone-number-mobile.md) |
| `api20100401IncomingPhoneNumberTollFree` | 2 | `createIncomingPhoneNumberTollFree` · `listIncomingPhoneNumberTollFree` | [map/operations/api20100401-incoming-phone-number-toll-free.md](map/operations/api20100401-incoming-phone-number-toll-free.md) |
| `api20100401IpAccessControlList` | 5 | `createSipIpAccessControlList` · `deleteSipIpAccessControlList` · `fetchSipIpAccessControlList` · `listSipIpAccessControlList` · `updateSipIpAccessControlList` | [map/operations/api20100401-ip-access-control-list.md](map/operations/api20100401-ip-access-control-list.md) |
| `api20100401IpAccessControlListMapping` | 4 | `createSipIpAccessControlListMapping` · `deleteSipIpAccessControlListMapping` · `fetchSipIpAccessControlListMapping` · `listSipIpAccessControlListMapping` | [map/operations/api20100401-ip-access-control-list-mapping.md](map/operations/api20100401-ip-access-control-list-mapping.md) |
| `api20100401Key` | 4 | `deleteKey` · `fetchKey` · `listKey` · `updateKey` | [map/operations/api20100401-key.md](map/operations/api20100401-key.md) |
| `api20100401LastMonth` | 1 | `listUsageRecordLastMonth` | [map/operations/api20100401-last-month.md](map/operations/api20100401-last-month.md) |
| `api20100401Local` | 1 | `listAvailablePhoneNumberLocal` | [map/operations/api20100401-local.md](map/operations/api20100401-local.md) |
| `api20100401MachineToMachine` | 1 | `listAvailablePhoneNumberMachineToMachine` | [map/operations/api20100401-machine-to-machine.md](map/operations/api20100401-machine-to-machine.md) |
| `api20100401Media` | 1 | `listMedia` | [map/operations/api20100401-media.md](map/operations/api20100401-media.md) |
| `api20100401MediaInstance` | 2 | `deleteMedia` · `fetchMedia` | [map/operations/api20100401-media-instance.md](map/operations/api20100401-media-instance.md) |
| `api20100401Member` | 3 | `fetchMember` · `listMember` · `updateMember` | [map/operations/api20100401-member.md](map/operations/api20100401-member.md) |
| `api20100401Message` | 5 | `createMessage` · `deleteMessage` · `fetchMessage` · `listMessage` · `updateMessage` | [map/operations/api20100401-message.md](map/operations/api20100401-message.md) |
| `api20100401Mobile` | 1 | `listAvailablePhoneNumberMobile` | [map/operations/api20100401-mobile.md](map/operations/api20100401-mobile.md) |
| `api20100401Monthly` | 1 | `listUsageRecordMonthly` | [map/operations/api20100401-monthly.md](map/operations/api20100401-monthly.md) |
| `api20100401National` | 1 | `listAvailablePhoneNumberNational` | [map/operations/api20100401-national.md](map/operations/api20100401-national.md) |
| `api20100401NewKey` | 1 | `createNewKey` | [map/operations/api20100401-new-key.md](map/operations/api20100401-new-key.md) |
| `api20100401NewSigningKey` | 1 | `createNewSigningKey` | [map/operations/api20100401-new-signing-key.md](map/operations/api20100401-new-signing-key.md) |
| `api20100401Notification` | 2 | `fetchNotification` · `listNotification` | [map/operations/api20100401-notification.md](map/operations/api20100401-notification.md) |
| `api20100401OutgoingCallerId` | 4 | `deleteOutgoingCallerId` · `fetchOutgoingCallerId` · `listOutgoingCallerId` · `updateOutgoingCallerId` | [map/operations/api20100401-outgoing-caller-id.md](map/operations/api20100401-outgoing-caller-id.md) |
| `api20100401Participant` | 5 | `createParticipant` · `deleteParticipant` · `fetchParticipant` · `listParticipant` · `updateParticipant` | [map/operations/api20100401-participant.md](map/operations/api20100401-participant.md) |
| `api20100401Payload` | 3 | `deleteRecordingAddOnResultPayload` · `fetchRecordingAddOnResultPayload` · `listRecordingAddOnResultPayload` | [map/operations/api20100401-payload.md](map/operations/api20100401-payload.md) |
| `api20100401Payment` | 2 | `createPayments` · `updatePayments` | [map/operations/api20100401-payment.md](map/operations/api20100401-payment.md) |
| `api20100401Queue` | 5 | `createQueue` · `deleteQueue` · `fetchQueue` · `listQueue` · `updateQueue` | [map/operations/api20100401-queue.md](map/operations/api20100401-queue.md) |
| `api20100401Record` | 1 | `listUsageRecord` | [map/operations/api20100401-record.md](map/operations/api20100401-record.md) |
| `api20100401Recording` | 3 | `deleteRecording` · `fetchRecording` · `listRecording` | [map/operations/api20100401-recording.md](map/operations/api20100401-recording.md) |
| `api20100401RecordingTranscription` | 3 | `deleteRecordingTranscription` · `fetchRecordingTranscription` · `listRecordingTranscription` | [map/operations/api20100401-recording-transcription.md](map/operations/api20100401-recording-transcription.md) |
| `api20100401SharedCost` | 1 | `listAvailablePhoneNumberSharedCost` | [map/operations/api20100401-shared-cost.md](map/operations/api20100401-shared-cost.md) |
| `api20100401ShortCode` | 3 | `fetchShortCode` · `listShortCode` · `updateShortCode` | [map/operations/api20100401-short-code.md](map/operations/api20100401-short-code.md) |
| `api20100401SigningKey` | 4 | `deleteSigningKey` · `fetchSigningKey` · `listSigningKey` · `updateSigningKey` | [map/operations/api20100401-signing-key.md](map/operations/api20100401-signing-key.md) |
| `api20100401SipIpAddress` | 5 | `createSipIpAddress` · `deleteSipIpAddress` · `fetchSipIpAddress` · `listSipIpAddress` · `updateSipIpAddress` | [map/operations/api20100401-sip-ip-address.md](map/operations/api20100401-sip-ip-address.md) |
| `api20100401Siprec` | 2 | `createSiprec` · `updateSiprec` | [map/operations/api20100401-siprec.md](map/operations/api20100401-siprec.md) |
| `api20100401Stream` | 2 | `createStream` · `updateStream` | [map/operations/api20100401-stream.md](map/operations/api20100401-stream.md) |
| `api20100401ThisMonth` | 1 | `listUsageRecordThisMonth` | [map/operations/api20100401-this-month.md](map/operations/api20100401-this-month.md) |
| `api20100401Today` | 1 | `listUsageRecordToday` | [map/operations/api20100401-today.md](map/operations/api20100401-today.md) |
| `api20100401Token` | 1 | `createToken` | [map/operations/api20100401-token.md](map/operations/api20100401-token.md) |
| `api20100401TollFree` | 1 | `listAvailablePhoneNumberTollFree` | [map/operations/api20100401-toll-free.md](map/operations/api20100401-toll-free.md) |
| `api20100401Transcription` | 3 | `deleteTranscription` · `fetchTranscription` · `listTranscription` | [map/operations/api20100401-transcription.md](map/operations/api20100401-transcription.md) |
| `api20100401Trigger` | 5 | `createUsageTrigger` · `deleteUsageTrigger` · `fetchUsageTrigger` · `listUsageTrigger` · `updateUsageTrigger` | [map/operations/api20100401-trigger.md](map/operations/api20100401-trigger.md) |
| `api20100401UserDefinedMessage` | 1 | `createUserDefinedMessage` | [map/operations/api20100401-user-defined-message.md](map/operations/api20100401-user-defined-message.md) |
| `api20100401UserDefinedMessageSubscription` | 2 | `createUserDefinedMessageSubscription` · `deleteUserDefinedMessageSubscription` | [map/operations/api20100401-user-defined-message-subscription.md](map/operations/api20100401-user-defined-message-subscription.md) |
| `api20100401ValidationRequest` | 1 | `createValidationRequest` | [map/operations/api20100401-validation-request.md](map/operations/api20100401-validation-request.md) |
| `api20100401Voip` | 1 | `listAvailablePhoneNumberVoip` | [map/operations/api20100401-voip.md](map/operations/api20100401-voip.md) |
| `api20100401Yearly` | 1 | `listUsageRecordYearly` | [map/operations/api20100401-yearly.md](map/operations/api20100401-yearly.md) |
| `api20100401Yesterday` | 1 | `listUsageRecordYesterday` | [map/operations/api20100401-yesterday.md](map/operations/api20100401-yesterday.md) |
| `messagingV1AlphaSender` | 4 | `createAlphaSender` · `deleteAlphaSender` · `fetchAlphaSender` · `listAlphaSender` | [map/operations/messaging-v1-alpha-sender.md](map/operations/messaging-v1-alpha-sender.md) |
| `messagingV1BrandRegistration` | 4 | `createBrandRegistrations` · `fetchBrandRegistrations` · `listBrandRegistrations` · `updateBrandRegistrations` | [map/operations/messaging-v1-brand-registration.md](map/operations/messaging-v1-brand-registration.md) |
| `messagingV1BrandRegistrationOtp` | 1 | `createBrandRegistrationOtp` | [map/operations/messaging-v1-brand-registration-otp.md](map/operations/messaging-v1-brand-registration-otp.md) |
| `messagingV1BrandVetting` | 3 | `createBrandVetting` · `fetchBrandVetting` · `listBrandVetting` | [map/operations/messaging-v1-brand-vetting.md](map/operations/messaging-v1-brand-vetting.md) |
| `messagingV1ChannelSender` | 4 | `createChannelSender` · `deleteChannelSender` · `fetchChannelSender` · `listChannelSender` | [map/operations/messaging-v1-channel-sender.md](map/operations/messaging-v1-channel-sender.md) |
| `messagingV1Deactivations` | 1 | `fetchDeactivation` | [map/operations/messaging-v1-deactivations.md](map/operations/messaging-v1-deactivations.md) |
| `messagingV1DestinationAlphaSender` | 4 | `createDestinationAlphaSender` · `deleteDestinationAlphaSender` · `fetchDestinationAlphaSender` · `listDestinationAlphaSender` | [map/operations/messaging-v1-destination-alpha-sender.md](map/operations/messaging-v1-destination-alpha-sender.md) |
| `messagingV1DomainCerts` | 3 | `deleteDomainCertV4` · `fetchDomainCertV4` · `updateDomainCertV4` | [map/operations/messaging-v1-domain-certs.md](map/operations/messaging-v1-domain-certs.md) |
| `messagingV1DomainConfigApi` | 2 | `fetchDomainConfig` · `updateDomainConfig` | [map/operations/messaging-v1-domain-config-api.md](map/operations/messaging-v1-domain-config-api.md) |
| `messagingV1DomainConfigMessagingServiceApi` | 1 | `fetchDomainConfigMessagingService` | [map/operations/messaging-v1-domain-config-messaging-service-api.md](map/operations/messaging-v1-domain-config-messaging-service-api.md) |
| `messagingV1ExternalCampaignApi` | 1 | `createExternalCampaign` | [map/operations/messaging-v1-external-campaign-api.md](map/operations/messaging-v1-external-campaign-api.md) |
| `messagingV1LinkshorteningMessagingServiceApi` | 2 | `createLinkshorteningMessagingService` · `deleteLinkshorteningMessagingService` | [map/operations/messaging-v1-linkshortening-messaging-service-api.md](map/operations/messaging-v1-linkshortening-messaging-service-api.md) |
| `messagingV1LinkshorteningMessagingServiceDomainAssociationApi` | 1 | `fetchLinkshorteningMessagingServiceDomainAssociation` | [map/operations/messaging-v1-linkshortening-messaging-service-domain-association-api.md](map/operations/messaging-v1-linkshortening-messaging-service-domain-association-api.md) |
| `messagingV1PhoneNumber` | 4 | `createPhoneNumber` · `deletePhoneNumber` · `fetchPhoneNumber` · `listPhoneNumber` | [map/operations/messaging-v1-phone-number.md](map/operations/messaging-v1-phone-number.md) |
| `messagingV1RequestManagedCertApi` | 1 | `updateRequestManagedCert` | [map/operations/messaging-v1-request-managed-cert-api.md](map/operations/messaging-v1-request-managed-cert-api.md) |
| `messagingV1ServiceApi` | 5 | `createService` · `deleteService` · `fetchService` · `listService` · `updateService` | [map/operations/messaging-v1-service-api.md](map/operations/messaging-v1-service-api.md) |
| `messagingV1ShortCode` | 4 | `createShortCode` · `deleteShortCode` · `fetchShortCode2` · `listShortCode2` | [map/operations/messaging-v1-short-code.md](map/operations/messaging-v1-short-code.md) |
| `messagingV1TollfreeVerificationApi` | 5 | `createTollfreeVerification` · `deleteTollfreeVerification` · `fetchTollfreeVerification` · `listTollfreeVerification` · `updateTollfreeVerification` | [map/operations/messaging-v1-tollfree-verification-api.md](map/operations/messaging-v1-tollfree-verification-api.md) |
| `messagingV1UsAppToPerson` | 5 | `createUsAppToPerson` · `deleteUsAppToPerson` · `fetchUsAppToPerson` · `listUsAppToPerson` · `updateUsAppToPerson` | [map/operations/messaging-v1-us-app-to-person.md](map/operations/messaging-v1-us-app-to-person.md) |
| `messagingV1UsAppToPersonUsecase` | 1 | `fetchUsAppToPersonUsecase` | [map/operations/messaging-v1-us-app-to-person-usecase.md](map/operations/messaging-v1-us-app-to-person-usecase.md) |
| `messagingV1UsecaseApi` | 1 | `fetchUsecase` | [map/operations/messaging-v1-usecase-api.md](map/operations/messaging-v1-usecase-api.md) |
| `messagingV1DomainValidateDns` | 1 | `fetchDomainDnsValidation` | [map/operations/messaging-v1-domain-validate-dns.md](map/operations/messaging-v1-domain-validate-dns.md) |
| `messagingV2ChannelsSender` | 5 | `createChannelsSender` · `deleteChannelsSender` · `fetchChannelsSender` · `listChannelsSender` · `updateChannelsSender` | [map/operations/messaging-v2-channels-sender.md](map/operations/messaging-v2-channels-sender.md) |
| `messagingV2TypingIndicator` | 1 | `createTypingIndicator` | [map/operations/messaging-v2-typing-indicator.md](map/operations/messaging-v2-typing-indicator.md) |
| `messagingV2DomainCerts` | 1 | `fetchDomainCertV42` | [map/operations/messaging-v2-domain-certs.md](map/operations/messaging-v2-domain-certs.md) |
| `messagingV3TypingIndicator` | 1 | `createV3TypingIndicator` | [map/operations/messaging-v3-typing-indicator.md](map/operations/messaging-v3-typing-indicator.md) |
| `contentv1ApprovalCreate` | 1 | `createApprovalCreate` | [map/operations/contentv1-approval-create.md](map/operations/contentv1-approval-create.md) |
| `contentv1ApprovalFetch` | 1 | `fetchApprovalFetch` | [map/operations/contentv1-approval-fetch.md](map/operations/contentv1-approval-fetch.md) |
| `contentv1ContentApi` | 5 | `createContent` · `deleteContent` · `fetchContent` · `listContent` · `updateContent` | [map/operations/contentv1-content-api.md](map/operations/contentv1-content-api.md) |
| `contentv1ContentAndApprovalsApi` | 1 | `listContentAndApprovals` | [map/operations/contentv1-content-and-approvals-api.md](map/operations/contentv1-content-and-approvals-api.md) |
| `contentv1LegacyContentApi` | 1 | `listLegacyContent` | [map/operations/contentv1-legacy-content-api.md](map/operations/contentv1-legacy-content-api.md) |
| `contentV2Content` | 1 | `listContent2` | [map/operations/content-v2-content.md](map/operations/content-v2-content.md) |
| `contentV2ContentAndApprovals` | 1 | `listContentAndApprovals2` | [map/operations/content-v2-content-and-approvals.md](map/operations/content-v2-content-and-approvals.md) |
| `verifyV2AccessToken` | 2 | `createAccessToken` · `fetchAccessToken` | [map/operations/verify-v2-access-token.md](map/operations/verify-v2-access-token.md) |
| `verifyV2Bucket` | 5 | `createBucket` · `deleteBucket` · `fetchBucket` · `listBucket` · `updateBucket` | [map/operations/verify-v2-bucket.md](map/operations/verify-v2-bucket.md) |
| `verifyV2Challenge` | 4 | `createChallenge` · `fetchChallenge` · `listChallenge` · `updateChallenge` | [map/operations/verify-v2-challenge.md](map/operations/verify-v2-challenge.md) |
| `verifyV2Entity` | 4 | `createEntity` · `deleteEntity` · `fetchEntity` · `listEntity` | [map/operations/verify-v2-entity.md](map/operations/verify-v2-entity.md) |
| `verifyV2Factor` | 4 | `deleteFactor` · `fetchFactor` · `listFactor` · `updateFactor` | [map/operations/verify-v2-factor.md](map/operations/verify-v2-factor.md) |
| `verifyV2FormApi` | 1 | `fetchForm` | [map/operations/verify-v2-form-api.md](map/operations/verify-v2-form-api.md) |
| `verifyV2MessagingConfiguration` | 5 | `createMessagingConfiguration` · `deleteMessagingConfiguration` · `fetchMessagingConfiguration` · `listMessagingConfiguration` · `updateMessagingConfiguration` | [map/operations/verify-v2-messaging-configuration.md](map/operations/verify-v2-messaging-configuration.md) |
| `verifyV2NewFactor` | 2 | `createNewFactor` · `createNewFactorPasskey` | [map/operations/verify-v2-new-factor.md](map/operations/verify-v2-new-factor.md) |
| `verifyV2Notification` | 1 | `createNotification` | [map/operations/verify-v2-notification.md](map/operations/verify-v2-notification.md) |
| `verifyV2RateLimit` | 5 | `createRateLimit` · `deleteRateLimit` · `fetchRateLimit` · `listRateLimit` · `updateRateLimit` | [map/operations/verify-v2-rate-limit.md](map/operations/verify-v2-rate-limit.md) |
| `verifyV2SafelistApi` | 3 | `createSafelist` · `deleteSafelist` · `fetchSafelist` | [map/operations/verify-v2-safelist-api.md](map/operations/verify-v2-safelist-api.md) |
| `verifyV2ServiceApi` | 5 | `createService2` · `deleteService2` · `fetchService2` · `listService2` · `updateService2` | [map/operations/verify-v2-service-api.md](map/operations/verify-v2-service-api.md) |
| `verifyV2Template` | 1 | `listVerificationTemplate` | [map/operations/verify-v2-template.md](map/operations/verify-v2-template.md) |
| `verifyV2Verification` | 3 | `createVerification` · `fetchVerification` · `updateVerification` | [map/operations/verify-v2-verification.md](map/operations/verify-v2-verification.md) |
| `verifyV2VerificationAttemptApi` | 2 | `fetchVerificationAttempt` · `listVerificationAttempt` | [map/operations/verify-v2-verification-attempt-api.md](map/operations/verify-v2-verification-attempt-api.md) |
| `verifyV2VerificationAttemptsSummaryApi` | 1 | `fetchVerificationAttemptsSummary` | [map/operations/verify-v2-verification-attempts-summary-api.md](map/operations/verify-v2-verification-attempts-summary-api.md) |
| `verifyV2VerificationCheck` | 1 | `createVerificationCheck` | [map/operations/verify-v2-verification-check.md](map/operations/verify-v2-verification-check.md) |
| `verifyV2Webhook` | 5 | `createWebhook` · `deleteWebhook` · `fetchWebhook` · `listWebhook` · `updateWebhook` | [map/operations/verify-v2-webhook.md](map/operations/verify-v2-webhook.md) |
| `verifyV2NewChallenge` | 1 | `createChallengePasskeys` | [map/operations/verify-v2-new-challenge.md](map/operations/verify-v2-new-challenge.md) |
| `lookupsV1PhoneNumberApi` | 1 | `fetchPhoneNumber2` | [map/operations/lookups-v1-phone-number-api.md](map/operations/lookups-v1-phone-number-api.md) |
| `lookupsV2PhoneNumber` | 1 | `fetchPhoneNumber3` | [map/operations/lookups-v2-phone-number.md](map/operations/lookups-v2-phone-number.md) |
| `numbersV1BulkEligibilityApi` | 2 | `createBulkEligibility` · `fetchBulkEligibility` | [map/operations/numbers-v1-bulk-eligibility-api.md](map/operations/numbers-v1-bulk-eligibility-api.md) |
| `numbersV1EligibilityApi` | 1 | `createEligibility` | [map/operations/numbers-v1-eligibility-api.md](map/operations/numbers-v1-eligibility-api.md) |
| `numbersV1PortingPortInApi` | 4 | `createPortingPortIn` · `deletePortingPortIn` · `fetchPortingPortIn` · `listPortInRequests` | [map/operations/numbers-v1-porting-port-in-api.md](map/operations/numbers-v1-porting-port-in-api.md) |
| `numbersV1PortingPortInPhoneNumberApi` | 2 | `deletePortingPortInPhoneNumber` · `fetchPortingPortInPhoneNumber` | [map/operations/numbers-v1-porting-port-in-phone-number-api.md](map/operations/numbers-v1-porting-port-in-phone-number-api.md) |
| `numbersV1PortingPortabilityApi` | 1 | `fetchPortingPortability` | [map/operations/numbers-v1-porting-portability-api.md](map/operations/numbers-v1-porting-portability-api.md) |
| `numbersV1PortingWebhookConfigurationApi` | 1 | `createPortingWebhookConfiguration` | [map/operations/numbers-v1-porting-webhook-configuration-api.md](map/operations/numbers-v1-porting-webhook-configuration-api.md) |
| `numbersV1PortingWebhookConfigurationDeleteApi` | 1 | `deletePortingWebhookConfigurationDelete` | [map/operations/numbers-v1-porting-webhook-configuration-delete-api.md](map/operations/numbers-v1-porting-webhook-configuration-delete-api.md) |
| `numbersV1PortingWebhookConfigurationFetchApi` | 1 | `fetchPortingWebhookConfigurationFetch` | [map/operations/numbers-v1-porting-webhook-configuration-fetch-api.md](map/operations/numbers-v1-porting-webhook-configuration-fetch-api.md) |
| `numbersV1SigningRequestConfigurationApi` | 2 | `createSigningRequestConfiguration` · `listSigningRequestConfiguration` | [map/operations/numbers-v1-signing-request-configuration-api.md](map/operations/numbers-v1-signing-request-configuration-api.md) |
| `numbersV1SenderIdRegistration` | 1 | `createSenderIdRegistration` | [map/operations/numbers-v1-sender-id-registration.md](map/operations/numbers-v1-sender-id-registration.md) |
| `numbersV1SenderIdRegistrationEmbeddedSession` | 1 | `createSenderIdRegistrationEmbeddedSession` | [map/operations/numbers-v1-sender-id-registration-embedded-session.md](map/operations/numbers-v1-sender-id-registration-embedded-session.md) |
| `numbersV2AuthorizationDocumentApi` | 4 | `createAuthorizationDocument` · `deleteAuthorizationDocument` · `fetchAuthorizationDocument` · `listAuthorizationDocument` | [map/operations/numbers-v2-authorization-document-api.md](map/operations/numbers-v2-authorization-document-api.md) |
| `numbersV2BulkHostedNumberOrderApi` | 2 | `createBulkHostedNumberOrder` · `fetchBulkHostedNumberOrder` | [map/operations/numbers-v2-bulk-hosted-number-order-api.md](map/operations/numbers-v2-bulk-hosted-number-order-api.md) |
| `numbersV2Bundle` | 5 | `createBundle` · `deleteBundle` · `fetchBundle` · `listBundle` · `updateBundle` | [map/operations/numbers-v2-bundle.md](map/operations/numbers-v2-bundle.md) |
| `numbersV2BundleCloneApi` | 1 | `createBundleClone` | [map/operations/numbers-v2-bundle-clone-api.md](map/operations/numbers-v2-bundle-clone-api.md) |
| `numbersV2BundleCopy` | 2 | `createBundleCopy` · `listBundleCopy` | [map/operations/numbers-v2-bundle-copy.md](map/operations/numbers-v2-bundle-copy.md) |
| `numbersV2DependentHostedNumberOrder` | 1 | `listDependentHostedNumberOrder` | [map/operations/numbers-v2-dependent-hosted-number-order.md](map/operations/numbers-v2-dependent-hosted-number-order.md) |
| `numbersV2EndUser` | 5 | `createEndUser` · `deleteEndUser` · `fetchEndUser` · `listEndUser` · `updateEndUser` | [map/operations/numbers-v2-end-user.md](map/operations/numbers-v2-end-user.md) |
| `numbersV2EndUserType` | 2 | `fetchEndUserType` · `listEndUserType` | [map/operations/numbers-v2-end-user-type.md](map/operations/numbers-v2-end-user-type.md) |
| `numbersV2Evaluation` | 3 | `createEvaluation` · `fetchEvaluation` · `listEvaluation` | [map/operations/numbers-v2-evaluation.md](map/operations/numbers-v2-evaluation.md) |
| `numbersV2HostedNumberOrderApi` | 5 | `createHostedNumberOrder` · `deleteHostedNumberOrder` · `fetchHostedNumberOrder` · `listHostedNumberOrder` · `updateHostedNumberOrder` | [map/operations/numbers-v2-hosted-number-order-api.md](map/operations/numbers-v2-hosted-number-order-api.md) |
| `numbersV2ItemAssignment` | 4 | `createItemAssignment` · `deleteItemAssignment` · `fetchItemAssignment` · `listItemAssignment` | [map/operations/numbers-v2-item-assignment.md](map/operations/numbers-v2-item-assignment.md) |
| `numbersV2Regulation` | 2 | `fetchRegulation` · `listRegulation` | [map/operations/numbers-v2-regulation.md](map/operations/numbers-v2-regulation.md) |
| `numbersV2ReplaceItems` | 1 | `createReplaceItems` | [map/operations/numbers-v2-replace-items.md](map/operations/numbers-v2-replace-items.md) |
| `numbersV2SupportingDocument` | 5 | `createSupportingDocument` · `deleteSupportingDocument` · `fetchSupportingDocument` · `listSupportingDocument` · `updateSupportingDocument` | [map/operations/numbers-v2-supporting-document.md](map/operations/numbers-v2-supporting-document.md) |
| `numbersV2SupportingDocumentType` | 2 | `fetchSupportingDocumentType` · `listSupportingDocumentType` | [map/operations/numbers-v2-supporting-document-type.md](map/operations/numbers-v2-supporting-document-type.md) |
| `v2ShortCodeApplications` | 3 | `createShortCodeApplication` · `fetchShortCodeApplication` · `listShortCodeApplications` | [map/operations/v2-short-code-applications.md](map/operations/v2-short-code-applications.md) |
| `numbersV3HostedNumbersHostedNumberOrderApi` | 1 | `createHostedNumbersHostedNumberOrder` | [map/operations/numbers-v3-hosted-numbers-hosted-number-order-api.md](map/operations/numbers-v3-hosted-numbers-hosted-number-order-api.md) |
| `videoV1Anonymize` | 1 | `updateRoomParticipantAnonymize` | [map/operations/video-v1-anonymize.md](map/operations/video-v1-anonymize.md) |
| `videoV1CompositionApi` | 4 | `createComposition` · `deleteComposition` · `fetchComposition` · `listComposition` | [map/operations/video-v1-composition-api.md](map/operations/video-v1-composition-api.md) |
| `videoV1CompositionHookApi` | 5 | `createCompositionHook` · `deleteCompositionHook` · `fetchCompositionHook` · `listCompositionHook` · `updateCompositionHook` | [map/operations/video-v1-composition-hook-api.md](map/operations/video-v1-composition-hook-api.md) |
| `videoV1CompositionSettingsApi` | 2 | `createCompositionSettings` · `fetchCompositionSettings` | [map/operations/video-v1-composition-settings-api.md](map/operations/video-v1-composition-settings-api.md) |
| `videoV1Participant` | 3 | `fetchRoomParticipant` · `listRoomParticipant` · `updateRoomParticipant` | [map/operations/video-v1-participant.md](map/operations/video-v1-participant.md) |
| `videoV1PublishedTrack` | 2 | `fetchRoomParticipantPublishedTrack` · `listRoomParticipantPublishedTrack` | [map/operations/video-v1-published-track.md](map/operations/video-v1-published-track.md) |
| `videoV1RecordingApi` | 3 | `deleteRecording2` · `fetchRecording2` · `listRecording2` | [map/operations/video-v1-recording-api.md](map/operations/video-v1-recording-api.md) |
| `videoV1RecordingRules` | 2 | `fetchRoomRecordingRule` · `updateRoomRecordingRule` | [map/operations/video-v1-recording-rules.md](map/operations/video-v1-recording-rules.md) |
| `videoV1RecordingSettingsApi` | 2 | `createRecordingSettings` · `fetchRecordingSettings` | [map/operations/video-v1-recording-settings-api.md](map/operations/video-v1-recording-settings-api.md) |
| `videoV1RoomApi` | 4 | `createRoom` · `fetchRoom` · `listRoom` · `updateRoom` | [map/operations/video-v1-room-api.md](map/operations/video-v1-room-api.md) |
| `videoV1RoomRecording` | 3 | `deleteRoomRecording` · `fetchRoomRecording` · `listRoomRecording` | [map/operations/video-v1-room-recording.md](map/operations/video-v1-room-recording.md) |
| `videoV1SubscribeRules` | 2 | `fetchRoomParticipantSubscribeRule` · `updateRoomParticipantSubscribeRule` | [map/operations/video-v1-subscribe-rules.md](map/operations/video-v1-subscribe-rules.md) |
| `videoV1SubscribedTrack` | 2 | `fetchRoomParticipantSubscribedTrack` · `listRoomParticipantSubscribedTrack` | [map/operations/video-v1-subscribed-track.md](map/operations/video-v1-subscribed-track.md) |
| `videoV1Transcriptions` | 4 | `createRoomTranscriptions` · `fetchRoomTranscriptions` · `listRoomTranscriptions` · `updateRoomTranscriptions` | [map/operations/video-v1-transcriptions.md](map/operations/video-v1-transcriptions.md) |
| `conversationsV1AddressConfiguration` | 5 | `createConfigurationAddress` · `deleteConfigurationAddress` · `fetchConfigurationAddress` · `listConfigurationAddress` · `updateConfigurationAddress` | [map/operations/conversations-v1-address-configuration.md](map/operations/conversations-v1-address-configuration.md) |
| `conversationsV1Binding` | 3 | `deleteServiceBinding` · `fetchServiceBinding` · `listServiceBinding` | [map/operations/conversations-v1-binding.md](map/operations/conversations-v1-binding.md) |
| `conversationsV1ConfigurationApi` | 4 | `fetchConfiguration` · `fetchServiceConfiguration` · `updateConfiguration` · `updateServiceConfiguration` | [map/operations/conversations-v1-configuration-api.md](map/operations/conversations-v1-configuration-api.md) |
| `conversationsV1ConversationApi` | 10 | `createConversation` · `createServiceConversation` · `deleteConversation` · `deleteServiceConversation` · `fetchConversation` · `fetchServiceConversation` · `listConversation` · `listServiceConversation` · `updateConversation` · `updateServiceConversation` | [map/operations/conversations-v1-conversation-api.md](map/operations/conversations-v1-conversation-api.md) |
| `conversationsV1ConversationWithParticipantsApi` | 2 | `createConversationWithParticipants` · `createServiceConversationWithParticipants` | [map/operations/conversations-v1-conversation-with-participants-api.md](map/operations/conversations-v1-conversation-with-participants-api.md) |
| `conversationsV1CredentialApi` | 5 | `createCredential` · `deleteCredential` · `fetchCredential` · `listCredential` · `updateCredential` | [map/operations/conversations-v1-credential-api.md](map/operations/conversations-v1-credential-api.md) |
| `conversationsV1DeliveryReceipt` | 4 | `fetchConversationMessageReceipt` · `fetchServiceConversationMessageReceipt` · `listConversationMessageReceipt` · `listServiceConversationMessageReceipt` | [map/operations/conversations-v1-delivery-receipt.md](map/operations/conversations-v1-delivery-receipt.md) |
| `conversationsV1Message` | 10 | `createConversationMessage` · `createServiceConversationMessage` · `deleteConversationMessage` · `deleteServiceConversationMessage` · `fetchConversationMessage` · `fetchServiceConversationMessage` · `listConversationMessage` · `listServiceConversationMessage` · `updateConversationMessage` · `updateServiceConversationMessage` | [map/operations/conversations-v1-message.md](map/operations/conversations-v1-message.md) |
| `conversationsV1Notification` | 2 | `fetchServiceNotification` · `updateServiceNotification` | [map/operations/conversations-v1-notification.md](map/operations/conversations-v1-notification.md) |
| `conversationsV1Participant` | 10 | `createConversationParticipant` · `createServiceConversationParticipant` · `deleteConversationParticipant` · `deleteServiceConversationParticipant` · `fetchConversationParticipant` · `fetchServiceConversationParticipant` · `listConversationParticipant` · `listServiceConversationParticipant` · `updateConversationParticipant` · `updateServiceConversationParticipant` | [map/operations/conversations-v1-participant.md](map/operations/conversations-v1-participant.md) |
| `conversationsV1ParticipantConversationApi` | 2 | `listParticipantConversation` · `listServiceParticipantConversation` | [map/operations/conversations-v1-participant-conversation-api.md](map/operations/conversations-v1-participant-conversation-api.md) |
| `conversationsV1RoleApi` | 10 | `createRole` · `createServiceRole` · `deleteRole` · `deleteServiceRole` · `fetchRole` · `fetchServiceRole` · `listRole` · `listServiceRole` · `updateRole` · `updateServiceRole` | [map/operations/conversations-v1-role-api.md](map/operations/conversations-v1-role-api.md) |
| `conversationsV1ServiceApi` | 4 | `createService3` · `deleteService3` · `fetchService3` · `listService3` | [map/operations/conversations-v1-service-api.md](map/operations/conversations-v1-service-api.md) |
| `conversationsV1UserApi` | 10 | `createServiceUser` · `createUser` · `deleteServiceUser` · `deleteUser` · `fetchServiceUser` · `fetchUser` · `listServiceUser` · `listUser` · `updateServiceUser` · `updateUser` | [map/operations/conversations-v1-user-api.md](map/operations/conversations-v1-user-api.md) |
| `conversationsV1UserConversation` | 8 | `deleteServiceUserConversation` · `deleteUserConversation` · `fetchServiceUserConversation` · `fetchUserConversation` · `listServiceUserConversation` · `listUserConversation` · `updateServiceUserConversation` · `updateUserConversation` | [map/operations/conversations-v1-user-conversation.md](map/operations/conversations-v1-user-conversation.md) |
| `conversationsV1Webhook` | 14 | `createConversationScopedWebhook` · `createServiceConversationScopedWebhook` · `deleteConversationScopedWebhook` · `deleteServiceConversationScopedWebhook` · `fetchConfigurationWebhook` · `fetchConversationScopedWebhook` · `fetchServiceConversationScopedWebhook` · `fetchServiceWebhookConfiguration` · `listConversationScopedWebhook` · `listServiceConversationScopedWebhook` · `updateConfigurationWebhook` · `updateConversationScopedWebhook` · `updateServiceConversationScopedWebhook` · `updateServiceWebhookConfiguration` | [map/operations/conversations-v1-webhook.md](map/operations/conversations-v1-webhook.md) |
| `conversationsV2ConfigurationApi` | 5 | `createConfiguration` · `deleteConfiguration` · `fetchConfiguration2` · `listConfiguration` · `updateConfiguration2` | [map/operations/conversations-v2-configuration-api.md](map/operations/conversations-v2-configuration-api.md) |
| `conversationsV2ConversationApi` | 6 | `createConversationWithConfig` · `deleteConversationAsync` · `fetchConversation2` · `listConversationByAccount` · `patchConversationById` · `updateConversationById` | [map/operations/conversations-v2-conversation-api.md](map/operations/conversations-v2-conversation-api.md) |
| `conversationsV2ParticipantApi` | 4 | `createParticipantInConversation` · `fetchParticipant2` · `listParticipantByConversation` · `updateParticipantInConversation` | [map/operations/conversations-v2-participant-api.md](map/operations/conversations-v2-participant-api.md) |
| `conversationsV2CommunicationApi` | 3 | `createCommunicationInConversation` · `fetchCommunication` · `listCommunicationByConversation` | [map/operations/conversations-v2-communication-api.md](map/operations/conversations-v2-communication-api.md) |
| `conversationsV2ActionApi` | 2 | `createConversationAction` · `fetchConversationAction` | [map/operations/conversations-v2-action-api.md](map/operations/conversations-v2-action-api.md) |
| `conversationsV2Operation` | 1 | `fetchOperationStatus` | [map/operations/conversations-v2-operation.md](map/operations/conversations-v2-operation.md) |
| `taskrouterV1Activity` | 5 | `createActivity` · `deleteActivity` · `fetchActivity` · `listActivity` · `updateActivity` | [map/operations/taskrouter-v1-activity.md](map/operations/taskrouter-v1-activity.md) |
| `taskrouterV1Event` | 2 | `fetchEvent` · `listEvent` | [map/operations/taskrouter-v1-event.md](map/operations/taskrouter-v1-event.md) |
| `taskrouterV1Task` | 5 | `createTask` · `deleteTask` · `fetchTask` · `listTask` · `updateTask` | [map/operations/taskrouter-v1-task.md](map/operations/taskrouter-v1-task.md) |
| `taskrouterV1TaskChannel` | 5 | `createTaskChannel` · `deleteTaskChannel` · `fetchTaskChannel` · `listTaskChannel` · `updateTaskChannel` | [map/operations/taskrouter-v1-task-channel.md](map/operations/taskrouter-v1-task-channel.md) |
| `taskrouterV1TaskQueue` | 5 | `createTaskQueue` · `deleteTaskQueue` · `fetchTaskQueue` · `listTaskQueue` · `updateTaskQueue` | [map/operations/taskrouter-v1-task-queue.md](map/operations/taskrouter-v1-task-queue.md) |
| `taskrouterV1TaskQueueBulkRealTimeStatistics` | 1 | `createTaskQueueBulkRealTimeStatistics` | [map/operations/taskrouter-v1-task-queue-bulk-real-time-statistics.md](map/operations/taskrouter-v1-task-queue-bulk-real-time-statistics.md) |
| `taskrouterV1TaskQueueCumulativeStatistics` | 1 | `fetchTaskQueueCumulativeStatistics` | [map/operations/taskrouter-v1-task-queue-cumulative-statistics.md](map/operations/taskrouter-v1-task-queue-cumulative-statistics.md) |
| `taskrouterV1TaskQueueRealTimeStatistics` | 1 | `fetchTaskQueueRealTimeStatistics` | [map/operations/taskrouter-v1-task-queue-real-time-statistics.md](map/operations/taskrouter-v1-task-queue-real-time-statistics.md) |
| `taskrouterV1TaskQueueStatistics` | 1 | `fetchTaskQueueStatistics` | [map/operations/taskrouter-v1-task-queue-statistics.md](map/operations/taskrouter-v1-task-queue-statistics.md) |
| `taskrouterV1TaskQueuesStatistics` | 1 | `listTaskQueuesStatistics` | [map/operations/taskrouter-v1-task-queues-statistics.md](map/operations/taskrouter-v1-task-queues-statistics.md) |
| `taskrouterV1TaskReservation` | 3 | `fetchTaskReservation` · `listTaskReservation` · `updateTaskReservation` | [map/operations/taskrouter-v1-task-reservation.md](map/operations/taskrouter-v1-task-reservation.md) |
| `taskrouterV1Worker` | 5 | `createWorker` · `deleteWorker` · `fetchWorker` · `listWorker` · `updateWorker` | [map/operations/taskrouter-v1-worker.md](map/operations/taskrouter-v1-worker.md) |
| `taskrouterV1WorkerChannel` | 3 | `fetchWorkerChannel` · `listWorkerChannel` · `updateWorkerChannel` | [map/operations/taskrouter-v1-worker-channel.md](map/operations/taskrouter-v1-worker-channel.md) |
| `taskrouterV1WorkerReservation` | 3 | `fetchWorkerReservation` · `listWorkerReservation` · `updateWorkerReservation` | [map/operations/taskrouter-v1-worker-reservation.md](map/operations/taskrouter-v1-worker-reservation.md) |
| `taskrouterV1WorkerStatistics` | 1 | `fetchWorkerInstanceStatistics` | [map/operations/taskrouter-v1-worker-statistics.md](map/operations/taskrouter-v1-worker-statistics.md) |
| `taskrouterV1WorkersCumulativeStatistics` | 1 | `fetchWorkersCumulativeStatistics` | [map/operations/taskrouter-v1-workers-cumulative-statistics.md](map/operations/taskrouter-v1-workers-cumulative-statistics.md) |
| `taskrouterV1WorkersRealTimeStatistics` | 1 | `fetchWorkersRealTimeStatistics` | [map/operations/taskrouter-v1-workers-real-time-statistics.md](map/operations/taskrouter-v1-workers-real-time-statistics.md) |
| `taskrouterV1WorkersStatistics` | 1 | `fetchWorkerStatistics` | [map/operations/taskrouter-v1-workers-statistics.md](map/operations/taskrouter-v1-workers-statistics.md) |
| `taskrouterV1Workflow` | 5 | `createWorkflow` · `deleteWorkflow` · `fetchWorkflow` · `listWorkflow` · `updateWorkflow` | [map/operations/taskrouter-v1-workflow.md](map/operations/taskrouter-v1-workflow.md) |
| `taskrouterV1WorkflowCumulativeStatistics` | 1 | `fetchWorkflowCumulativeStatistics` | [map/operations/taskrouter-v1-workflow-cumulative-statistics.md](map/operations/taskrouter-v1-workflow-cumulative-statistics.md) |
| `taskrouterV1WorkflowRealTimeStatistics` | 1 | `fetchWorkflowRealTimeStatistics` | [map/operations/taskrouter-v1-workflow-real-time-statistics.md](map/operations/taskrouter-v1-workflow-real-time-statistics.md) |
| `taskrouterV1WorkflowStatistics` | 1 | `fetchWorkflowStatistics` | [map/operations/taskrouter-v1-workflow-statistics.md](map/operations/taskrouter-v1-workflow-statistics.md) |
| `taskrouterV1WorkspaceApi` | 5 | `createWorkspace` · `deleteWorkspace` · `fetchWorkspace` · `listWorkspace` · `updateWorkspace` | [map/operations/taskrouter-v1-workspace-api.md](map/operations/taskrouter-v1-workspace-api.md) |
| `taskrouterV1WorkspaceCumulativeStatistics` | 1 | `fetchWorkspaceCumulativeStatistics` | [map/operations/taskrouter-v1-workspace-cumulative-statistics.md](map/operations/taskrouter-v1-workspace-cumulative-statistics.md) |
| `taskrouterV1WorkspaceRealTimeStatistics` | 1 | `fetchWorkspaceRealTimeStatistics` | [map/operations/taskrouter-v1-workspace-real-time-statistics.md](map/operations/taskrouter-v1-workspace-real-time-statistics.md) |
| `taskrouterV1WorkspaceStatistics` | 1 | `fetchWorkspaceStatistics` | [map/operations/taskrouter-v1-workspace-statistics.md](map/operations/taskrouter-v1-workspace-statistics.md) |
| `trusthubV1ComplianceInquiries` | 2 | `createComplianceInquiry` · `updateComplianceInquiry` | [map/operations/trusthub-v1-compliance-inquiries.md](map/operations/trusthub-v1-compliance-inquiries.md) |
| `trusthubV1ComplianceRegistrationInquiries` | 2 | `createComplianceRegistration` · `updateComplianceRegistration` | [map/operations/trusthub-v1-compliance-registration-inquiries.md](map/operations/trusthub-v1-compliance-registration-inquiries.md) |
| `trusthubV1ComplianceTollfreeInquiries` | 1 | `createComplianceTollfreeInquiry` | [map/operations/trusthub-v1-compliance-tollfree-inquiries.md](map/operations/trusthub-v1-compliance-tollfree-inquiries.md) |
| `trusthubV1CustomerProfiles` | 5 | `createCustomerProfile` · `deleteCustomerProfile` · `fetchCustomerProfile` · `listCustomerProfile` · `updateCustomerProfile` | [map/operations/trusthub-v1-customer-profiles.md](map/operations/trusthub-v1-customer-profiles.md) |
| `trusthubV1CustomerProfilesChannelEndpointAssignment` | 4 | `createCustomerProfileChannelEndpointAssignment` · `deleteCustomerProfileChannelEndpointAssignment` · `fetchCustomerProfileChannelEndpointAssignment` · `listCustomerProfileChannelEndpointAssignment` | [map/operations/trusthub-v1-customer-profiles-channel-endpoint-assignment.md](map/operations/trusthub-v1-customer-profiles-channel-endpoint-assignment.md) |
| `trusthubV1CustomerProfilesEntityAssignments` | 4 | `createCustomerProfileEntityAssignment` · `deleteCustomerProfileEntityAssignment` · `fetchCustomerProfileEntityAssignment` · `listCustomerProfileEntityAssignment` | [map/operations/trusthub-v1-customer-profiles-entity-assignments.md](map/operations/trusthub-v1-customer-profiles-entity-assignments.md) |
| `trusthubV1CustomerProfilesEvaluations` | 3 | `createCustomerProfileEvaluation` · `fetchCustomerProfileEvaluation` · `listCustomerProfileEvaluation` | [map/operations/trusthub-v1-customer-profiles-evaluations.md](map/operations/trusthub-v1-customer-profiles-evaluations.md) |
| `trusthubV1EndUserApi` | 5 | `createEndUser2` · `deleteEndUser2` · `fetchEndUser2` · `listEndUser2` · `updateEndUser2` | [map/operations/trusthub-v1-end-user-api.md](map/operations/trusthub-v1-end-user-api.md) |
| `trusthubV1EndUserTypeApi` | 2 | `fetchEndUserType2` · `listEndUserType2` | [map/operations/trusthub-v1-end-user-type-api.md](map/operations/trusthub-v1-end-user-type-api.md) |
| `trusthubV1PoliciesApi` | 2 | `fetchPolicies` · `listPolicies` | [map/operations/trusthub-v1-policies-api.md](map/operations/trusthub-v1-policies-api.md) |
| `trusthubV1SupportingDocumentApi` | 5 | `createSupportingDocument2` · `deleteSupportingDocument2` · `fetchSupportingDocument2` · `listSupportingDocument2` · `updateSupportingDocument2` | [map/operations/trusthub-v1-supporting-document-api.md](map/operations/trusthub-v1-supporting-document-api.md) |
| `trusthubV1SupportingDocumentTypeApi` | 2 | `fetchSupportingDocumentType2` · `listSupportingDocumentType2` | [map/operations/trusthub-v1-supporting-document-type-api.md](map/operations/trusthub-v1-supporting-document-type-api.md) |
| `trusthubV1TrustProducts` | 5 | `createTrustProduct` · `deleteTrustProduct` · `fetchTrustProduct` · `listTrustProduct` · `updateTrustProduct` | [map/operations/trusthub-v1-trust-products.md](map/operations/trusthub-v1-trust-products.md) |
| `trusthubV1TrustProductsChannelEndpointAssignment` | 4 | `createTrustProductChannelEndpointAssignment` · `deleteTrustProductChannelEndpointAssignment` · `fetchTrustProductChannelEndpointAssignment` · `listTrustProductChannelEndpointAssignment` | [map/operations/trusthub-v1-trust-products-channel-endpoint-assignment.md](map/operations/trusthub-v1-trust-products-channel-endpoint-assignment.md) |
| `trusthubV1TrustProductsEntityAssignments` | 4 | `createTrustProductEntityAssignment` · `deleteTrustProductEntityAssignment` · `fetchTrustProductEntityAssignment` · `listTrustProductEntityAssignment` | [map/operations/trusthub-v1-trust-products-entity-assignments.md](map/operations/trusthub-v1-trust-products-entity-assignments.md) |
| `trusthubV1TrustProductsEvaluations` | 3 | `createTrustProductEvaluation` · `fetchTrustProductEvaluation` · `listTrustProductEvaluation` | [map/operations/trusthub-v1-trust-products-evaluations.md](map/operations/trusthub-v1-trust-products-evaluations.md) |
| `proxyV1Interaction` | 3 | `deleteInteraction` · `fetchInteraction` · `listInteraction` | [map/operations/proxy-v1-interaction.md](map/operations/proxy-v1-interaction.md) |
| `proxyV1MessageInteraction` | 3 | `createMessageInteraction` · `fetchMessageInteraction` · `listMessageInteraction` | [map/operations/proxy-v1-message-interaction.md](map/operations/proxy-v1-message-interaction.md) |
| `proxyV1Participant` | 4 | `createParticipant2` · `deleteParticipant2` · `fetchParticipant3` · `listParticipant2` | [map/operations/proxy-v1-participant.md](map/operations/proxy-v1-participant.md) |
| `proxyV1PhoneNumber` | 5 | `createPhoneNumber2` · `deletePhoneNumber2` · `fetchPhoneNumber4` · `listPhoneNumber2` · `updatePhoneNumber` | [map/operations/proxy-v1-phone-number.md](map/operations/proxy-v1-phone-number.md) |
| `proxyV1ServiceApi` | 5 | `createService4` · `deleteService4` · `fetchService4` · `listService4` · `updateService3` | [map/operations/proxy-v1-service-api.md](map/operations/proxy-v1-service-api.md) |
| `proxyV1Session` | 5 | `createSession` · `deleteSession` · `fetchSession` · `listSession` · `updateSession` | [map/operations/proxy-v1-session.md](map/operations/proxy-v1-session.md) |
| `studioV1Engagement` | 4 | `createEngagement` · `deleteEngagement` · `fetchEngagement` · `listEngagement` | [map/operations/studio-v1-engagement.md](map/operations/studio-v1-engagement.md) |
| `studioV1EngagementContext` | 1 | `fetchEngagementContext` | [map/operations/studio-v1-engagement-context.md](map/operations/studio-v1-engagement-context.md) |
| `studioV1Execution` | 5 | `createExecution` · `deleteExecution` · `fetchExecution` · `listExecution` · `updateExecution` | [map/operations/studio-v1-execution.md](map/operations/studio-v1-execution.md) |
| `studioV1ExecutionContext` | 1 | `fetchExecutionContext` | [map/operations/studio-v1-execution-context.md](map/operations/studio-v1-execution-context.md) |
| `studioV1ExecutionStep` | 2 | `fetchExecutionStep` · `listExecutionStep` | [map/operations/studio-v1-execution-step.md](map/operations/studio-v1-execution-step.md) |
| `studioV1ExecutionStepContext` | 1 | `fetchExecutionStepContext` | [map/operations/studio-v1-execution-step-context.md](map/operations/studio-v1-execution-step-context.md) |
| `studioV1FlowApi` | 3 | `deleteFlow` · `fetchFlow` · `listFlow` | [map/operations/studio-v1-flow-api.md](map/operations/studio-v1-flow-api.md) |
| `studioV1Step` | 2 | `fetchStep` · `listStep` | [map/operations/studio-v1-step.md](map/operations/studio-v1-step.md) |
| `studioV1StepContext` | 1 | `fetchStepContext` | [map/operations/studio-v1-step-context.md](map/operations/studio-v1-step-context.md) |
| `studioV2Execution` | 5 | `createExecution2` · `deleteExecution2` · `fetchExecution2` · `listExecution2` · `updateExecution2` | [map/operations/studio-v2-execution.md](map/operations/studio-v2-execution.md) |
| `studioV2ExecutionContext` | 1 | `fetchExecutionContext2` | [map/operations/studio-v2-execution-context.md](map/operations/studio-v2-execution-context.md) |
| `studioV2ExecutionStep` | 2 | `fetchExecutionStep2` · `listExecutionStep2` | [map/operations/studio-v2-execution-step.md](map/operations/studio-v2-execution-step.md) |
| `studioV2ExecutionStepContext` | 1 | `fetchExecutionStepContext2` | [map/operations/studio-v2-execution-step-context.md](map/operations/studio-v2-execution-step-context.md) |
| `studioV2FlowApi` | 5 | `createFlow` · `deleteFlow2` · `fetchFlow2` · `listFlow2` · `updateFlow` | [map/operations/studio-v2-flow-api.md](map/operations/studio-v2-flow-api.md) |
| `studioV2FlowRevision` | 2 | `fetchFlowRevision` · `listFlowRevision` | [map/operations/studio-v2-flow-revision.md](map/operations/studio-v2-flow-revision.md) |
| `studioV2FlowTestUserApi` | 2 | `fetchTestUser` · `updateTestUser` | [map/operations/studio-v2-flow-test-user-api.md](map/operations/studio-v2-flow-test-user-api.md) |
| `studioV2FlowValidateApi` | 1 | `updateFlowValidate` | [map/operations/studio-v2-flow-validate-api.md](map/operations/studio-v2-flow-validate-api.md) |
| `syncV1Document` | 5 | `createDocument` · `deleteDocument` · `fetchDocument` · `listDocument` · `updateDocument` | [map/operations/sync-v1-document.md](map/operations/sync-v1-document.md) |
| `syncV1DocumentPermission` | 4 | `deleteDocumentPermission` · `fetchDocumentPermission` · `listDocumentPermission` · `updateDocumentPermission` | [map/operations/sync-v1-document-permission.md](map/operations/sync-v1-document-permission.md) |
| `syncV1ServiceApi` | 5 | `createService5` · `deleteService5` · `fetchService5` · `listService5` · `updateService4` | [map/operations/sync-v1-service-api.md](map/operations/sync-v1-service-api.md) |
| `syncV1StreamMessage` | 1 | `createStreamMessage` | [map/operations/sync-v1-stream-message.md](map/operations/sync-v1-stream-message.md) |
| `syncV1SyncList` | 5 | `createSyncList` · `deleteSyncList` · `fetchSyncList` · `listSyncList` · `updateSyncList` | [map/operations/sync-v1-sync-list.md](map/operations/sync-v1-sync-list.md) |
| `syncV1SyncListItem` | 5 | `createSyncListItem` · `deleteSyncListItem` · `fetchSyncListItem` · `listSyncListItem` · `updateSyncListItem` | [map/operations/sync-v1-sync-list-item.md](map/operations/sync-v1-sync-list-item.md) |
| `syncV1SyncListPermission` | 4 | `deleteSyncListPermission` · `fetchSyncListPermission` · `listSyncListPermission` · `updateSyncListPermission` | [map/operations/sync-v1-sync-list-permission.md](map/operations/sync-v1-sync-list-permission.md) |
| `syncV1SyncMap` | 5 | `createSyncMap` · `deleteSyncMap` · `fetchSyncMap` · `listSyncMap` · `updateSyncMap` | [map/operations/sync-v1-sync-map.md](map/operations/sync-v1-sync-map.md) |
| `syncV1SyncMapItem` | 5 | `createSyncMapItem` · `deleteSyncMapItem` · `fetchSyncMapItem` · `listSyncMapItem` · `updateSyncMapItem` | [map/operations/sync-v1-sync-map-item.md](map/operations/sync-v1-sync-map-item.md) |
| `syncV1SyncMapPermission` | 4 | `deleteSyncMapPermission` · `fetchSyncMapPermission` · `listSyncMapPermission` · `updateSyncMapPermission` | [map/operations/sync-v1-sync-map-permission.md](map/operations/sync-v1-sync-map-permission.md) |
| `syncV1SyncStream` | 5 | `createSyncStream` · `deleteSyncStream` · `fetchSyncStream` · `listSyncStream` · `updateSyncStream` | [map/operations/sync-v1-sync-stream.md](map/operations/sync-v1-sync-stream.md) |
| `flexV1Assessments` | 3 | `createInsightsAssessments` · `listInsightsAssessments` · `updateInsightsAssessments` | [map/operations/flex-v1-assessments.md](map/operations/flex-v1-assessments.md) |
| `flexV1ChannelApi` | 4 | `createChannel` · `deleteChannel` · `fetchChannel` · `listChannel` | [map/operations/flex-v1-channel-api.md](map/operations/flex-v1-channel-api.md) |
| `flexV1ConfigurationApi` | 2 | `fetchConfiguration3` · `updateConfiguration3` | [map/operations/flex-v1-configuration-api.md](map/operations/flex-v1-configuration-api.md) |
| `flexV1ConfiguredPlugin` | 2 | `fetchConfiguredPlugin` · `listConfiguredPlugin` | [map/operations/flex-v1-configured-plugin.md](map/operations/flex-v1-configured-plugin.md) |
| `flexV1FlexFlowApi` | 5 | `createFlexFlow` · `deleteFlexFlow` · `fetchFlexFlow` · `listFlexFlow` · `updateFlexFlow` | [map/operations/flex-v1-flex-flow-api.md](map/operations/flex-v1-flex-flow-api.md) |
| `flexV1InsightsAssessmentsCommentApi` | 2 | `createInsightsAssessmentsComment` · `listInsightsAssessmentsComment` | [map/operations/flex-v1-insights-assessments-comment-api.md](map/operations/flex-v1-insights-assessments-comment-api.md) |
| `flexV1InsightsConversationsApi` | 1 | `listInsightsConversations` | [map/operations/flex-v1-insights-conversations-api.md](map/operations/flex-v1-insights-conversations-api.md) |
| `flexV1InsightsQuestionnairesApi` | 5 | `createInsightsQuestionnaires` · `deleteInsightsQuestionnaires` · `fetchInsightsQuestionnaires` · `listInsightsQuestionnaires` · `updateInsightsQuestionnaires` | [map/operations/flex-v1-insights-questionnaires-api.md](map/operations/flex-v1-insights-questionnaires-api.md) |
| `flexV1InsightsQuestionnairesCategoryApi` | 4 | `createInsightsQuestionnairesCategory` · `deleteInsightsQuestionnairesCategory` · `listInsightsQuestionnairesCategory` · `updateInsightsQuestionnairesCategory` | [map/operations/flex-v1-insights-questionnaires-category-api.md](map/operations/flex-v1-insights-questionnaires-category-api.md) |
| `flexV1InsightsQuestionnairesQuestionApi` | 4 | `createInsightsQuestionnairesQuestion` · `deleteInsightsQuestionnairesQuestion` · `listInsightsQuestionnairesQuestion` · `updateInsightsQuestionnairesQuestion` | [map/operations/flex-v1-insights-questionnaires-question-api.md](map/operations/flex-v1-insights-questionnaires-question-api.md) |
| `flexV1InsightsSegmentsApi` | 1 | `listInsightsSegments` | [map/operations/flex-v1-insights-segments-api.md](map/operations/flex-v1-insights-segments-api.md) |
| `flexV1InsightsSessionApi` | 1 | `createInsightsSession` | [map/operations/flex-v1-insights-session-api.md](map/operations/flex-v1-insights-session-api.md) |
| `flexV1InsightsSettingsAnswerSetsApi` | 1 | `fetchInsightsSettingsAnswersets` | [map/operations/flex-v1-insights-settings-answer-sets-api.md](map/operations/flex-v1-insights-settings-answer-sets-api.md) |
| `flexV1InsightsSettingsCommentApi` | 1 | `fetchInsightsSettingsComment` | [map/operations/flex-v1-insights-settings-comment-api.md](map/operations/flex-v1-insights-settings-comment-api.md) |
| `flexV1InsightsUserRolesApi` | 1 | `fetchInsightsUserRoles` | [map/operations/flex-v1-insights-user-roles-api.md](map/operations/flex-v1-insights-user-roles-api.md) |
| `flexV1InteractionApi` | 3 | `createInteraction` · `fetchInteraction2` · `updateInteraction` | [map/operations/flex-v1-interaction-api.md](map/operations/flex-v1-interaction-api.md) |
| `flexV1InteractionChannel` | 3 | `fetchInteractionChannel` · `listInteractionChannel` · `updateInteractionChannel` | [map/operations/flex-v1-interaction-channel.md](map/operations/flex-v1-interaction-channel.md) |
| `flexV1InteractionChannelInvite` | 2 | `createInteractionChannelInvite` · `listInteractionChannelInvite` | [map/operations/flex-v1-interaction-channel-invite.md](map/operations/flex-v1-interaction-channel-invite.md) |
| `flexV1InteractionChannelParticipant` | 3 | `createInteractionChannelParticipant` · `listInteractionChannelParticipant` · `updateInteractionChannelParticipant` | [map/operations/flex-v1-interaction-channel-participant.md](map/operations/flex-v1-interaction-channel-participant.md) |
| `flexV1InteractionTransfer` | 3 | `createInteractionTransfer` · `fetchInteractionTransfer` · `updateInteractionTransfer` | [map/operations/flex-v1-interaction-transfer.md](map/operations/flex-v1-interaction-transfer.md) |
| `flexV1PluginApi` | 4 | `createPlugin` · `fetchPlugin` · `listPlugin` · `updatePlugin` | [map/operations/flex-v1-plugin-api.md](map/operations/flex-v1-plugin-api.md) |
| `flexV1PluginArchiveApi` | 1 | `updatePluginArchive` | [map/operations/flex-v1-plugin-archive-api.md](map/operations/flex-v1-plugin-archive-api.md) |
| `flexV1PluginConfigurationApi` | 3 | `createPluginConfiguration` · `fetchPluginConfiguration` · `listPluginConfiguration` | [map/operations/flex-v1-plugin-configuration-api.md](map/operations/flex-v1-plugin-configuration-api.md) |
| `flexV1PluginConfigurationArchiveApi` | 1 | `updatePluginConfigurationArchive` | [map/operations/flex-v1-plugin-configuration-archive-api.md](map/operations/flex-v1-plugin-configuration-archive-api.md) |
| `flexV1PluginReleaseApi` | 3 | `createPluginRelease` · `fetchPluginRelease` · `listPluginRelease` | [map/operations/flex-v1-plugin-release-api.md](map/operations/flex-v1-plugin-release-api.md) |
| `flexV1PluginVersionArchiveApi` | 1 | `updatePluginVersionArchive` | [map/operations/flex-v1-plugin-version-archive-api.md](map/operations/flex-v1-plugin-version-archive-api.md) |
| `flexV1PluginVersions` | 3 | `createPluginVersion` · `fetchPluginVersion` · `listPluginVersion` | [map/operations/flex-v1-plugin-versions.md](map/operations/flex-v1-plugin-versions.md) |
| `flexV1ProvisioningStatusApi` | 1 | `fetchProvisioningStatus` | [map/operations/flex-v1-provisioning-status-api.md](map/operations/flex-v1-provisioning-status-api.md) |
| `flexV1WebChannelApi` | 5 | `createWebChannel` · `deleteWebChannel` · `fetchWebChannel` · `listWebChannel` · `updateWebChannel` | [map/operations/flex-v1-web-channel-api.md](map/operations/flex-v1-web-channel-api.md) |
| `flexV2FlexUserApi` | 2 | `fetchFlexUser` · `updateFlexUser` | [map/operations/flex-v2-flex-user-api.md](map/operations/flex-v2-flex-user-api.md) |
| `flexV2WebChannels` | 1 | `createWebChannel2` | [map/operations/flex-v2-web-channels.md](map/operations/flex-v2-web-channels.md) |
| `insightsV1Annotation` | 2 | `fetchAnnotation` · `updateAnnotation` | [map/operations/insights-v1-annotation.md](map/operations/insights-v1-annotation.md) |
| `insightsV1CallApi` | 1 | `fetchCall2` | [map/operations/insights-v1-call-api.md](map/operations/insights-v1-call-api.md) |
| `insightsV1CallSummariesApi` | 1 | `listCallSummaries` | [map/operations/insights-v1-call-summaries-api.md](map/operations/insights-v1-call-summaries-api.md) |
| `insightsV1CallSummaryApi` | 1 | `fetchSummary` | [map/operations/insights-v1-call-summary-api.md](map/operations/insights-v1-call-summary-api.md) |
| `insightsV1ConferenceApi` | 2 | `fetchConference2` · `listConference2` | [map/operations/insights-v1-conference-api.md](map/operations/insights-v1-conference-api.md) |
| `insightsV1ConferenceParticipant` | 2 | `fetchConferenceParticipant` · `listConferenceParticipant` | [map/operations/insights-v1-conference-participant.md](map/operations/insights-v1-conference-participant.md) |
| `insightsV1Event` | 1 | `listEvent2` | [map/operations/insights-v1-event.md](map/operations/insights-v1-event.md) |
| `insightsV1Metric` | 1 | `listMetric` | [map/operations/insights-v1-metric.md](map/operations/insights-v1-metric.md) |
| `insightsV1Participant` | 2 | `fetchVideoParticipantSummary` · `listVideoParticipantSummary` | [map/operations/insights-v1-participant.md](map/operations/insights-v1-participant.md) |
| `insightsV1Room` | 2 | `fetchVideoRoomSummary` · `listVideoRoomSummary` | [map/operations/insights-v1-room.md](map/operations/insights-v1-room.md) |
| `insightsV1Setting` | 2 | `fetchAccountSettings` · `updateAccountSettings` | [map/operations/insights-v1-setting.md](map/operations/insights-v1-setting.md) |
| `insightsV1CreateAccountReport` | 1 | `createAccountReport` | [map/operations/insights-v1-create-account-report.md](map/operations/insights-v1-create-account-report.md) |
| `insightsV1GetAccountReport` | 1 | `fetchAccountReport` | [map/operations/insights-v1-get-account-report.md](map/operations/insights-v1-get-account-report.md) |
| `insightsV1CreateInboundPhoneNumbersReport` | 1 | `createInboundPhoneNumbersReport` | [map/operations/insights-v1-create-inbound-phone-numbers-report.md](map/operations/insights-v1-create-inbound-phone-numbers-report.md) |
| `insightsV1GetInboundPhoneNumbersReport` | 1 | `listInboundPhoneNumbersReport` | [map/operations/insights-v1-get-inbound-phone-numbers-report.md](map/operations/insights-v1-get-inbound-phone-numbers-report.md) |
| `insightsV1CreateOutboundPhoneNumbersReport` | 1 | `createOutboundPhoneNumbersReport` | [map/operations/insights-v1-create-outbound-phone-numbers-report.md](map/operations/insights-v1-create-outbound-phone-numbers-report.md) |
| `insightsV1GetOutboundPhoneNumbersReport` | 1 | `listOutboundPhoneNumbersReport` | [map/operations/insights-v1-get-outbound-phone-numbers-report.md](map/operations/insights-v1-get-outbound-phone-numbers-report.md) |
| `twilioInsights` | 3 | `createQueryResults` · `fetchMetadata` · `fetchQueryResults` | [map/operations/twilio-insights.md](map/operations/twilio-insights.md) |

---

## Models — where they live, how to build them

**Shapes live only in the source.** Every module under `src/models/` declares exactly one model type and the schema value beside it, and both are re-exported from the package root. Take the pair from an operation's **Type sources** table, or build the directory from the kind below. **Do not derive the path from the type name** — the transform is not reversible in general, and the table is the authority. Never grep for a type.

| Group | Count | Directory |
| --- | --- | --- |
| Objects (plain `type`, no class) | 896 | `src/models/` |
| Enums (open; const companion plus schema) | 455 | `src/models/` |
| Unions | 4 | `src/models/unions/` |
| Typed error classes (`ApiError` subclass, one per typed operation) | 39 | `src/`, in the declaring module's namespace |

Conventions: every model is a plain `type`, not a class — build one with an object literal; there is no constructor and no builder. `f: T` is required, `f?: T` is optional (omit the key), and `f: T | null` is a **required, nullable** field where `null` is a value distinct from an omitted key. Optional properties are declared `f?: T`, not `f?: T | undefined`, so under `exactOptionalPropertyTypes` you must **omit or spread** an absent field rather than assign `undefined` to it. A schema value is directly usable both ways: `Schema<T, W = Encoded<T>>` is `{ decode(v: unknown): T; encode(v: T): W; validate(v: T): ValidationResult }` — `validate` runs `encode`'s rules without the conversion and without the throw, and answers `{ success: true }` or `{ success: false, message }` — and `Encoded<T>` is the wire projection — a `Date` becomes `string | number`, a `Uint8Array` becomes a base64 `string`, recursing through arrays and objects. `EnumSchema<T>` adds `readonly values: readonly T[]`, so an enum's known set is testable at run time. Enums are **not** TypeScript `enum`s and are open: a `const` companion plus a union that includes `(string & {})` or `(number & {})`, so **any** value of the base type is assignable and the schema validates the base type only, never membership — read the member names and the values they send off the companion, and use `.values` to test membership yourself. A discriminated union is narrowed with an exhaustive `switch` on its tag, with no fallback arm and no type guard to import; one without a discriminant is narrowed on the shape of its arms, which its declaration spells out. A property default is filled by the SDK on **encode as well as decode**, so omitting one still sends it — read it off the `defaulted(…)` entry in the schema, or off the property's `@default`. A numeric property is a `number` whatever its format, and its schema follows the type. `type: integer` with no format, `int32` or `int64` rejects a fraction and any value outside the safe-integer range; `type: number` with no format, `float`, `double` or `bigdecimal` rejects a non-finite value. A property's wire name is its `_keysMap` entry in the schema and may differ from the TypeScript name — read it there rather than deriving it. A model whose spec schema is open — `additionalProperties` absent, `true`, or a schema — carries one more optional field, `additionalProperties?: Record<string, T>`, where `T` is the value schema's own type: `JsonValue` for `true` or absent, otherwise the declared type. On the way in, every wire key the model does not declare lands in it, under its wire name and validated against `T` as a declared field would be; the field is **present only when the wire carried an extra**, so test for it with `?.`. On the way out, write extras into it and the SDK spreads them onto the wire as plain siblings of the declared fields; a value that is not a `T`, or a key the model already declares, is an `EncodeError` before any request is sent. A model whose schema says `additionalProperties: false` has no such field, and an unknown key on it still passes through both directions untouched. When the spec itself declares a property named `additionalProperties`, that property keeps its name and the record is `additionalProperties2` instead — so whether a model has the field, what it is called and what its `T` is, is read off the model's declaration, never off the spec. A named spec schema whose resolved form is a bare container, or which is used only as a form-encoded body, gets no model file and no exported name: the first is written inline at each use site, the second is flattened onto the operation's request type, one field per property, so read that field list from the request type.

**A schema whose spec declares value constraints carries them on its public schema, and the operations run a structural twin.** The public schema enforces the spec's `minLength`/`maxLength`, `pattern`, `format` (`email`, `hostname`, `ipv4`, `ipv6`, `uri`, `uri-reference`, `json-pointer`), `minimum`/`maximum`, `exclusiveMinimum`/`exclusiveMaximum`, `multipleOf`, `minItems`/`maxItems`/`uniqueItems` and `minProperties`/`maxProperties`, and the keywords on an array's `items` and a map's `additionalProperties`, reported under the item's index or the value's key, in both directions: its `validate(value)` returns `{ success: true }` or `{ success: false, message }`, the message naming every field that breaks one and why, and is how you check a value before sending it. A check never fires on an omitted optional field, and a missing required field is the same structural failure it is on every other model. The SDK's own operations do not apply these constraints — they encode and decode through a structural twin the module keeps for itself and the package root does not export — so a value the service would accept is never refused on the way out, and a service that is ahead of the spec is never refused on the way in. A model that nests a constrained one carries the same split, so its `validate` checks the nested value too and reports its fields under their full path, while the operation sends it through the unexported twin and accepts whatever you built. A model splits this way: `billingSchema` enforces the keywords and the unexported `billingInternalSchema` is what the operations run. A `oneOf` with a discriminator splits the same way: `typingIndicatorRequestSchema` is the discriminated union over the variants' constrained schemas, and the unexported `typingIndicatorRequestInternalSchema` over their structural ones, so the operations check the tag and nothing else. An `anyOf` splits the same way: `contentSchema` is the union over the arms' constrained schemas and the unexported `contentInternalSchema` over their structural ones, so an operation sends any arm by shape, and only `validate` refuses a value that breaks an arm's constraints. Every other model's schema is structural only.

**An operation whose request fields carry constraints of their own exports a request schema beside its request type** — `TwilioSdkClient.updateChallengePasskeysRequestSchema` — which the operation never runs: pass the request object to its `validate` before the call, the way a model's schema checks a model. A field that only nests a constrained model earns no request schema; validate that model with its own.

Every name comes from the package root — there is no default export, and no deep imports:

```ts
import { type AccountType, accountTypeSchema } from "twilio-sdk";
```

---

## Servers & auth

**Authentication is per operation.** Every operation declares the requirement it enforces and the SDK sends exactly that: **898 of the 898 operations** declare a requirement and **0** are public. Each block on a page above carries an **Auth** bullet naming its requirement, `none` included. There is no client-global switch and no per-call override.

| Scheme (as an **Auth** bullet names it) | Configured with | What the SDK sends |
| --- | --- | --- |
| `accountSidAuthToken` | `accountSidAuthToken: { username, password }` | `Authorization: Basic <base64 of username:password>`, UTF-8 |

A scheme **contributes** headers, query parameters and cookies rather than mutating the request, so a credential is encoded by exactly the code that encodes an operation's own parameters. The auth layer goes on **last**, which means a scheme's `Authorization` wins over one the operation declared.

**Composition is emitted, not configured.** Where the spec puts two schemes in one requirement the SDK sends **both**; where it lists alternatives the SDK sends the **first configured** one, in the order the **Auth** bullet prints them. Where it also lists an empty requirement, the operation admits anonymous callers: the SDK sends the credential when it is configured and goes out without one when it is not, which is the only way a secured operation is sent bare. The combinators that express this (`allAuth`, `anyAuth`, `orAnonymous`, `noneAuth`) live in the generated resource modules and are **not exported**.

**A credential may be a function.** Every field typed `SecretProvider` is re-read on **every** request with no caching, so a key can rotate without rebuilding the client. An empty string counts as unset, and a function counts as configured without being invoked; one that returns nothing fails that call with `AuthError` rather than sending it without the credential. The function is handed the call's `signal`, or one that never aborts when the call was given none, and the SDK waits for it to settle — so a function that fetches its credential should pass that signal on, or a cancelled call waits for the fetch to finish.

**A required credential that is not configured is refused before the send.** The call rejects with `AuthError` naming what to set, and nothing goes out. Building the client fails over a credential only when a basic-auth username contains a colon, whether it is set in code or read from `TWILIO_SDK_ACCOUNT_SID_AUTH_TOKEN_USERNAME`, and even if no basic-auth operation is ever called. Any other unset or unusable credential fails only the call that needs it, because which ones a program needs depends on the operations it calls. So a 401 on a call that went out means the server rejected the credential that was sent.

**Credentials from the environment.** A credential field left unset is read from the environment variables the `ClientOptions` table names. A value set in code always wins, including a placeholder copied from a sample. A variable that is unset, empty or whitespace counts as unset. A credential with several members is read only when every required member's variable is set; otherwise the field stays unset, and a call that requires it is refused as above. The variables are read once, when the client is built, so changing one later does not reach an existing client. Where there is no `process.env`, as in a browser, nothing is read.

**serverOptions.** 15 logical servers; each operation is bound to one at generation time, and a block carries a **Server** bullet only when its group is not `default`. Override `serverOptions.default`, `serverOptions.defaultTwilioMessaging`, `serverOptions.defaultTwilioContent`, `serverOptions.defaultTwilioVerify`, `serverOptions.defaultTwilioLookups`, `serverOptions.defaultTwilioNumbers`, `serverOptions.defaultTwilioVideo`, `serverOptions.defaultTwilioConversations`, `serverOptions.defaultTwilioTaskrouter`, `serverOptions.defaultTwilioTrusthub`, `serverOptions.defaultTwilioProxy`, `serverOptions.defaultTwilioStudio`, `serverOptions.defaultTwilioSync`, `serverOptions.defaultTwilioFlex` and `serverOptions.defaultTwilioInsights`.

**Base URLs and overrides.** One row per group, and every cell is overridden at `serverOptions.<group>.<name>`, where `<name>` is `baseUrl` for the whole template or the variable name for one substitution. An override merges with the built-in defaults **key by key**.

| Group | Base URL template | Template variables (default) |
| --- | --- | --- |
| `default` | `https://api.twilio.com` | — |
| `defaultTwilioMessaging` | `https://messaging.twilio.com` | — |
| `defaultTwilioContent` | `https://content.twilio.com` | — |
| `defaultTwilioVerify` | `https://verify.twilio.com` | — |
| `defaultTwilioLookups` | `https://lookups.twilio.com` | — |
| `defaultTwilioNumbers` | `https://numbers.twilio.com` | — |
| `defaultTwilioVideo` | `https://video.twilio.com` | — |
| `defaultTwilioConversations` | `https://conversations.twilio.com` | — |
| `defaultTwilioTaskrouter` | `https://taskrouter.twilio.com` | — |
| `defaultTwilioTrusthub` | `https://trusthub.twilio.com` | — |
| `defaultTwilioProxy` | `https://proxy.twilio.com` | — |
| `defaultTwilioStudio` | `https://studio.twilio.com` | — |
| `defaultTwilioSync` | `https://sync.twilio.com` | — |
| `defaultTwilioFlex` | `https://flex-api.twilio.com` | — |
| `defaultTwilioInsights` | `https://insights.twilio.com` | — |

A `baseUrl` override replaces the template verbatim; variable values are percent-encoded into it. Server variables are filled in once, as the client is built; only the path parameters are expanded per request.

Retries are configurable via `ClientOptions.retry` (`RetryOptions`, source `src/core/retry.ts`) — the field table is under Getting a client.

---

## Runtime & packaging

The facts that change what you type, and the floors that decide whether the package loads at all. This section is the home for all of them.

|  |  |
| --- | --- |
| One entry, two dialects | `import` resolves `dist/esm`, `require` resolves `dist/commonjs`, both through the single `.` export. In a TypeScript CommonJS file the typed spelling is `import sdk = require("twilio-sdk")`; a plain `require` destructure works at run time but yields no types. `instanceof` is reliable **within** one dialect — if your app loads both, the two copies declare separate error classes |
| Consumer compiler settings | Under `exactOptionalPropertyTypes`, **omit or spread** an absent optional rather than assigning `undefined` to it. Under `verbatimModuleSyntax`, names that carry no runtime value (the options types, every model type) must be imported with `import type` |
| Required globals, and only these | Always: `fetch` (or a replacement passed as the `fetch` option), `AbortController`, `AbortSignal.any`, `Headers`, `Request`, `URL`, `setTimeout` and `clearTimeout`, `JSON`, `BigInt`, and `console`, which is read as the package loads. Auth adds more, each reached only once the credential needing it is configured. `TextEncoder` and `btoa` build every `Authorization: Basic` value, sent on every request that authenticates with basic. `crypto.randomUUID` or `crypto.getRandomValues` mints the `Idempotency-Key` a non-GET call carries — **read and never required**, since a runtime offering neither fills the bytes from `Math.random` mixed with the clock and a per-process counter, so the header is always sent. Three more are **read and never required** — `process`, `navigator` and `EdgeRuntime`, which name the host in `X-APIMatic-OS` and `X-APIMatic-Runtime`. A runtime offering none of them sends neither header and works unchanged. `process.env.TWILIO_SDK_LOG` is read at most once, when the client is built and code sets neither a `logger` nor a valid `level`. Logging writes to `console` only as the default logger, and for the warning on a `TWILIO_SDK_LOG` value that is not a level. |
| Values that cross the boundary | `Date` for `date-time`, `string` for `date`, `ArrayBuffer` for an undeclared error body, `Headers` on a result and on a thrown `ResponseError`. The engine also carries a `bigint` int64 path and a base64 `bytes()` codec, reached only where a model uses them |
| Browser distribution | The package ships `dist/esm` and `dist/commonjs` and nothing else — **no bundle, no UMD file, no CDN artifact**. Use it through a bundler, which resolves `zod/v4-mini`, deduplicates it against your own copy and tree-shakes the rest |
| Other runtimes | Deno, Bun, Cloudflare Workers and Vercel Edge are all likely to work — the SDK needs only the globals above and imports no Node built-in — but **none of them is tested for this package**, so nothing here claims support for them |

The browser floor is set by `AbortSignal.any`, which every call uses to combine `RequestOptions.signal`, or a signal that never aborts when there is none, with the attempt's timer. The emitted output needs less: `tshy` builds at `target: ES2022`, so native `#private` fields and methods survive into `dist/`, and those load from Chrome 85, Firefox 90 and Safari 15.

| Browser | Minimum |
| --- | --- |
| Chrome / Edge | **116** |
| Firefox | **124** |
| Safari / iOS Safari | **17.4** |

Below that table the module still loads, down to the emitted-output floor, but every call rejects with a `TypeError`.


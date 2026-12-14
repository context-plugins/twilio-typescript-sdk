<!-- Generated file — do not edit; regenerated with the SDK. -->

# MessagingV3TypingIndicator — operations

Accessor: `client.messagingV3TypingIndicator` · Source: `src/resources/messaging-v3-typing-indicator.ts` · 1 operation · Request and error types: namespace `MessagingV3TypingIndicator`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createV3TypingIndicator

- **Server**: `defaultTwilioMessaging` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createV3TypingIndicator(request: MessagingV3TypingIndicator.CreateV3TypingIndicatorRequest, options?: RequestOptions): ApiPromise<V3IndicatorsTypingJsonResponse, MessagingV3TypingIndicator.CreateV3TypingIndicatorError>`
- **Wire**: `POST /v3/Indicators/Typing.json`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `V3IndicatorsTypingJsonResponse`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `MessagingV3TypingIndicator.CreateV3TypingIndicatorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v3IndicatorsTypingJson400ErrorCreateV3TypingIndicator"` [400] `V3IndicatorsTypingJson400ErrorCreateV3TypingIndicator` · `"v3IndicatorsTypingJson401ErrorCreateV3TypingIndicator"` [401] `V3IndicatorsTypingJson401ErrorCreateV3TypingIndicator` · `"v3IndicatorsTypingJson403ErrorCreateV3TypingIndicator"` [403] `V3IndicatorsTypingJson403ErrorCreateV3TypingIndicator` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MessagingV3TypingIndicator.CreateV3TypingIndicatorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `TypingIndicatorRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `TypingIndicatorRequest` | `typingIndicatorRequestSchema` | `src/models/unions/typing-indicator-request.ts` |
| `V3IndicatorsTypingJsonResponse` | `v3IndicatorsTypingJsonResponseSchema` | `src/models/v3-indicators-typing-json-response.ts` |
| `V3IndicatorsTypingJson400ErrorCreateV3TypingIndicator` | `v3IndicatorsTypingJson400ErrorCreateV3TypingIndicatorSchema` | `src/models/v3-indicators-typing-json400-error-create-v3-typing-indicator.ts` |
| `V3IndicatorsTypingJson401ErrorCreateV3TypingIndicator` | `v3IndicatorsTypingJson401ErrorCreateV3TypingIndicatorSchema` | `src/models/v3-indicators-typing-json401-error-create-v3-typing-indicator.ts` |
| `V3IndicatorsTypingJson403ErrorCreateV3TypingIndicator` | `v3IndicatorsTypingJson403ErrorCreateV3TypingIndicatorSchema` | `src/models/v3-indicators-typing-json403-error-create-v3-typing-indicator.ts` |


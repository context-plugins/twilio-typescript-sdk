<!-- Generated file — do not edit; regenerated with the SDK. -->

# NumbersV1SenderIdRegistrationEmbeddedSession — operations

Accessor: `client.numbersV1SenderIdRegistrationEmbeddedSession` · Source: `src/resources/numbers-v1-sender-id-registration-embedded-session.ts` · 1 operation · Request and error types: namespace `NumbersV1SenderIdRegistrationEmbeddedSession`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSenderIdRegistrationEmbeddedSession

- **Server**: `defaultTwilioNumbers` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createSenderIdRegistrationEmbeddedSession(request: NumbersV1SenderIdRegistrationEmbeddedSession.CreateSenderIdRegistrationEmbeddedSessionRequest, options?: RequestOptions): ApiPromise<NumbersV1CreateEmbeddedSessionResponse, NumbersV1SenderIdRegistrationEmbeddedSession.CreateSenderIdRegistrationEmbeddedSessionError>`
- **Wire**: `POST /v1/SenderIdRegistrations/{BundleSid}/EmbeddedSessions`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `NumbersV1CreateEmbeddedSessionResponse`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `NumbersV1SenderIdRegistrationEmbeddedSession.CreateSenderIdRegistrationEmbeddedSessionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v1SenderIdRegistrationsEmbeddedSessions400ErrorCreateSenderIdRegistrationEmbeddedSession"` [400] `V1SenderIdRegistrationsEmbeddedSessions400ErrorCreateSenderIdRegistrationEmbeddedSession` · `"v1SenderIdRegistrationsEmbeddedSessions404ErrorCreateSenderIdRegistrationEmbeddedSession"` [404] `V1SenderIdRegistrationsEmbeddedSessions404ErrorCreateSenderIdRegistrationEmbeddedSession` · `"v1SenderIdRegistrationsEmbeddedSessions409ErrorCreateSenderIdRegistrationEmbeddedSession"` [409] `V1SenderIdRegistrationsEmbeddedSessions409ErrorCreateSenderIdRegistrationEmbeddedSession` · `"v1SenderIdRegistrationsEmbeddedSessions500ErrorCreateSenderIdRegistrationEmbeddedSession"` [500] `V1SenderIdRegistrationsEmbeddedSessions500ErrorCreateSenderIdRegistrationEmbeddedSession` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NumbersV1SenderIdRegistrationEmbeddedSession.CreateSenderIdRegistrationEmbeddedSessionRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `bundleSid` | `path` | `BundleSid` | `string` | yes |
| `body` | `body` | — | `NumbersV1CreateEmbeddedSessionRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `NumbersV1CreateEmbeddedSessionRequest` | `numbersV1CreateEmbeddedSessionRequestSchema` | `src/models/numbers-v1-create-embedded-session-request.ts` |
| `NumbersV1CreateEmbeddedSessionResponse` | `numbersV1CreateEmbeddedSessionResponseSchema` | `src/models/numbers-v1-create-embedded-session-response.ts` |
| `V1SenderIdRegistrationsEmbeddedSessions400ErrorCreateSenderIdRegistrationEmbeddedSession` | `v1SenderIdRegistrationsEmbeddedSessions400ErrorCreateSenderIdRegistrationEmbeddedSessionSchema` | `src/models/v1-sender-id-registrations-embedded-sessions400-error-create-sender-id-registration-embedded-session.ts` |
| `V1SenderIdRegistrationsEmbeddedSessions404ErrorCreateSenderIdRegistrationEmbeddedSession` | `v1SenderIdRegistrationsEmbeddedSessions404ErrorCreateSenderIdRegistrationEmbeddedSessionSchema` | `src/models/v1-sender-id-registrations-embedded-sessions404-error-create-sender-id-registration-embedded-session.ts` |
| `V1SenderIdRegistrationsEmbeddedSessions409ErrorCreateSenderIdRegistrationEmbeddedSession` | `v1SenderIdRegistrationsEmbeddedSessions409ErrorCreateSenderIdRegistrationEmbeddedSessionSchema` | `src/models/v1-sender-id-registrations-embedded-sessions409-error-create-sender-id-registration-embedded-session.ts` |
| `V1SenderIdRegistrationsEmbeddedSessions500ErrorCreateSenderIdRegistrationEmbeddedSession` | `v1SenderIdRegistrationsEmbeddedSessions500ErrorCreateSenderIdRegistrationEmbeddedSessionSchema` | `src/models/v1-sender-id-registrations-embedded-sessions500-error-create-sender-id-registration-embedded-session.ts` |


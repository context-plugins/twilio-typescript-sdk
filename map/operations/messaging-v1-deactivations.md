<!-- Generated file — do not edit; regenerated with the SDK. -->

# MessagingV1Deactivations — operations

Accessor: `client.messagingV1Deactivations` · Source: `src/resources/messaging-v1-deactivations.ts` · 1 operation · Request and error types: namespace `MessagingV1Deactivations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### fetchDeactivation

- **Server**: `defaultTwilioMessaging` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `fetchDeactivation(request?: MessagingV1Deactivations.FetchDeactivationRequest, options?: RequestOptions): ApiPromise<undefined, MessagingV1Deactivations.FetchDeactivationError>`
- **Wire**: `GET /v1/Deactivations`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `MessagingV1Deactivations.FetchDeactivationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"messagingV1Deactivation"` [307] `MessagingV1Deactivation` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `MessagingV1Deactivations.FetchDeactivationRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `date` | `query` | `Date` | `string` (date) | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MessagingV1Deactivation` | `messagingV1DeactivationSchema` | `src/models/messaging-v1-deactivation.ts` |


<!-- Generated file — do not edit; regenerated with the SDK. -->

# NumbersV1SenderIdRegistration — operations

Accessor: `client.numbersV1SenderIdRegistration` · Source: `src/resources/numbers-v1-sender-id-registration.ts` · 1 operation · Request and error types: namespace `NumbersV1SenderIdRegistration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSenderIdRegistration

- **Server**: `defaultTwilioNumbers` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createSenderIdRegistration(request: NumbersV1SenderIdRegistration.CreateSenderIdRegistrationRequest, options?: RequestOptions): ApiPromise<NumbersV1CreateEmbeddedRegistrationResponse, NumbersV1SenderIdRegistration.CreateSenderIdRegistrationError>`
- **Wire**: `POST /v1/SenderIdRegistrations`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `NumbersV1CreateEmbeddedRegistrationResponse`
- **Error**: `TwilioSdkError` with `kind: "api"`, an instance of `NumbersV1SenderIdRegistration.CreateSenderIdRegistrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v1SenderIdRegistrations400ErrorCreateSenderIdRegistration"` [400] `V1SenderIdRegistrations400ErrorCreateSenderIdRegistration` · `"v1SenderIdRegistrations500ErrorCreateSenderIdRegistration"` [500] `V1SenderIdRegistrations500ErrorCreateSenderIdRegistration` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `NumbersV1SenderIdRegistration.CreateSenderIdRegistrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `NumbersV1CreateEmbeddedRegistrationRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `NumbersV1CreateEmbeddedRegistrationRequest` | `numbersV1CreateEmbeddedRegistrationRequestSchema` | `src/models/numbers-v1-create-embedded-registration-request.ts` |
| `NumbersV1CreateEmbeddedRegistrationResponse` | `numbersV1CreateEmbeddedRegistrationResponseSchema` | `src/models/numbers-v1-create-embedded-registration-response.ts` |
| `V1SenderIdRegistrations400ErrorCreateSenderIdRegistration` | `v1SenderIdRegistrations400ErrorCreateSenderIdRegistrationSchema` | `src/models/v1-sender-id-registrations400-error-create-sender-id-registration.ts` |
| `V1SenderIdRegistrations500ErrorCreateSenderIdRegistration` | `v1SenderIdRegistrations500ErrorCreateSenderIdRegistrationSchema` | `src/models/v1-sender-id-registrations500-error-create-sender-id-registration.ts` |


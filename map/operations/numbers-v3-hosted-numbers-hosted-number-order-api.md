<!-- Generated file — do not edit; regenerated with the SDK. -->

# NumbersV3HostedNumbersHostedNumberOrderApi — operations

Accessor: `client.numbersV3HostedNumbersHostedNumberOrderApi` · Source: `src/resources/numbers-v3-hosted-numbers-hosted-number-order-api.ts` · 1 operation · Request types: namespace `NumbersV3HostedNumbersHostedNumberOrderApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createHostedNumbersHostedNumberOrder

- **Server**: `defaultTwilioNumbers` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createHostedNumbersHostedNumberOrder(request: NumbersV3HostedNumbersHostedNumberOrderApi.CreateHostedNumbersHostedNumberOrderRequestParams, options?: RequestOptions): ApiPromise<NumbersV3HostedNumbersHostedNumberOrder, ApiError>`
- **Wire**: `POST /v3/HostedNumbers/HostedNumberOrders`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `NumbersV3HostedNumbersHostedNumberOrder`
- **Error**: `TwilioSdkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `NumbersV3HostedNumbersHostedNumberOrderApi.CreateHostedNumbersHostedNumberOrderRequestParams` (17):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `phoneNumber` | `form` | `string` | yes |
| `smsCapability` | `form` | `boolean` | yes |
| `accountSid` | `form` | `string` | no |
| `friendlyName` | `form` | `string` | no |
| `uniqueName` | `form` | `string` | no |
| `ccEmails` | `form` | `string[]` | no |
| `smsUrl` | `form` | `string` | no |
| `smsMethod` | `form` | `SmsMethodTwilioNumbers` | no |
| `smsFallbackUrl` | `form` | `string` | no |
| `smsFallbackMethod` | `form` | `SmsFallbackMethodTwilioNumbers` | no |
| `statusCallbackUrl` | `form` | `string` | no |
| `statusCallbackMethod` | `form` | `StatusCallbackMethodTwilioNumbers` | no |
| `smsApplicationSid` | `form` | `string` | no |
| `addressSid` | `form` | `string` | no |
| `email` | `form` | `string` | no |
| `verificationType` | `form` | `HostedNumberOrderEnumVerificationTypeTwilioNumbersPhonebill` | no |
| `verificationDocumentSid` | `form` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SmsMethodTwilioNumbers` | `smsMethodTwilioNumbersSchema` | `src/models/sms-method-twilio-numbers.ts` |
| `SmsFallbackMethodTwilioNumbers` | `smsFallbackMethodTwilioNumbersSchema` | `src/models/sms-fallback-method-twilio-numbers.ts` |
| `StatusCallbackMethodTwilioNumbers` | `statusCallbackMethodTwilioNumbersSchema` | `src/models/status-callback-method-twilio-numbers.ts` |
| `HostedNumberOrderEnumVerificationTypeTwilioNumbersPhonebill` | `hostedNumberOrderEnumVerificationTypeTwilioNumbersPhonebillSchema` | `src/models/hosted-number-order-enum-verification-type-twilio-numbers-phonebill.ts` |
| `NumbersV3HostedNumbersHostedNumberOrder` | `numbersV3HostedNumbersHostedNumberOrderSchema` | `src/models/numbers-v3-hosted-numbers-hosted-number-order.ts` |


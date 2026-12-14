<!-- Generated file — do not edit; regenerated with the SDK. -->

# Api20100401IncomingPhoneNumberLocal — operations

Accessor: `client.api20100401IncomingPhoneNumberLocal` · Source: `src/resources/api20100401-incoming-phone-number-local.ts` · 2 operations · Request types: namespace `Api20100401IncomingPhoneNumberLocal`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createIncomingPhoneNumberLocal

- **Signature**: `createIncomingPhoneNumberLocal(request: Api20100401IncomingPhoneNumberLocal.CreateIncomingPhoneNumberLocalRequest, options?: RequestOptions): ApiPromise<ApiV2010AccountIncomingPhoneNumberIncomingPhoneNumberLocal, ApiError>`
- **Wire**: `POST /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Local.json`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV2010AccountIncomingPhoneNumberIncomingPhoneNumberLocal`
- **Error**: `TwilioSdkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Api20100401IncomingPhoneNumberLocal.CreateIncomingPhoneNumberLocalRequest` (24):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountSid` | `path` | `AccountSid` | `string` | yes |
| `phoneNumber` | `form` | `PhoneNumber` | `string` | yes |
| `apiVersion` | `form` | `ApiVersion` | `string` | no |
| `friendlyName` | `form` | `FriendlyName` | `string` | no |
| `smsApplicationSid` | `form` | `SmsApplicationSid` | `string` | no |
| `smsFallbackMethod` | `form` | `SmsFallbackMethod` | `SmsFallbackMethodVariantUfzvvc` | no |
| `smsFallbackUrl` | `form` | `SmsFallbackUrl` | `string` | no |
| `smsMethod` | `form` | `SmsMethod` | `SmsMethodVariantEemfnw` | no |
| `smsUrl` | `form` | `SmsUrl` | `string` | no |
| `statusCallback` | `form` | `StatusCallback` | `string` | no |
| `statusCallbackMethod` | `form` | `StatusCallbackMethod` | `StatusCallbackMethodVariantSsrqoe` | no |
| `voiceApplicationSid` | `form` | `VoiceApplicationSid` | `string` | no |
| `voiceCallerIdLookup` | `form` | `VoiceCallerIdLookup` | `boolean` | no |
| `voiceFallbackMethod` | `form` | `VoiceFallbackMethod` | `VoiceFallbackMethodVariantVdnibm` | no |
| `voiceFallbackUrl` | `form` | `VoiceFallbackUrl` | `string` | no |
| `voiceMethod` | `form` | `VoiceMethod` | `VoiceMethodVariantUymmjm` | no |
| `voiceUrl` | `form` | `VoiceUrl` | `string` | no |
| `identitySid` | `form` | `IdentitySid` | `string` | no |
| `addressSid` | `form` | `AddressSid` | `string` | no |
| `emergencyStatus` | `form` | `EmergencyStatus` | `IncomingPhoneNumberLocalEnumEmergencyStatus` | no |
| `emergencyAddressSid` | `form` | `EmergencyAddressSid` | `string` | no |
| `trunkSid` | `form` | `TrunkSid` | `string` | no |
| `voiceReceiveMode` | `form` | `VoiceReceiveMode` | `IncomingPhoneNumberLocalEnumVoiceReceiveMode` | no |
| `bundleSid` | `form` | `BundleSid` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SmsFallbackMethodVariantUfzvvc` | `smsFallbackMethodVariantUfzvvcSchema` | `src/models/sms-fallback-method-variant-ufzvvc.ts` |
| `SmsMethodVariantEemfnw` | `smsMethodVariantEemfnwSchema` | `src/models/sms-method-variant-eemfnw.ts` |
| `StatusCallbackMethodVariantSsrqoe` | `statusCallbackMethodVariantSsrqoeSchema` | `src/models/status-callback-method-variant-ssrqoe.ts` |
| `VoiceFallbackMethodVariantVdnibm` | `voiceFallbackMethodVariantVdnibmSchema` | `src/models/voice-fallback-method-variant-vdnibm.ts` |
| `VoiceMethodVariantUymmjm` | `voiceMethodVariantUymmjmSchema` | `src/models/voice-method-variant-uymmjm.ts` |
| `IncomingPhoneNumberLocalEnumEmergencyStatus` | `incomingPhoneNumberLocalEnumEmergencyStatusSchema` | `src/models/incoming-phone-number-local-enum-emergency-status.ts` |
| `IncomingPhoneNumberLocalEnumVoiceReceiveMode` | `incomingPhoneNumberLocalEnumVoiceReceiveModeSchema` | `src/models/incoming-phone-number-local-enum-voice-receive-mode.ts` |
| `ApiV2010AccountIncomingPhoneNumberIncomingPhoneNumberLocal` | `apiV2010AccountIncomingPhoneNumberIncomingPhoneNumberLocalSchema` | `src/models/api-v2010-account-incoming-phone-number-incoming-phone-number-local.ts` |

### listIncomingPhoneNumberLocal

- **Signature**: `listIncomingPhoneNumberLocal(request: Api20100401IncomingPhoneNumberLocal.ListIncomingPhoneNumberLocalRequest, options?: RequestOptions): ApiPromise<ListIncomingPhoneNumberLocalResponse, ApiError>`
- **Wire**: `GET /2010-04-01/Accounts/{AccountSid}/IncomingPhoneNumbers/Local.json`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListIncomingPhoneNumberLocalResponse`
- **Error**: `TwilioSdkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Api20100401IncomingPhoneNumberLocal.ListIncomingPhoneNumberLocalRequest` (8):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountSid` | `path` | `AccountSid` | `string` | yes |
| `beta` | `query` | `Beta` | `boolean` | no |
| `friendlyName` | `query` | `FriendlyName` | `string` | no |
| `phoneNumber` | `query` | `PhoneNumber` | `string` | no |
| `origin` | `query` | `Origin` | `string` | no |
| `pageSize` | `query` | `PageSize` | `number` | no |
| `page` | `query` | `Page` | `number` | no |
| `pageToken` | `query` | `PageToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListIncomingPhoneNumberLocalResponse` | `listIncomingPhoneNumberLocalResponseSchema` | `src/models/list-incoming-phone-number-local-response.ts` |


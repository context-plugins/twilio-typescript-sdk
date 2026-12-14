<!-- Generated file — do not edit; regenerated with the SDK. -->

# Api20100401Domain — operations

Accessor: `client.api20100401Domain` · Source: `src/resources/api20100401-domain.ts` · 5 operations · Request types: namespace `Api20100401Domain`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `twilio-sdk`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createSipDomain

- **Signature**: `createSipDomain(request: Api20100401Domain.CreateSipDomainRequest, options?: RequestOptions): ApiPromise<ApiV2010AccountSipSipDomain, ApiError>`
- **Wire**: `POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains.json`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV2010AccountSipSipDomain`
- **Error**: `TwilioSdkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Api20100401Domain.CreateSipDomainRequest` (14):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountSid` | `path` | `AccountSid` | `string` | yes |
| `domainName` | `form` | `DomainName` | `string` | yes |
| `friendlyName` | `form` | `FriendlyName` | `string` | no |
| `voiceUrl` | `form` | `VoiceUrl` | `string` | no |
| `voiceMethod` | `form` | `VoiceMethod` | `VoiceMethodVariantVtdubx` | no |
| `voiceFallbackUrl` | `form` | `VoiceFallbackUrl` | `string` | no |
| `voiceFallbackMethod` | `form` | `VoiceFallbackMethod` | `VoiceFallbackMethodVariantSsuqwc` | no |
| `voiceStatusCallbackUrl` | `form` | `VoiceStatusCallbackUrl` | `string` | no |
| `voiceStatusCallbackMethod` | `form` | `VoiceStatusCallbackMethod` | `VoiceStatusCallbackMethodVariantQqkszq` | no |
| `sipRegistration` | `form` | `SipRegistration` | `boolean` | no |
| `emergencyCallingEnabled` | `form` | `EmergencyCallingEnabled` | `boolean` | no |
| `secure` | `form` | `Secure` | `boolean` | no |
| `byocTrunkSid` | `form` | `ByocTrunkSid` | `string` | no |
| `emergencyCallerSid` | `form` | `EmergencyCallerSid` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VoiceMethodVariantVtdubx` | `voiceMethodVariantVtdubxSchema` | `src/models/voice-method-variant-vtdubx.ts` |
| `VoiceFallbackMethodVariantSsuqwc` | `voiceFallbackMethodVariantSsuqwcSchema` | `src/models/voice-fallback-method-variant-ssuqwc.ts` |
| `VoiceStatusCallbackMethodVariantQqkszq` | `voiceStatusCallbackMethodVariantQqkszqSchema` | `src/models/voice-status-callback-method-variant-qqkszq.ts` |
| `ApiV2010AccountSipSipDomain` | `apiV2010AccountSipSipDomainSchema` | `src/models/api-v2010-account-sip-sip-domain.ts` |

### deleteSipDomain

- **Signature**: `deleteSipDomain(request: Api20100401Domain.DeleteSipDomainRequest, options?: RequestOptions): ApiPromise<undefined, ApiError>`
- **Wire**: `DELETE /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{Sid}.json`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `TwilioSdkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Api20100401Domain.DeleteSipDomainRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountSid` | `path` | `AccountSid` | `string` | yes |
| `sid` | `path` | `Sid` | `string` | yes |

### fetchSipDomain

- **Signature**: `fetchSipDomain(request: Api20100401Domain.FetchSipDomainRequest, options?: RequestOptions): ApiPromise<ApiV2010AccountSipSipDomain, ApiError>`
- **Wire**: `GET /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{Sid}.json`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ApiV2010AccountSipSipDomain`
- **Error**: `TwilioSdkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Api20100401Domain.FetchSipDomainRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountSid` | `path` | `AccountSid` | `string` | yes |
| `sid` | `path` | `Sid` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ApiV2010AccountSipSipDomain` | `apiV2010AccountSipSipDomainSchema` | `src/models/api-v2010-account-sip-sip-domain.ts` |

### listSipDomain

- **Signature**: `listSipDomain(request: Api20100401Domain.ListSipDomainRequest, options?: RequestOptions): ApiPromise<ListSipDomainResponse, ApiError>`
- **Wire**: `GET /2010-04-01/Accounts/{AccountSid}/SIP/Domains.json`
- **Auth**: `accountSidAuthToken`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ListSipDomainResponse`
- **Error**: `TwilioSdkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Api20100401Domain.ListSipDomainRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountSid` | `path` | `AccountSid` | `string` | yes |
| `pageSize` | `query` | `PageSize` | `number` | no |
| `page` | `query` | `Page` | `number` | no |
| `pageToken` | `query` | `PageToken` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListSipDomainResponse` | `listSipDomainResponseSchema` | `src/models/list-sip-domain-response.ts` |

### updateSipDomain

- **Signature**: `updateSipDomain(request: Api20100401Domain.UpdateSipDomainRequest, options?: RequestOptions): ApiPromise<ApiV2010AccountSipSipDomain, ApiError>`
- **Wire**: `POST /2010-04-01/Accounts/{AccountSid}/SIP/Domains/{Sid}.json`
- **Auth**: `accountSidAuthToken`
- **Request body**: `application/x-www-form-urlencoded;charset=UTF-8` — every field marked `form`
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ApiV2010AccountSipSipDomain`
- **Error**: `TwilioSdkError` with `kind: "api"` — untyped, `payload.kind` always `"undeclared"`

**Fields** — `Api20100401Domain.UpdateSipDomainRequest` (15):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `accountSid` | `path` | `AccountSid` | `string` | yes |
| `sid` | `path` | `Sid` | `string` | yes |
| `friendlyName` | `form` | `FriendlyName` | `string` | no |
| `voiceFallbackMethod` | `form` | `VoiceFallbackMethod` | `VoiceFallbackMethodVariantSsuqwc` | no |
| `voiceFallbackUrl` | `form` | `VoiceFallbackUrl` | `string` | no |
| `voiceMethod` | `form` | `VoiceMethod` | `VoiceMethodUpdateSipDomain` | no |
| `voiceStatusCallbackMethod` | `form` | `VoiceStatusCallbackMethod` | `VoiceStatusCallbackMethodVariantQqkszq` | no |
| `voiceStatusCallbackUrl` | `form` | `VoiceStatusCallbackUrl` | `string` | no |
| `voiceUrl` | `form` | `VoiceUrl` | `string` | no |
| `sipRegistration` | `form` | `SipRegistration` | `boolean` | no |
| `domainName` | `form` | `DomainName` | `string` | no |
| `emergencyCallingEnabled` | `form` | `EmergencyCallingEnabled` | `boolean` | no |
| `secure` | `form` | `Secure` | `boolean` | no |
| `byocTrunkSid` | `form` | `ByocTrunkSid` | `string` | no |
| `emergencyCallerSid` | `form` | `EmergencyCallerSid` | `string` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VoiceFallbackMethodVariantSsuqwc` | `voiceFallbackMethodVariantSsuqwcSchema` | `src/models/voice-fallback-method-variant-ssuqwc.ts` |
| `VoiceMethodUpdateSipDomain` | `voiceMethodUpdateSipDomainSchema` | `src/models/voice-method-update-sip-domain.ts` |
| `VoiceStatusCallbackMethodVariantQqkszq` | `voiceStatusCallbackMethodVariantQqkszqSchema` | `src/models/voice-status-callback-method-variant-qqkszq.ts` |
| `ApiV2010AccountSipSipDomain` | `apiV2010AccountSipSipDomainSchema` | `src/models/api-v2010-account-sip-sip-domain.ts` |


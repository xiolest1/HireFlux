# Production admission qualification and closure

This runbook describes the local LAUNCH-04 readiness candidate and the controls a
separately authorized operator must verify. Ordinary production synthesis uses
admin-only Cognito creation and a false Lambda registration advertisement.
Production Demo stays explicitly paused for CLOSED readiness. The latest
accepted production control evidence is dated and the Demo policy row requires
its own fresh read before any admission operation.

## Registration and release qualification

One CLOSED frontend build can support runtime advertising of both states. A
trusted startup configuration establishes the exact environment, API origin,
Cognito binding, capability set, scopes and account policy. Signup requires a
fresh, valid OPEN decision for the current operation before the workspace
switches or the app hands off to Cognito. A CLOSED, unavailable or invalid
decision does not retire the current Demo or Personal workspace. Returning
sign-in, valid callbacks, session restoration and logout use the stable trust
contract independently of signup availability.

The browser bundle verifier checks the compiled CLOSED default, runtime
compatibility, source and artifact integrity, and exact deployment binding. The
separate offline CDK qualification compares ordinary CLOSED, controlled OPEN and
reverse CLOSED for the same artifact. The only activation properties are Cognito
`AdminCreateUserConfig.AllowAdminCreateUserOnly` and Lambda
`COGNITO_SELF_REGISTRATION_ENABLED`. Review the historical Amplify
`CustomHeaders` difference separately from any new Lambda asset delta.
Subsequent publication requires an exact reviewed source revision, protected
remote CI, attested binaries, and staging qualification against the reviewed
bindings. Offline intent and bundle evidence establish local compatibility.
The operator verifies live provider admission and live Lambda advertisement
independently under future authorization.

Direct Cognito enrollment is possible when provider admission is OPEN. An
already-created unconfirmed identity may still complete verification after
closure, and a verified existing identity can bootstrap independently of the
registration advertisement. Before activation, the owner must choose between a
brief independently supervised provider-open window with receipt of residual
risk and a provider-enforced synthetic identity restriction and deadline.

## Demo lease

The enabled hosted policy uses schema 2. The policy requires a canonical
lowercase UUIDv4 `lease_id`, integer UTC epoch-second `admission_ends_at`, and
`reservation_limit` of 1–1,000 in addition to the positive version and existing
daily and minute limits. Use a fresh lease ID for approval of a new allocation.
The same DynamoDB reservation transaction checks the exact policy version and
updates the reservation, applicable UTC day and minute counters, and one
persistent counter for the lease. The lease counter keeps its deadline and
allocation so that retries, bucket rollover, and policy replacement cannot
silently replenish that allocation. A reservation consumed by failed
provisioning remains charged to the lease.

The hosted request evaluates a deadline at most seven days ahead. It refreshes
time and bucket selection before a new reservation dispatch, with at most one
bucket refresh. The reservation client has a two-second connect timeout and a
two-second read timeout with SDK retries disabled. Dispatch needs strictly more
than five seconds of remaining authority. This is a conservative process-side
bound. DynamoDB evaluates conditions against the values in the request and has
no transaction commit-time clock expression. Treat an unclear transaction
outcome as ambiguous and reconcile it before retrying. A reservation already
committed and a valid READY replay stay subject to their existing session and
replay rules. The signed session lifetime remains 24 hours. DynamoDB TTL is
eventual workspace cleanup. Lease expiry restricts new issuance and final
closure still requires an explicit OFF policy.

The lease adds one retained counter item per allocation and a counter read and
transactional update on new issuance. It reuses the existing table and IAM
policy. Existing workspace access does not consult admission.

## Owner fallback and verification

Use an independently authenticated AWS Console or CloudShell session only
during a separately authorized operation. Before a future opening, confirm the
owner can identify and close all three controls using that independent session.
Use the accepted physical inventory to cross-check account, region
`us-east-1`, stack `hireflux-production`, and the resource IDs below. Keep
credentials, environment secrets, tokens, and raw account data out of evidence.
The three actions are independent so that a failure in one does not prevent
closing the others.

1. **Cognito.** Select the production pool `us-east-1_7es0aBYL2`. Restore
   administrator-only creation and confirm by reading the pool configuration
   back. Confirm the accepted client, deletion protection, and other settings
   remain intact. Use a narrowly scoped control and preserve the live
   configuration when an update API requires additional fields.
2. **Lambda.** Resolve the exact production function through the stack inventory.
   Use the latest successful configuration and revision, preserve the full
   environment map in the private operator session, and change only
   `COGNITO_SELF_REGISTRATION_ENABLED` to `false`. When using the API, condition
   the update on the revision ID. Wait for `LastUpdateStatus=Successful` and
   read back the flag, code digest, and revision. Retain only sanitized evidence.
3. **Demo.** Use a strongly consistent read of the production table
   `hireflux-production-WorkspaceTable68AC2584-1K92OLSOV1I1Y`, at
   `PK=DEMO_ADMISSION#CONTROL` and `SK=POLICY`. Verify the key, entity type and
   current positive version. Write the exact OFF item below with the previous
   version incremented by one. Preserve the reviewed daily and minute limits.
   Use a conditional write requiring the exact observed schema version, policy
   version and entity type. For a genuinely absent item, require
   `attribute_not_exists(PK)` and use the approved initial version and limits.
   Stop and reconcile malformed metadata, an unexpected owner target, a
   version change, or an unclear write. Finish with a strong read of the exact
   OFF shape. Do not delete lease counters or session/reservation records.

The interoperable rollback row contains exactly these fields and types. The
schema-2 disabled shape uses the same fields with `schema_version=2`.

```text
PK             S  DEMO_ADMISSION#CONTROL
SK             S  POLICY
entity_type    S  DEMO_ISSUANCE_POLICY
schema_version N  1
enabled        BOOL false
version        N  <positive incremented integer>
daily_limit    N  <reviewed integer 1–1000>
minute_limit   N  <reviewed integer 1–60>
```

Closure is verified once the provider reads admin-only, the successful Lambda
revision reads false, and a strong policy read returns OFF. If the deployment
session stops or a mutation times out, use the owner's independent session to
read and close each control. Capture sanitized timestamps, request IDs, version
and code or configuration identity. Reconcile unexpected Cognito identities,
pending confirmations and Demo reservations using separately authorized
evidence. Resolve the observed state before repeating a provider or reservation
mutation.

## Admission reversal and artifact rollback

Ordinary signup or Demo closure uses the relevant controls above while retaining
the qualified artifacts and valid sessions. Before rolling back to the
historical frontend, verify both provider admin-only and Lambda advertisement
false. The older frontend couples the advertisement to its compiled CLOSED
setting and can reject otherwise valid configuration when they differ.
Before restoring the historical Lambda ZIP, verify the exact schema-1 OFF row
above. The historical backend can accept an enabled schema-1 policy without a
deadline. Never use enabled schema 1 as a bridge. Re-check the three admission
controls and accepted artifact identities after an authorized rollback.

Emergency reserved-concurrency shutdown stops all Lambda API processing,
including existing sessions and accounts. Cognito admission must still be
closed at the provider and Demo must still be set OFF. Treat this as separately
authorized whole-backend containment.

## Sensitive responses

The application sends `Cache-Control: no-store` for versioned API responses,
including workspace data, credentials, exports, account lifecycle and API
errors. Success and error envelopes, request identifiers, contents and export
disposition retain their contracts. CORS preflight keeps its existing policy.
Amplify static asset caching is independent. Continue to clear client query and
identity state at the established workspace boundaries. Previously downloaded
files and browser history remain subject to their own retention.

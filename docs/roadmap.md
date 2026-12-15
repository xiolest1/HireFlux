# Roadmap

## ERA IV — Stable Maintenance

On December 15, 2026, the owner accepted the application, production technical
opening, repository documentation, published portfolio and operating procedures.
Checkpoint 3, LAUNCH-05 and ERA III are complete. The owner moved the elapsed
72-hour review into ERA IV as its first routine maintenance activity. The full
operating interval remains to be reviewed. [Release evidence](operations.md)

Keep the existing bounded production Demo lease, closed Personal Account
registration in both environments, and staging Demo OFF. Preserve the existing
security, privacy and cost safeguards. Review the pilot on December 17 at
3:30 p.m. EST (20:30 UTC) and reconcile the remaining interval at or after
expiry at 3:58:34 p.m. EST (20:58:34 UTC). If the evidence supports continued
admission, the proposed seven-day lease allows 15 total reservations, five per
UTC day and one per minute, with separate authorization for any renewal.

- **While Demo is open.** Keep alarm emails actionable. During the initial pilot,
  review capacity, policy expiry, service health and attributed costs daily.
  Make a manual renewal decision before expiry and reconcile actual reservations
  and alerts after each window. Review tagged and untagged cost trends.
- **Periodic engineering.** Review dependencies, security advisories and
  relevant provider changes. Keep documentation tied to release evidence.
  Run targeted regressions for changed behavior and required protected CI for
  each source release. Rehearse recovery when the data lifecycle changes.
- **Deferred operational work.** Review infrastructure declaration differences
  before changes to those resources. Improve cost attribution and arrange final
  disposition of the designated synthetic account through an approved workflow.
- **Future Personal Account registration.** First verify returning accounts
  on the current release, review direct Cognito signup and resend behavior and
  email capacity, and agree on privacy disclosures, support and recovery.
- **Optional product work.** Prioritize usability issues supported by actual
  visitor feedback. A completed portfolio project can operate without a feature
  development schedule.

## Historical implementation plan

## November 3 local implementation checkpoint

[Phase 7B Batch 3](phase7b-batch3-local-handoff.md) locally qualifies shared
production CDK/IAM, Demo route throttling, per-app headers, target-specific build
projection, actual backend ZIP/Linux runtime and future release review contracts.
[Batch 1](phase7b-batch1-local-handoff.md) trust and
[Batch 2](phase7b-batch2-local-handoff.md) atomic admission are preserved.
The owner-selected Option A remains one shared production site/API/Lambda/table
with separate staging. Registration is configured CLOSED; new issuance remains
default-paused; production identities remain unbound/unpublished. Root header
retirement, real bindings, staging compatibility, cloud provisioning, recovery,
operations and genuine account acceptance all require separate approval.

This adds no phase and does not change the established Phase 7B–7G order.
Batch 3 is local engineering evidence. No later phase begins automatically.
The full handoff explicitly records three unintended static staging callback GETs
from a failed browser fixture; the corrected all-intercepted suite passed with
zero forwarded requests. No live application API/account activity resulted.
The dated entries below remain historical, not fresh AWS inventory.

The October 23 Phase 5E backend/Cognito and frontend deployments are complete at
`ff18c6762aa1a1f5f423667659cfae83f74f786e`; live authenticated-user acceptance
is **paused / incomplete**. Phase 5F Execution 1 is the current local architecture
and UX planning milestone. See the [self-service registration plan](phase5f-self-service-registration-plan.md)
for the evidence, required changes and separate implementation/rollout gates.
Public registration remains disabled in the recorded deployment; this roadmap
does not authorize AWS actions or accept untested authentication behavior.

For the earlier recorded Phase 4 staging disposition and remaining qualifications, use
the [October 20 Phase 4H acceptance and evidence freeze](phase4h-staging-acceptance.md)
and [sanitized evidence index](phase4h-evidence-index.json), together with the
[Phase 4G financial update](phase4g-operations-reliability-cost-verification.md),
the [Phase 4F browser qualifications](phase4f-hosted-browser-verification.md),
the [Phase 4E live backend qualifications](phase4e-live-backend-verification.md)
and historical [provider-recovery checkpoint](phase4d-provider-recovery-outcome.md#october-19-staging-deployment-and-initial-build).
It is dated operational evidence, not fresh live-state verification or permission
for another deployment, build, or recovery action.

## Current execution order

This section records the earlier production-account phase sequence and supersedes the ordering of
the earlier product milestone descriptions. Those milestones remain scope
references. The local demo and Phase 2A backend foundation are implemented.
Completed phase entries describe their exit checkpoints, including then-absent
resources, not today's AWS inventory. The provider-recovery checkpoint above
records the earlier deployment progress. The Phase 5 entries below distinguish
implemented/deployed account capabilities from unfinished live acceptance.

- **Phase 1 — completed:** architecture/readiness audit.
- **Phase 2A — completed:** provider-neutral durable principal/data lifetime,
  authenticated empty atomic bootstrap, central durable readiness, compatible
  local adoption/recovery, and shared demo/durable product services. See
  [ADR 0005](adr/0005-durable-local-workspace-bootstrap.md).
- **Phase 2B — completed:** provider-neutral frontend sessions, demo and development-only
  durable local adapters, validated bootstrap before protected rendering, fresh
  generation caches, stale async-result fencing, and server-owned durable preferences.
  See [ADR 0006](adr/0006-frontend-workspace-session-boundary.md).
- **Phase 2C — completed:** strong durable application manifest, verified local
  backfill, commit-time ACTIVE guards, one-way bounded resumable erasure with a
  minimal tombstone, and record/byte/work-bounded strong JSON export. See
  [ADR 0007](adr/0007-durable-workspace-manifest-and-erasure.md).
- **Phase 3A — completed:** standalone TypeScript CDK v2 foundation, explicit
  staging/production configuration, shared empty stack, isolated offline synth,
  naming/tags, tests, and local CI checks. See [infra guide](../infra/README.md)
  and [ADR 0008](adr/0008-aws-cdk-environment-foundation.md). The CDK bundled
  dependency advisory is open and must be rechecked before asset packaging.
- **Phase 3B — completed:** dedicated Mangum entry point and deterministic,
  self-contained Python 3.14 Linux x86_64 ZIP; locked wheels, isolated native
  imports/cold/warm HTTP API tests, read-only/runtime security checks and CI.
  See [backend guide](../backend/README.md) and
  [ADR 0009](adr/0009-lambda-runtime-and-deterministic-packaging.md). No AWS
  function or CDK asset is added. The pre-packaging CDK advisory recheck found
  no new release; backend packaging does not invoke or bundle that toolchain.
- **Phase 3C — completed locally:** one DynamoDB table per environment with exact
  local schema/TTL, on-demand capacity, AWS-owned encryption, stable identity,
  Python/CDK parity, replaceable staging and protected/retained production.
  See [ADR 0010](adr/0010-dynamodb-cloud-lifecycle.md). No AWS deployment.
- **Phase 3D — completed locally:** verified prebuilt Python 3.14/x86_64 ZIP,
  one Lambda/HTTP API per environment, explicit least-privilege execution role,
  generated signing secrets read at cold start, shared fail-closed CORS policy,
  production Cognito-unavailable semantics and bounded proxy response encoding.
  See [ADR 0011](adr/0011-lambda-http-api-security-boundary.md). Nothing deployed.
- **Phase 3E — completed locally:** independent static Amplify app/branch,
  NoEcho deployment credential input, frontend monorepo build, token-derived
  exact CORS origin, branch-level API injection, acyclic references, SPA/header
  validation and deployment-style artifact scans. See
  [ADR 0012](adr/0012-amplify-hosting-origin-wiring.md). No hosting deployed.
- **Phase 3F — completed locally:** explicit finite JSON log groups, privacy-safe
  access logs, scoped logging IAM, five native alarms, one dashboard, API throttles,
  reserved concurrency, optional operator notifications and AND-tagged budgets.
  See [ADR 0013](adr/0013-operational-guardrails.md). No operational resource is live.
- **Phase 3G — completed locally:** complete synthesized security/isolation/
  cost/lifecycle review, two concrete interview pagination/transaction-bound
  corrections, rebuilt qualified ZIP and fresh full checks. Decision:
  **PASS WITH EXPLICIT PHASE 4 CONDITIONS**; zero open local pre-4 defects,
  20 pending live qualification rows and six production finding groups.
  See [complete handoff](production-account-readiness.md#46-phase-3g-final-synthesized-review-and-handoff).
  All Phase 3 slices stop at local definition/synthesis/tests; the advisory and
  anonymous issuance risk remain open for supervised staging acceptance only.
- **Phase 4A — source qualified:** accepted 3G checkpoint is stored on the intended
  GitHub main branch; all five quality jobs passed, downloaded artifacts and
  retention were inspected, and fresh local gates passed. The cross-compressor
  ZIP hash discrepancy is fully explained with identical extracted files and
  a controlled reconstruction of the exact remote hash. See the
  [Phase 4A handoff](production-account-readiness.md#47-phase-4a-source-control-and-remote-ci-qualification).
- **Phase 4B — bootstrap verified (historical):** Lambda headroom, temporary
  non-root identity and the accepted personal-lab/Billing baseline were verified.
  Standard CDKToolkit's broad administrative authority was separately approved;
  its resources, version and termination protection were verified before application
  deployment. See the [Phase 4B checkpoint](production-account-readiness.md#51-phase-4b-applied-quota-and-bootstrap-approval-checkpoint),
  with original blocked evidence retained in sections 48–50.
- **Phase 4C — complete with documented supervised 4D conditions:** source/account/
  toolkit and independently downloaded Linux artifacts qualified; regional GitHub App
  installed with explicit owner approval and verified HireFlux-only selection;
  secure operator bridge tested offline. Blank email selected; real PAT creation
  is timed to 4D, with post-resource tag activation subject to separate approval
  and 4G coverage review. See the
  [deployment contract](phase4c-deployment-contract.md).
- **Phase 4D — completed:** staging infrastructure, initial build and bounded
  public HTTPS readiness passed; the separate verifier's root-bootstrap path
  assumption was resolved without changing the deployed app. See the
  [dated resolution](phase4d-provider-recovery-outcome.md#october-19--https-verifier-resolved-bounded-phase-4e-completed).
  The [October 15 CLI stop](phase4d-deployment-outcome.md),
  [October 16 rollback](phase4d-recovery-outcome.md) and
  [October 18 handoff](phase4d-provider-recovery-handoff.md) remain historical
  evidence, not unused operational authorization.
- **Phase 4E — passed with explicit qualifications:** bounded real backend
  contracts, isolation, persistence, item TTL samples and API diagnostics passed.
  Natural signed expiry, physical TTL cleanup, live secret-failure behavior and
  Lambda warning/error delivery remain unverified. See the
  [live backend handoff](phase4e-live-backend-verification.md).
- **Phase 4F — passed with explicit qualifications:** hosted browser workflows,
  responsive views, session exit and existing artifact/entry-byte verification
  passed. An unrelated preference save marks the unchanged automatic zone manual;
  live UI conflict display and exhaustive browser network coverage remain
  unverified. See the [browser handoff](phase4f-hosted-browser-verification.md)
  for the owner acceptance/repair boundary and 4G entry conditions.
- **Phase 4G — passed with explicit qualifications; cash-funded baseline accepted; billable tests paused:** unchanged
  resources, existing metrics, logs and low-cost projections verified without
  additional API traffic. Root Bills now shows $1.77 applied credits / $0.00
  estimated payable; approximately $1.77 gross at displayed precision, versus
  Billing Home $1.78. Root Credits shows $118.07 estimated remaining but both
  grants are marked Expired on October 6, with inconsistent category/history
  displays. No usable coverage is established. The owner explicitly accepted
  cash funding without a promotional offset and retained the test pause. No additional
  billable test traffic is authorized without explicit resume. The owner accepted
  the operational qualifications for the final staging decision.
  See the [operations/cost handoff](phase4g-operations-reliability-cost-verification.md).
- **Phase 4H — complete with explicit qualifications:** L01–L20 reconciled and
  source/artifact/evidence identities frozen for limited owner-supervised private
  fictional-demo evaluation. Unperformed expiry, cleanup, fault and browser paths
  remain unverified; L17 is N/A with blank email. The test pause remains active;
  no invitations, unattended use, maintenance release or Phase 5 starts implicitly.
  See the [final acceptance](phase4h-staging-acceptance.md). Broader/production
  safeguards and the original Phase 5–7 gates remain deferred.
- **Phase 5A — complete:** accepted Cognito architecture/implementation contract.
- **Phase 5B — complete locally with explicit qualifications:** additive backend
  authentication, trusted JWT/provider admission and empty persistent accounts;
  [implementation/results](phase5b-backend-cognito-handoff.md). No cloud release.
- **Phase 5C — complete locally with explicit qualifications:** frontend OAuth,
  isolated persistent-account sessions, rotation/logout and Settings correction;
  [implementation/results](phase5c-frontend-cognito-handoff.md). Fake providers only;
  no cloud release or real account verification.
- **Phase 5D — complete locally with explicit qualifications:** recent-authenticated
  JSON export and confirmed erasure, safe provider finalization/reconciliation,
  restricted account UI, four closed-registration Cognito resources and qualified
  release artifacts. [Implementation/results and bounded 5E proposal](phase5d-account-lifecycle-handoff.md).
  No cloud deployment or real provider verification. The [5D.1 maintenance addendum](phase5d1-cdk-security-remediation.md)
  resolves the CDK dependency qualification with zero resource/template changes;
  all other 5D qualifications and the separate 5E authorization gate remain.
- **Phase 5E — deployment complete; live acceptance paused / incomplete:** the
  October 23 Execution 3 receipt records `UPDATE_COMPLETE`, four Cognito additions,
  two modifications and no replacements. Execution 4 records Amplify job 4
  `SUCCEED` at the accepted release, hosted static/header checks and signed-out
  browser checks. Execution 5 stopped before invitations: zero users, emails,
  authentication journeys or deletions; five application API requests were
  recorded. **Live authenticated behavior is not accepted.** The original
  append-only ledger and deployment receipts are preserved. Execution 6 final
  acceptance/retained-state closeout is pending; deployment success is not full
  Phase 5E acceptance.
- **Phase 5F — current: self-service registration and onboarding.** Execution 1
  architecture/source/UX planning was approved. Execution 2 implements local managed
  signup entry, default-closed unified registration configuration, account-aware
  landing/empty Home and focused regressions. Local qualification passes, including
  the separately authorized same-major security patches: fresh frontend audit has
  zero findings, and affected checks were rerun. Approved isolated npm 11 generated
  the minimal format-3 lock; the existing npm 10 `ci` workflow passed. Evidence is in
  the [5F implementation status](phase5f-self-service-registration-plan.md).
  Controlled staging rollout and real-user acceptance require separate authorization;
  deployed registration remains closed in the accepted evidence.
  Unfinished Phase 5E two-user isolation, persistence, recovery, refresh/logout,
  export and deletion checks become mandatory Phase 5F live-acceptance criteria,
  rather than restarting the abandoned invitation automation. A bounded signup
  trial is not permission to leave public registration enabled.
- **Phase 6 — planned:** broader product UX/UI, accessibility, performance and
  hardening, building on Phase 5F's focused onboarding. Preserve the original
  production-hardening and release-qualification gates.
- **Phase 7 — planned:** separately authorized production readiness and deployment
  after live authentication/lifecycle acceptance and the preceding protection,
  recovery, privacy and operational gates.

Each phase is bounded work, not authorization to implement subsequent phases.
The intended public entry points are **Explore Demo** without an account,
**Create Account** for a private persistent workspace, and **Sign In** for returning
users. Administrator invitations are testing/optional private-beta tooling only.
Demo data remains fictional and temporary, with no automatic transfer into an
account. Staging remains disposable; it is not approval to store genuine job-search
records or a promise of backup/recovery. No recruiter roles or organization features
are added.
Attachments, real reminders/email, and other optional product services remain
separate future capabilities. The detailed Phase 2A evidence and remaining safety
limits are in [readiness audit section 37](production-account-readiness.md#37-phase-2a-implementation-and-handoff).

## Earlier product milestone scope references

## Milestone 1 - local vertical slice

Deliver the complete local path `React -> FastAPI -> DynamoDB Local`.

Acceptance criteria:

- Root configuration, local setup, architecture, data access patterns, status policy, ADRs, and developer commands are documented.
- DynamoDB Local has persistent Compose storage and an explicit idempotent table initializer.
- Local auth supplies a fixed durable owner and fails closed outside local/test and deployed runtimes. Phase 2A requires explicit bootstrap before ordinary profile/workspace operations.
- `/health`, `/api/v1/me`, versioned application CRUD/archive/status/activity routes, OpenAPI, CORS, request IDs, and the stable error envelope are implemented.
- Owner-scoped create, list, get, edit, archive, restore, and status transitions work with cursor pagination and optimistic concurrency.
- Application creation and every status change append activity.
- The responsive React UI exercises the full application flow with accessible loading, empty, validation, and error states.
- Isolated backend/frontend tests cover configuration failure, ownership, transitions, pagination, API errors, validation, and critical UI flows; lint, type checks, and production build pass; a local smoke test is attempted when Docker is available.

## Milestone 1.1 - isolated demo workspace (implemented)

Acceptance criteria: public candidate-focused landing page; one-click signed 24-hour workspace; uniquely derived owner identity; fictional seeded applications and activity; protected application routes; bearer-token API calls; reset/exit and expiry behavior; query-cache clearing on identity changes; unsaved-form navigation warning; DynamoDB TTL metadata; and isolation, tamper, expiry, routing, and reset tests.

## Milestone 2 - local workspace home and richer workflow (implemented)

Dependencies: stable Milestone 1 keys and service boundaries.

Acceptance criteria: production-style protected workspace Home at `/dashboard`; expanded nine-status workflow; deterministic 30-application candidate dataset; owner-scoped notes and interviews; actionable follow-ups; dashboard and filterable analytics with server-owned historical milestones and explicit denominators; dashboard status/funnel counters; GSI3 scheduling; status/search/source/work-mode filters and sorting; persisted temporary-workspace settings; richer activity history; idempotent local reconciliation; and transactional projection maintenance. No scans in request paths.

AWS infrastructure, persistent accounts, attachments, email delivery, and real notification delivery remain outside this local milestone.

## Milestone 3 - persistent accounts with Cognito (selected product direction)

Execution: Phase 5, after frontend sessions, persistent-account safety, CDK synth,
and staging of the existing demo. The Phase 2A local durable backend does not
implement this account authentication capability.

Dependencies: stable identity port and deployed-environment configuration design.

Persistent accounts are now selected alongside the no-account demo. Acceptance
criteria: signup, verification, login and reset flows; server-side access-token
signature/issuer/client/scopes/token-use/expiry verification and trusted admission;
direct Cognito `sub` ownership; STANDARD_USER only with no group/custom-role grants;
safe export/erasure/provider finalization; and proof that local auth cannot start
in deployed environments. Phase 5A–5E supplies the deployed foundation; Phase 5F
adds self-service registration and completes real-user acceptance. Existing
implementation does not substitute for those live checks.

## Milestone 4 - private attachments

Dependencies: stable owner identity and application child-record authorization; persistent personal uploads additionally require persistent accounts.

Acceptance criteria: private S3, short-lived presigned operations, metadata-only DynamoDB items, content-type/size/key restrictions, ownership checks, blocked public access, encryption, lifecycle cleanup, and clear UI errors.

## Milestone 5 - AWS infrastructure

Execution: Phase 3 defines/synthesizes infrastructure; Phase 4 deploys the staging
demo. Production deployment is Phase 7 after hardening, not part of local bootstrap.

Dependencies: local functional baseline and configuration contracts.

Acceptance criteria: TypeScript CDK for separate staging/production Amplify branches, HTTP API, one Lambda/Mangum API, separate DynamoDB tables, secrets, and CloudWatch; SPA rewrite rules; structured logs, alarms, throttling, constrained concurrency, and 7-14 day demo log retention; least-privilege IAM; explicit retention/deletion decisions; no NAT Gateway or embedded credentials. Cognito and S3 are included only when their optional product milestones are selected.

## Milestone 6 - reminders and email

Dependencies: interviews/follow-ups, deployed identity, and infrastructure.

Acceptance criteria: owner-scoped EventBridge schedules, an explicit non-HTTP event handler/worker, idempotent reminder handling, SES configuration, retry/failure visibility, schedule cleanup, notification records, and a notification center with read/unread behavior.

## Milestone 7 - CI/CD

Dependencies: repeatable tests/builds and CDK environments.

Acceptance criteria: GitHub Actions test/lint/build gates, AWS OIDC with scoped roles, environment protections, deployment checks, migration ordering, and rollback guidance. No stored long-lived AWS access keys.

## Milestone 8 - public-demo hardening

Dependencies: deployed end-to-end app and measured behavior.

Acceptance criteria: low budget alerts, API throttling, appropriate concurrency/throughput guards, short log retention, data lifecycle rules, safe seeded demo/reset approach, per-user and attachment limits, cleanup automation, accessibility/performance review, and candidate-focused public-demo documentation.

## Deferred production evolution

Only measured needs should trigger relational reporting/search infrastructure, multi-region recovery, WAF, or more compute services. Budget alerts are not hard spending caps, and the stated low monthly target remains usage-dependent.

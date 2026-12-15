# HireFlux development log

## 2026-12-15 — Final acceptance and stable maintenance

The owner accepted the genuine hosted Personal Account signup and email
confirmation handoff. The earlier confirmation issue was confined to the browser
verification session. The accepted handoff requires no corrective application
work. The owner also accepted deployed and armed autonomous Demo renewal,
provider-side admission safeguards, persistent workspaces and account controls,
privacy disclosures and private support, the scoped recovery exercise, and the
published portfolio.

Development, staging integration, production launch, the portfolio handoff
and both maintenance implementation milestones are complete. ERA IV is active.
The December 17 review and first scheduled automatic Demo renewal remain routine
operational observations. See the [formal disposition](roadmap.md#era-iv--stable-maintenance)
and [maintenance instructions](operations.md#routine-maintenance).

## 2026-12-14 — LAUNCH-05 technical opening and portfolio handoff

The independent audit accepted the protected release and the bounded evidence from
the initial two-hour pilot. The revised opening used one 72-hour production lease
and one current-release browser smoke. The expired initial policy was explicitly
closed, and the subsequent opening passed genuine issuance, Home, Applications,
detail, Analytics and same-tab refresh. Strong reads reconciled the single new
reservation. Registration stayed closed and staging Demo stayed off.

Execution 03 prepared the recruiter-facing README, deployed architecture, data
lifecycle and operational documentation, engineering case study, visitor
walkthrough and résumé options. The initial read-only review confirmed the new
lease and production health. Sustained operating acceptance follows the elapsed
pilot review. [Production evidence](operations.md) · [Maintenance roadmap](roadmap.md)

## Historical checkpoints

**November 18 Assignment 3 Execution 3:** **BLOCKED — NPM AUDIT STILL FAILS**.
GitHub officially withdrew Picomatch GHSA-fc5q-39xc-vjpf at 15:38:56 UTC, but the
exact unchanged high-severity npm audit and one cache-revalidation recheck still
exit 1 with 12 high affected dependency nodes from that one root. No patch or
dependency change occurred. The local worktree started clean at `c869495…`, with
all 557 source files identical to Execution 2's qualified candidate; the earlier
repair is now in a local commit/cached origin ref, not an uncommitted change.
Live remote state/publication provenance and green CI are not established here.
Production mutation and new publication remain unauthorized. See the
[current advisory reconciliation](production-account-readiness.md#assignment-3-execution-3--advisory-reconciliation-november-18-2026).

**November 18 Assignment 3 Execution 2:** the DynamoDB `UpdateItem` monitoring
omission is corrected and qualified locally. Both existing math alarms cover
seven operations; the architecture still has five alarms. All 170 infrastructure
tests and four isolated CLI cases pass. No AWS calls or deployment occurred;
live staging remains untouched. Picomatch still blocks production mutation and
Assignment 3 remains in progress. See the [current monitoring addendum](production-account-readiness.md#assignment-3-execution-2--local-monitoring-correction-november-18-2026).
The checkpoints below preserve earlier source/qualification states.

**November 18 Assignment 3 preparation:** offline production preparation is
complete; **deployment remains BLOCKED pending release-security clearance and
owner approval**. Assignment 1 and accepted Assignment 2 staging remain complete.
Assignment 3 is current/preparation, not deployed or operationally accepted;
Assignment 4 production acceptance/launch remains pending. The same-account,
separate-resource production design is suitable for a small initial cohort.
See [current production preparation](production-account-readiness.md#assignment-3-production-preparation--november-18-2026).
The release-maintenance checkpoint immediately below predates this preparation.

**November 18 release-maintenance update:** Assignment 2 remains accepted;
Assignment 3 has not started. The frontend audit is currently **BLOCKED — UPSTREAM
PATCH OR OWNER RISK DECISION REQUIRED**. A locally qualified same-major lint-tool
update removes the Minimatch advisory, but the unchanged Picomatch dependency has
no published patch. The high-severity audit remains enabled and fails. No new
publication, CI run, Amplify build or AWS operation was initiated by this work.
The dated November 17 staging acceptance below remains preserved.

As of **November 17, 2026, 1:04:55 PM EST / 18:04:55 UTC**, **ASSIGNMENT 2
COMPLETE — AWS STAGING LIVE ACCEPTED**. Assignment 1 remains complete;
Assignments 3 and 4 have not started. Production promotion requires separate
owner authorization. This is dated acceptance evidence, not standing permission
to reopen admission, test accounts, publish or deploy.

The qualified application remains `53a5714345aafdd89d7f6f830e17e5b2c4296e26`,
five-green-job CI run 43949349774, and deployed ZIP `796d4469…`. During preparation,
Amplify job 15 / `71ec8f2cd72195bebbd0280fc07c2fbae232a6ea` was discovered. Local
Git comparison proves that successor changed only this DevLog and the existing
release procedure; all application, infrastructure, dependency, CI and hosting
inputs match the qualified release. The owner explicitly accepted the successor.
Its publication actor is not established; its CI was not separately queried.
This campaign initiated no commit, push, build, upload or deployment.

Both missing cross-kind checks now reached the deployed backend: Demo → Personal
A and Personal A → Demo returned concealed **404 NOT_FOUND**, without private
record fields. Own-record positive controls passed. In the **same actual browser
context**, A signed out, Back/protected-route checks exposed no A data, B signed
in with a distinct PERSISTENT identity and saw its saved Draft record, B → A
returned 404, and Back still exposed no A data. B then signed out. Anonymous
backend checks after each logout returned **401 AUTHENTICATION_REQUIRED**.

One additional fictional Demo was issued with a verified 86,400-second signed
lifetime. Admission moved PAUSED v5 → one-slot OPEN v6 → **PAUSED v7**, restoring
2/day and 2/minute without resetting counters; the day reservation increased
1 → 2. PAUSE was verified at **12:44:59 PM EST**, about 17 seconds after the
observed 201 response. All subsequent security/workflow tests ran while paused.
The Demo application edit, DRAFT → APPLIED transition, November 18 follow-up and
company search passed. A fresh server-backed SPA list refresh rendered the saved
Applied status and follow-up. No post-edit full-document/F5 reload is claimed;
the location PATCH returned 200 but was not separately re-read in a detail GET.

Nine final selected reads confirm UPDATE_COMPLETE, the unchanged patched backend
Active/Successful, reserved concurrency 5, no quarantine, original pool/client,
two estimated users, provider/backend signup **CLOSED**, admission **PAUSED v7**,
all 27 physical resource identities unchanged and accepted Amplify job 15 SUCCEED.
Both Personal users signed out; campaign browser contexts closed normally.

Fresh, separately authorized counts: **31/40 control/login attempts**, **174/180
API including 77 OPTIONS**, **440/450 static** and **12/60 application-Cognito**.
Static counting conservatively charges 440 observed versus 405 forwarded requests.
One new Demo; zero new/deleted users. Frozen historical totals remain 169/467/
1476/39 and three Demos; combined context totals are 200/641/1916/51 and four
Demos, not a reused historical authorization. Cash-funded planning still assumes
$0 usable credit; manual $2/$5, unexplained ~$1/day and >$10/month review controls
remain. No new Billing query or measured spending claim.

The prior response-observer STOP and all failed/local qualification evidence remain
preserved. Paired old/new rejection, eight safety, ten loopback response and ten
campaign-adapter cases passed before live use; no response-proof STOP recurred.
Natural 24-hour passage/TTL deletion, destructive account erasure and a post-edit
F5 remain unverified and are not fabricated PASS results. The essential Demo
refresh requirement is supported by the fresh server list GET and rendered state.

Full A–M handoff and frozen evidence:
`.tools/assignment2-final-security-20261117/HireFlux-Assignment-2-Final-Security-Acceptance-Handoff-2026-11-17.md`.
These final documentation updates are local and unpublished.

## 2026-12-03 — LAUNCH-04 Execution 02: CLOSED baseline readiness

The accepted LAUNCH-03 frontend coupled signup availability to the deployed
trust binding. The candidate keeps that binding stable while requiring a
fresh, operation-bound signup decision before changing a workspace or leaving
HireFlux. Returning sessions and valid callbacks keep their existing trust
requirements. Hosted Demo now requires a finite, versioned admission lease
with an aggregate transaction limit across UTC buckets. A reservation in
flight can still need reconciliation, and an existing session retains its
signed 24-hour lifetime.

The versioned API now sends `Cache-Control: no-store` for sensitive successes
and errors, including the Lambda transport bound. Offline CDK qualification
compares provider admission and Lambda advertisement with the same backend
and frontend artifacts. The ordinary production build defaults CLOSED.
The [closure runbook](production-admission-readiness.md) records how an owner
can close Cognito, the Lambda advertisement and Demo policy independently.

Local qualification passed 854 backend tests on each of Python 3.13 and 3.14.
The reproducible Lambda ZIP passed the pinned network-disabled Linux probe,
including sensitive response caching. Both hosted builds passed their exact
binding and publication guards. Paired synths retained the known header-only
drift separately from the Lambda asset change. Both activation directions
qualified with the same ZIP and only the two registration properties changed.

This is local candidate work. Protected publication and its remote CI,
CloudFormation header reconciliation, fresh production reads and owner
closure rehearsal remain pending. Recovery, operational notifications,
billing, privacy and support, and live Personal Account and Demo acceptance
have their own later gates.

## 2026-11-18 — Assignment 3 Execution 3: withdrawn Picomatch advisory still reported by npm

Current local main and cached `origin/main` are `c8694954f3d36308bc871739ea23769e095084c4`,
whose nine-file commit contains the previously qualified frontend/monitoring and
documentation changes. The worktree began clean. All 557 nonignored source bytes
match Execution 2's final snapshot; all 263 indexed historical evidence files and
their indexes remain unchanged. No fetch, remote-tip query, commit attribution or
publication authorization is inferred from local refs. This execution made no
commit/push/PR/CI/build request.

Independently read GitHub's advisory page and machine-readable official record.
`withdrawn` and `modified` both equal **2026-11-18T15:38:56Z**. The record still
retains HIGH severity, affected versions through 4.0.7 and no fixed-version event;
the public npm registry still reports latest 4.0.7. Withdrawal is a new advisory
event, not a Picomatch code patch or proof that malicious glob patterns are safe.
Earlier audit failures and risk assessments remain historically valid records.

Existing Node 22.20.0/npm 10.9.3 reproduced the locked install (`npm ci`, exit 0).
Installed dependency inspection and explain output confirm TypeScript-ESLint
8.73.0, nested Minimatch 11.0.9, separate unaffected Minimatch 3.1.5 and unchanged
Picomatch 4.0.5 through Vite/Vitest/tinyglobby. No invalid/missing peers were found;
the five previously recorded optional extraneous WASM packages remain warnings.

The exact command `npm --prefix frontend audit --audit-level=high` ran at
17:05:57–17:06:26 UTC and exited **1**. Structured audit agrees: **12 high,
0 critical, 0 moderate**, one advisory root, still Picomatch. The intended public
npm registry and unchanged manifest/lock hashes were checked without exposing npm
configuration secrets. No new independent advisory root appeared.

Official npm documentation describes registry advisory responses and cached
metavulnerability calculations. One justified non-destructive recheck with
`--prefer-online --json`, retaining `--audit-level=high`, ended at
**17:07:25 UTC / 12:07:25 EST**: exit **1**, same findings. No cache was deleted,
registry/threshold changed or persisted config modified. Provider synchronization
or caching can explain this discrepancy, but the responsible layer and resolution
time are not established. No further audit retry was performed.

The audit-pass prerequisite was not met, so the conditional full frontend/infra
requalification was not run. Prior 673 frontend, 170 infrastructure and four
isolated CLI passes remain dated qualifications, not newly executed tests or
green remote CI. The exact backend artifact is locally verified without rebuilding;
UpdateItem coverage, staging/production template/IAM hashes, header authority,
closed signup, fail-closed Demo and unbound production remain unchanged in source.

Updated only this DevLog and production readiness. The full A–L handoff and exact
source/audit/advisory/publication-plan receipts are in
`.tools/assignment3-release-security-20261118/`. No security bypass, application,
dependency, workflow, infrastructure or release-policy change occurred. AWS/login
calls, resource mutations, uploads, change sets, users/Demos, hosted traffic,
Git publication, CI triggers and Amplify builds are all zero.

The smallest next step is to wait for npm advisory data to reconcile, then obtain
a fresh bounded audit/requalification authorization. No speculative dependency
change or publication is justified while the actual gate is red. A future review
branch/PR plan must account for already-committed prior fixes, fresh target/remote
and Amplify preview verification, all five CI jobs and separate main-merge/build
approval. Assignment 3 remains in progress; Assignment 4 remains pending.

## 2026-11-18 — Assignment 3 Execution 2: DynamoDB monitoring correction, offline only

Preserved local HEAD `517d5c6…`, all five pre-existing dirty files, the unpublished
frontend manifest/lock repair and 215 frozen historical evidence files. The
Execution 1 failure remains unchanged in its original folder. Added permanent
independent-contract tests to `infra/test/operations.test.ts` before changing
implementation. Both environment regressions failed for the exact missing
`UpdateItem` operation, then passed after appending it to the shared inventory.

The backend finalization adapter already calls `client.update_item`; no runtime
or IAM change was needed. Both existing DynamoDB ThrottledRequests/SystemErrors
alarms now aggregate seven uniquely identified inputs, preserving AWS/DynamoDB,
TableName/Operation, Sum, 300 seconds, alarm names, thresholds and SNS policy.
Negative tests reject omission from either alarm, duplicate IDs/operations and
orphan expression inputs; the table-only metric rejection remains intact.

Typecheck, 26 focused operations tests, all 170 infrastructure unit tests, four
isolated CLI cases including repeatability, staging/production synths, backend
schema parity and the existing production CREATE reviewer passed. Template
comparison allows only the two alarm Metrics properties and the staging
dashboard's embedded DynamoDB metric inputs to differ. Logical IDs/resource
types, IAM, Lambda artifact/environment, Cognito, API, Amplify, log retention,
budgets and stateful protections are unchanged. This is a local semantic
comparison, not a live change-set or physical-replacement result.

Five alarm resources now account for 17 underlying metric units. Staging keeps
six widgets and fourteen visible series, with 26 native inputs; production still
has no dashboard. Reviewed current official CloudWatch pricing: the two added
alarm units model $0.20/month per environment before allowances. No bill or
shared allowance headroom was queried; the $30 production budget is unchanged.

Production template changed from `28278398…c157` to `f769e98b…23ce`; staging is
`92265ead…8e1e`. IAM remains `9764f3d7…f944`, backend ZIP `796d4469…bb9`, manifest
`0e61449b…29b`. No backend rebuild or frontend audit/test campaign was repeated.
Updated the existing readiness document, operational ADR and infra guide through
dated addenda/current contract corrections, preserving historical receipts and
DevLog lines. Full A–L handoff and evidence:
`.tools/assignment3-monitoring-correction-20261118/`.

AWS/login requests, mutations, change sets, uploads, builds, commits/pushes, CI
triggers, Cognito users, Demo operations and hosted traffic were all zero. Local
source is not deployed state. Picomatch remains unresolved with its audit gate
enabled; no risk exception was granted. Assignment 3 is still in progress and
production deployment remains unauthorized. Next work must clear the security
gate before specifically approved production preflight/CREATE preparation;
Assignment 4 acceptance/launch remains pending.

## 2026-11-18 — Assignment 3 protected-production preparation; no deployment

Started Assignment 3 against local/observed GitHub main `517d5c6…`. Preserved the
unpublished frontend manifest/lock partial repair byte-for-byte, the existing
release procedure and both prior frozen evidence indexes. Historical application
`53a5714…`, five-green CI 43949349774 and accepted Amplify job 15 / documentation
successor `71ec8f2…` remain dated staging evidence, not current production readiness.
Picomatch GHSA-fc5q-39xc-vjpf remains unresolved; no new audit campaign, audit bypass,
dependency change or risk approval occurred.

The separately authorized authentication maintenance required one official login
after the initial STS invocation reported expiry. One post-login STS confirmed
account `155079499465`, approved non-root `iamadmin`, `hireflux-operator` and
`us-east-1` at 09:08:40 EST / 14:08:40 UTC. Counts: two STS CLI invocations and one
login; provider-internal exchanges were not independently counted. No credential
cache or secret was inspected. Subsequent production preparation made zero AWS
service requests and zero mutations.

Qualified the existing backend ZIP `796d4469…bb9` and manifest `0e61449b…29b`
without rebuilding. Network-isolated infrastructure typecheck, 166 unit tests,
four real-artifact CLI cases, account-bound staging/production synths, both schema
parity checks and 94 targeted backend Demo-admission/session tests passed.
Fourteen negative cases reject invalid frozen release inputs. The shape reviewer
is not an authorization system: changing an expected template hash can accept
otherwise altered IAM/callback/domain contents, so future deployment must preserve
the independently reviewed full template, source, identity and IAM hashes.

Actual production synthesis declares 29 resources, or 26 with blank alert email:
independent table, pool/client/domain, Lambda/API, Amplify App/branch, secrets,
logs, five alarms and budget, plus three conditional SNS resources. Production
keeps Demo+Cognito capabilities, signup CLOSED and Demo admission fail-closed.
PITR/deletion protection and RETAIN protect stateful resources. The assembly does
not enable stack termination protection. No dashboard is declared for production.

Found an important operational gap: the two DynamoDB metric-math alarms omit
`UpdateItem`, used by provider-finalization persistence. A focused source regression
fails and is retained honestly; the existing 166 tests pass. The proposed smallest
fix adds that operation to the existing list, costing about $0.20/month before
allowances. No infrastructure/paid-monitoring correction was applied. Require
correction or explicit disposition before Assignment 3 operational acceptance.

Preserved the owner-selected existing account with separate production resources
and generated Amplify HTTPS domain. Initial CLOSED/PAUSED CREATE can precede
frontend binding; `deployment-targets.json` production remains `null`. Actual IDs
must come from a future approved CREATE. Documented the root-header migration,
private repository authorization, post-CREATE binding, expected staging auto-build
side effect of a future main push, source qualification and explicit production
publication approval. No fake IDs or silent auto-build changes were introduced.

Documented PITR restore/cutover, retained-resource recovery, Cognito identity
preservation, restore-safe erasure reconciliation, alert delivery, incident
containment and production deployment/rollback sequencing. These are designs,
not rehearsed recovery or live operational PASS results. Stack protection,
notification destination, default Cognito email limits and privacy/recovery
decisions remain explicit future gates.

Current public AWS pricing models incremental production at about $2.11–$2.41/month
published idle, $2.18–$2.66 for 10 mostly Personal users, $2.78–$4.88 for 100 and
$8.79–$27.09 for 1,000 at the documented request/storage assumptions. Shared Free
Tier headroom is unverified; credits assumed usable $0. These are estimates,
excluding staging, labs, tax and heavier usage; latency/admission abuse can raise
them materially. Existing $2 review/$5 initial-test stop/~$1/day investigation and
>$10/month review controls are manual, not caps. No Billing query occurred.

Updated only this log, production readiness and its architecture-index link.
No application/infra/release-source change, Git commit/push, CI trigger, upload,
change set, build, account, Demo, email or hosted request occurred. Full A–N
handoff, source inventory, synthesis, cost model and local evidence:
`.tools/assignment3-preparation-20261118/HireFlux-Assignment-3-Production-Preparation-Handoff-2026-11-18.md`.
Next: security clearance, scoped monitoring disposition, then separately approved
live production preflight and unexecuted CREATE preparation; actual execution and
publication require subsequent review. Do not repeat this architecture campaign.

## 2026-11-18 — Targeted frontend audit repair; unpatched Picomatch still blocks CI recovery

Read-only GitHub evidence confirms run 44137786248 at `71ec8f2…`: frontend audit
failed after lint/typecheck/tests/build/artifact checks passed; both backend jobs,
Lambda artifact and infra passed. Actual local/remote main is now `517d5c6…`, a
documentation-only successor containing the November 17 acceptance records.
Those records were already committed when this task began; the working tree was
clean. No application/dependency change separates these two documentation commits.
No publication actor or standing deployment authorization is inferred.

Existing Node 22.20.0/npm 10.9.3 reproduced the locked install and exact high audit:
13 affected dependency nodes, seven high/six moderate, from two advisory roots.
GHSA-fc5q-39xc-vjpf / CVE-2026-112366 affects Picomatch through 4.0.7 with no
published patch. GHSA-g3hv-75wg-m249 / CVE-2026-118764 affects Minimatch >=7,<11.0.1.
The unchanged dependency graph becoming newly flagged is consistent with updated
advisory data; the exact npm ingestion time is not established.

Updated only direct dev pin `typescript-eslint` 8.48.0 → 8.73.0 and its npm-generated
lock closure. Upstream explicitly supports Minimatch ^11.0.1; resolved 9.0.9 →
11.0.9 removes that advisory without forcing an incompatible override. The eleven
coordinated TypeScript-ESLint packages and their required child entries changed;
all production dependencies and other tools are unchanged. Lock format 3, project
engine declarations, global tooling, audit threshold and workflow remain unchanged.

The candidate installs cleanly with npm 10; no invalid/missing peer edge is
reported. `npm ls --all` retains five extraneous optional WASM-helper warnings;
their exact lock entries predate this change and are unchanged. No cleanup or
unrelated dependency repair was attempted. Existing transitive requirements
already excluded Node 22.12 despite the broader root declaration; the tested
22.20 environment and original CI 22.23.4 meet those requirements.

Local lint/typecheck, all **673 tests in 68 files**, nine hosting-header tests,
six hosting-build tests, four public-projection tests, exact staging build and
CLOSED/target/provider publication guard pass. SBOM generation passes. A local
write-disabled build attributed 293 contributing modules and found no Picomatch,
Minimatch, tinyglobby or fdir in browser chunks. This is local build evidence,
not a fresh inspection of deployed assets or proof that dev-tool exposure is safe.
No public user-input-to-glob compilation path was identified; repository/CI patterns
remain a tooling threat boundary, particularly for untrusted pull requests.

The final unchanged CI audit command still exits **1: twelve high affected nodes
from the one remaining Picomatch advisory**, zero moderate/critical. The higher
high-node count reflects recalculated parent severity, not twelve new advisory
roots. Vite 8.1.6, Vitest 4.1.12, tinyglobby 0.2.17 and fdir 6.5.0 still reach
Picomatch 4.0.5. Current upstream Vite/Vitest metadata also retains affected
Picomatch ranges. No force downgrade, invented patch, override, audit suppression
or risk exception was applied. Remote CI recovery is **not** claimed.

All 69 frozen November 17 evidence hashes and the existing release-procedure file
verify unchanged. Only frontend package/lock and this additive DevLog entry are
modified locally. No Git commit/push, workflow rerun, AWS authentication/API read,
hosted traffic, deployment, new user, signup opening or Demo issuance occurred.
No new cloud usage was intentionally initiated; existing hosting costs remain
unmeasured and are not claimed to be zero.

Full copyable handoff, exact graph delta, audit outputs, validation and a proposed
(unapproved/unimplemented) time-limited risk disposition are under
`.tools/frontend-ci-security-20261118/`. Retain the local partial repair and wait
for a supported upstream Picomatch fix. Any owner-selected exception or publication
needs separate concrete approval; a push of this partial repair would still fail
the high audit and main publication can trigger an Amplify build. Assignment 3
remains unstarted; staging acceptance is not reopened.

## 2026-11-16 — Previous recorded checkpoint (superseded November 17)

As of November 16, 2026, **STAGING OPERATIONAL — SPECIFIC ACCEPTANCE REQUIREMENTS
REMAIN**. Published source `53a5714345aafdd89d7f6f830e17e5b2c4296e26` has all five
CI jobs green (run 43949349774 attempt 1), Amplify job 14 SUCCEED, and patched
Lambda ZIP `796d4469…` deployed. The runtime dnspython 2.9.2 repair, trusted
staging CLOSED/OPEN/CLOSED validator correction and immutable evidence are accepted.

Three fictional Demo workspaces and two genuinely self-registered/confirmed
Personal Accounts were tested. Both accounts returned to their saved records;
explicit PERSISTENT/distinct-identity proofs passed. Personal A↔B reads were
concealed 404s; a foreign PATCH was denied and its target fingerprint stayed
unchanged. Both CSVs and B's freshly reauthenticated full JSON export passed
own-record, foreign-exclusion and no-store checks without saving private payloads.

Final selected AWS reads at **9:35:25 PM EST / 02:35:25 UTC November 17** confirm
provider/backend signup CLOSED, Demo PAUSED version 5 at the original 2/day and
2/minute limits, and patched backend Active/Successful. Last explicit concurrency
5/no-quarantine/all-27-identity checks remain accepted; no later operation changed
those settings. The third Demo opening used one slot, paused promptly, and did not
reset counters. There was no additional code publication, build or deployment.

The cross-kind Demo/Personal check stopped in public-configuration response
verification before its authorization result. A separate pending-response promise
then terminated the test controller. This does not demonstrate an application
disclosure, but neither cross-kind direction can be marked PASS. Same-browser
identity-switch/logout/cache-clearing acceptance also remains unverified.

Local-only test-tool hardening now handles pending rejection without swallowing
failure/retrying, preserves STOP against later live commands, classifies safe
response errors, validates the browser-consumed public bytes and pins reviewed
helper hashes/cumulative identity allowance. Paired old/new crash-path, eight
synthetic safety cases and ten loopback public-response cases pass. No live replay
followed; all historical STOPs, receipts and handoff versions remain preserved.

Cumulative conservative counts: **169 control/login, 467 API including OPTIONS,
1476 static, 39 application-Cognito**. The renewed window ended at 9:42 PM EST;
all 16 approved control attempts and all three Demo allowances are used. No further
live attempt is authorized merely by remaining larger-budget capacity. Cash-funded
planning assumes $0 usable credit; no new Billing query or paid monitoring.

Full handoff: `.tools/assignment2-final-acceptance-20261116/` version 3. These latest
DevLog/release-procedure changes are local and unpublished. Roadmap unchanged:
Assignment 1 COMPLETE; Assignment 2 CURRENT/incomplete; Assignments 3/4 PENDING.

## 2026-11-16 — Returning accounts and exports passed; cross-kind verifier STOP preserved

The owner approved one additional supervised 45-minute continuation and a single
additional fictional Demo after the original window expired. Prior counts were
carried forward, static allowance became 1500, and API/Cognito/control ceilings
remained 500/180/180. Both existing accounts authenticated privately; no new real
account, verification email, password reset or deletion was created.

Account B's initial Active listing excluded its saved DRAFT; Home exposed the
expected Maple Testworks / Frontend Engineer record. This was a test lookup issue,
not lost persistence. Hidden Optional details also prevented a location-field
selector; the negative mutation used the visible follow-up field. A foreign write
returned 404 with B unchanged; A's later normal own edit returned 200.

CSV dual observations agreed on 338 bytes for A and 325 for B, one owned row each.
The earlier empty CSV observation was not reproduced and remains historically
inconclusive. B's first sensitive verification was followed by the owner's Return
to workspace click before export; no JSON request was submitted. After clarifying
that action, one fresh verified intent produced the successful JSON export.

A UTC minute rollover blocked the Demo OPEN locally before any write. Two fresh
control/minute reads within the approved aggregate budget preserved that STOP and
the old plan. One OPEN v3→v4 then granted exactly one available slot; the new UTC
day counter rose 0→1. One PAUSE v4→v5 restored the original limits without counter
reset, verified at 9:28:27 PM EST. Signup stayed CLOSED throughout.

At 9:32:22 PM the response-proof handler stopped while inspecting public auth
configuration, before the cross-kind result. Its original low-level exception was
not retained. Subsequent requests were blocked. The unhandled wait then crashed
the controller; local inventory afterward showed no testing windows. No automatic
retry or fourth workspace was attempted. The corrected wait path reports the same
failure with one attempt and zero unhandled rejections; the preserved original
produces one. New browser-side public metadata proof rejects empty/malformed/open/
foreign bindings across reload tests. These ignored local helpers change no
application code and were not deployed. Full acceptance remains incomplete.

## 2026-11-16 — Corrected release deployed; public creation closed after bounded acceptance

Publication followed exact eight-file manifest `781007f2…`, with one commit and
normal fast-forward push, one automatic Amplify build and no CI rerun. The
patched ZIP was published once at its new immutable bootstrap key. Each reviewed
CloudFormation leg reached UPDATE_COMPLETE; the Conditional invocation-permission
row did not change its SID, function, API-specific source or grant. The additional
IAM reference row left the canonical effective policy hash `32e01764…` unchanged.
Original STOPs and explicit exception approvals remain append-only evidence.

Demo opening was limited to two reservations, paused promptly, and did not reset
its daily counter. Owner-entered passwords and email codes stayed on Cognito;
mailbox values and tokens are excluded from the public evidence. Account A created
a fictional application, moved it to APPLIED, scheduled an interview and added a
note. Account B created its own fictional application. The browser automation
runtime was lost during a later B edit; no successful edit is inferred from that
interrupted operation. Returning-login recovery must reuse these existing accounts,
with signup CLOSED and no replacement users. No account deletion is authorized.

Final metadata evidence is in `final-AWS-state-20261116.json` and
`final-resource-hosting-proof.json`; detailed receipts remain under
`.tools/assignment2-final-acceptance-20261116/`. Cash-funded planning assumes $0
usable promotional credit; the approved incremental model is $0.05–$0.50, not a
cap or measured bill. Manual $2/$5, unexplained ~$1/day and >$10/month controls
remain. No new Billing query or production deployment is included.

## 2026-11-16 — Assignment 2 acceptance resumed; focused local repairs qualified

Preserved all 94 November 13 evidence files and the previous append-only ledgers.
Initial STS reported expired credentials. One normal existing-profile login
completed with personal owner authorization; the following STS matched the exact
approved non-root identity. No cache inspection, static keys, profile substitution,
root use or permission changes. Seven targeted safety/hosting reads confirmed the
original stable stack/binary, concurrency 5, exact remaining inline-policy inventory,
CLOSED provider, PAUSED control version 1 and Amplify job 13 at the documentation
successor. Two bounded public GETs confirmed health and CLOSED/no-store auth config.
Current continuation counts: nine service attempts plus one login; two API GETs;
no new static/Cognito test traffic, users, Demos or AWS resource mutations.

Local Git proves `4b28384d` contains only the two documentation files frozen in the
November 13 receipt. Fresh remote main agrees; job 13 SUCCEED used that revision.
No publication actor/authorization is inferred from reflog or job metadata. Current
quality run 43941391918 at that revision has frontend success, backend 3.13 audit
failure, backend 3.14 cancellation and skipped dependent packaging/infra. Its audit
artifact identifies dnspython 2.9.0 / CVE-2026-128089, patched by 2.9.2. The package
is a production transitive dependency through pydantic[email]/email-validator and
is present in the immutable deployed ZIP. No zone-text parser entry point was
identified in application source; this does not waive the security gate. No rerun
was attempted for an actual finding.

The targeted lock update changes only that package's entry; all 65 other entries,
direct dependencies and lock metadata remain unchanged. The existing environment
was synchronized to the accepted patched graph. Full backend: 811 passing tests;
Ruff, format, mypy, lock/pip checks and pinned pip-audit pass. The separate ZIP
`796d44695c99d9be673ecb4485cc0b450df026314ae7f0e6bc825abf96a29bb9`
reproduced identically twice. Docker's Linux engine started through its normal
local launch, with no owner command or installation. The first runtime probe
stopped at its obsolete exact 2.9.0 assertion; a diagnostic local repeat identified
that assertion. Updating it to 2.9.2 and adding bounded WKS 65535/65536 checks made
the existing non-root/read-only/network-disabled Linux probe pass. Failed evidence
is retained; no production application failure is claimed from that verifier pin.

Frontend validation had pinned staging registration false as an identity field,
so the approved two-flag provider/backend opening would deterministically fail
AUTH_CONFIGURATION_INVALID. A failing CLOSED/OPEN/CLOSED regression demonstrated
it locally. The small correction allows only the already trusted staging tuple's
validated runtime boolean; production and all immutable bindings remain strict.
The 70 auth-config and 63 adjacent regressions, full 673-test frontend suite,
lint/typecheck and exact staging build/publication scanner pass. No dependency,
header, provider, PKCE or ownership change was made by this frontend correction.

Credential-isolated, child-network-blocked real CDK synthesis qualified CLOSED
security template `0c1e7566…` (only Lambda code/asset metadata), OPEN `10dbcf2f…`
(two registration flags) and an identical reproducible CLOSED closure. No IAM,
App/Branch, resource identity or graph change. No live change set was created.
The deployed 089 ZIP, ca6 manifest, 853 template and historical receipts remain
untouched. Source/docs stay local pending the concrete consolidated approval;
no backend or frontend publication, user/email, positive acceptance or new phase.
Evidence and qualification receipts: `.tools/assignment2-final-acceptance-20261116/`.

## 2026-11-13 — Assignment 2 service restored; hosted smoke and guest browser verified

Continued the existing assignment under a new 100-operation allowance, preserving
the earlier 38-call execution ledger and all prior evidence. Initial STS found an
expired session. Two personal browser attempts failed with immediate 404 (the
first timed out, the second was interrupted). After the owner confirmed ordinary
IAM sign-in worked, the third normal CLI login completed and STS matched the exact
approved non-root operator/account. No static keys, profile substitution, MFA
bypass, credential-cache inspection or AWS permission change. A process-check/
ordinary-page-launch command was blocked by policy and not retried through another
launcher; authentication later succeeded through the permitted normal CLI path.

ListJobs and one summary-only GetJob confirmed job 12 SUCCEED at `502303e7`,
starting November 11 21:24:11 EST and ending 21:26:27 EST. jobType was not returned
by either projection; it is UNKNOWN, not fabricated. Read-only remote main agrees.
All 294 frontend/workflow/root-header inputs are unchanged from parent `44540308`.
Frontend CI and deployed-runtime Python 3.14 CI passed at the exact new revision.
The Python 3.13 audit failed on a 15-second PyPI TLS/read timeout; its tests, lint
and typing passed, with artifact upload secondary to missing audit outputs.
No application/dependency repair was justified. One connector rerun attempt was
rejected with 403 Resource not accessible by integration. The owner reported
attempt 2 queued/running, but bounded API/public reads continued to show attempt 1
failed and attempt 2 not found. No repeated mutation or permission expansion.
A read-only browser lookup found no accessible CI tab/window; the AWS sign-in
window was not inspected. Relevant frontend/runtime and exact accepted local
infra evidence supported staging restoration; global CI qualification was not
waived or falsely marked green.

Fresh focused AWS checks matched the exact deployed template `8536423b…`, ZIP
`08933f7b…`, complete expected environment/runtime/logging, default policy, API
routes/integration/stage/permission, table/schema/TTL, Cognito pool/client/domain,
role ID/trust and App/Branch. All 27 active resource mappings reconciled; every
original physical ID, including the permission, was preserved. Managed attachments
are empty. The exact old canary was confirmed absent. No new backend build, upload,
release change set, execution, Git publication or production operation.

The exact CONTROL/POLICY item was absent. Following the accepted operator contract,
one conditional absence-only PutItem initialized explicit PAUSED version 1 with
finite 10/2 limits, without TTL/GSI/user fields; consistent readback matched.
After final exact guard and zero checks plus a 20-second timeout-plus-margin drain,
only HireFluxStagingA2MutationQuarantine was deleted. Role-policy inventory confirmed
only the unchanged default policy. Concurrency was set to 5 once and read back;
no unnecessary zero write occurred. Configuration absence does not prove instant
universal IAM propagation, and no canary was recreated to claim that effect.

Four initial frontend GETs included one diagnostic repeat: the initial API-origin
assertion assumed a monolithic entry bundle. The actual entry imports a separate
client chunk with the correct origin; the helper was fixed and three offline
cases passed. No source or hosting change. The complete initial smoke used 11/12
requests: root, entry, diagnostic entry/client, health 200, auth config 200 with
CLOSED/exact pool/client binding/no-store, two native CORS OPTIONS, protected route
401, SPA 200 and missing asset 404. An isolated read-only guest browser rendered
the landing page at 1440px and 390px without horizontal overflow, with Demo/Sign In
controls and a CLOSED notice. No identity, cookies, headers or credentials were
captured. Generic anonymous 401 and PAUSED 429 errors lacked explicit no-store;
no private record/token was returned. Auth-config no-store passed; authenticated
response/export cache behavior remains unverified, with error-cache hardening a
nonblocking follow-up. Marketing mockups are not seeded database records. One additional
bounded negative POST under PAUSED returned 429, no token and zero new workspace.

Final fresh AWS reads confirmed UPDATE_COMPLETE, original selected code, reserved
concurrency 5, exact remaining inline-policy inventory, provider CLOSED and PAUSED
version 1. Final totals: 42 service-CLI attempts plus three login attempts =
45/100 known command attempts; one expired authentication result and one expected
ResourceNotFoundException (deleted canary), all other command results successful.
Writes: one conditional operator-control initialization, one exact quarantine
delete, one concurrency-five write. There were no CloudFormation mutations.

Application HTTP: 7/160 including 2 OPTIONS (5 initial smoke, one browser public
config GET, one PAUSED negative POST). Static requests conservatively charged
27/100 (6 initial, 21 browser forwardings; browser Network observed 19 static
requests, so both measurements are retained). Initial smoke 11/12 overlaps these
categories. Cognito application network actions 0/60, new Demos 0/2, users 0/2,
deletions 0. No auth tokens, passwords, addresses, HAR, storageState or traces.
Internal provider exchanges/external traffic are not exhaustively counted.

No Billing/Cost Explorer, new paid monitoring or assumed promotional credits.
Only the existing resources and one tiny operator-policy record remain; request/
transfer/logging charges and the accepted recurring baseline continue. The manual
$2/$5/~$1-day/>$10-month controls remain review thresholds, not caps. Full evidence,
screenshots and the copyable handoff are retained in
`.tools/assignment2-completion-20261113/`. Documentation stays local; no commit/push.
Actual Demo/Personal workflows and complete remote CI remain the precise unfinished
acceptance requirements. No new phase or architecture work was introduced.

## 2026-11-13 — Assignment 2 continuation awaiting operator authentication

The owner authorized one continuous restoration and live-acceptance workflow,
with a new 100-operation allowance and separate finite browser/application limits.
Previous deployment, correction, source and operation receipts were preserved.
Local HEAD remains `502303e7`, with only the existing devlog dirty. The eight-file
correction and 294 frontend/workflow/root-header inputs were reconciled locally;
no GitHub network check, publication, build or artifact rebuild occurred.

The first STS attempt returned LOGIN_EXPIRED. One normal existing-profile browser
login was initiated; it timed out after 300 seconds before CLI completion. No
post-login STS, Amplify ListJobs or AWS resource read/mutation followed. The old
login URL must not be reused. Owner availability for a fresh login is pending.
The owner subsequently reported an immediate browser 404 and confirmed readiness
for one fresh normal login. That second attempt also returned an immediate 404
before sign-in, and its pending execution session was interrupted. Local CLI
version is 2.36.47; the non-secret profile binding and explicit us-east-1 selection
match. No credential cache was inspected or AWS configuration altered. The exact
browser failure cause remains unknown; the ordinary IAM sign-in check is pending.

A tool command to check matching pending login processes and open the ordinary
IAM page was rejected as "blocked by policy", without further reason. It was not
retried through another launcher. The owner was given the official ordinary IAM
sign-in link for personal use; no authentication URL/code was exposed.

Known CLI attempts are conservatively three (one STS plus two logins); internal
Sign-In exchanges are not exhaustively observable. The prior 38-call ledger is
unchanged. No public HTTP, Demo, account/email, control-item or staging-restoration
operation occurred. The previously recorded new backend/concurrency-zero/
quarantine/CLOSED configuration has not been freshly verified in this window.

Installed Chromium/Firefox executable presence was checked locally, without
launching a test browser. Test identities, finite opening/deadline and optional
deletion/publication approvals remain pending; no acceptance success is inferred.
Evidence: `.tools/assignment2-completion-20261113/`. This is an authentication
blocker within Assignment 2, not a new phase or a failed backend deployment.

## 2026-11-11 — Assignment 2 corrected backend deployed; hosting verification stopped

The owner authorized exactly the corrected route-ordering set ending
`08c2ff9a-55aa-4ffa-ad8f-770a8ab30dab`, bounded verification and conditional
restoration. Owner supervision was explicitly confirmed. One STS matched the
approved account/non-root operator; no login was necessary. An initial local
HEAD assertion found the qualified eight-file delta already committed as
`502303e7`; all source bytes and the exact parent/scope matched the accepted
snapshot. No source content was substituted and no Git network operation ran.

Twelve preflight calls verified the original stack, reconciled stage, old backend,
concurrency zero, exact quarantine, CLOSED registration, role and exact available
1 Add / 5 Modify plan. The stored Original template matched SHA-256
`8536423bc7e59b4143ce6a27263f8e29ced2ee0f80b69551c840d2389467c9d5`.
One ExecuteChangeSet was submitted normally. Four bounded observations were
UPDATE_IN_PROGRESS; the fifth was UPDATE_COMPLETE. No rollback or retry.

The selected ZIP SHA-256
`08933f7b30edc158e09ac2528bc6c66554087a6706694bcf8f0e7a320da45066`
was verified live in the original Lambda, Active/Successful, Python 3.14/x86_64,
1024 MB/15 seconds, exact role/environment/logging, with Demo TTL 24 hours and
signup false. The expected IAM default policy and unchanged quarantine matched.
Both API routes, existing integration and new 1 RPS/burst 2 route settings passed;
original 10/20 throttles and logging remain. The invoke grant's SID and scoped
source ARN were unchanged. Original table identity/schema/TTL and Cognito
pool/client/domain/callback/token checks passed; provider signup remains CLOSED.
The full 27-resource physical inventory has not yet been verified.

App metadata matched, but the Branch comparator stopped before retaining its
selected projection. The owner explicitly approved one additional sanitized
GetBranch read and guarded continuation under the unchanged 60-call ceiling.
That repeat established the sole differing field: activeJobId was
`0000000012`, expected `0000000011`. All other selected Branch settings match.
The new job's commit/status/timing are unknown: the conditional continuation gate
failed, so ListJobs and the unattempted resource/managed-policy reads did not run.
This is a concrete metadata deviation, not proof of a broken site or a job caused
by this task. Public readiness remains unverified.

Concurrency was already zero after deployment. An unnecessary idempotent zero
write was nevertheless submitted during the maintenance hold, counted and read
back as zero; a 20-second timeout-plus-margin drain completed. The value did not
change. Quarantine remains installed. No policy deletion, concurrency-five write,
Demo CONTROL read/create, public request, account/email/Demo test, artifact upload,
Git publication, new build request or production action occurred. PAUSED has not
been established. Earlier canary absence/denial evidence remains dated; no new
canary was created.

Final new count: 38/60 CLI calls, including one ExecuteChangeSet, one idempotent
concurrency-zero write and one expressly approved repeated Branch read. All live
command responses succeeded; both Branch comparison STOPs are preserved.
Public HTTP: 0/12. No Billing/Cost Explorer or fresh spend estimate; the cash-funded
$0-credit assumption/manual controls remain, with retained costs continuing.
Operational evidence/full handoff is under
`.tools/assignment2-20261110/corrected-execution-20261111/`. The devlog is local;
no automatic commit/push. Assignment 1 stays complete, Assignment 2 deployed but
verification/restoration/acceptance incomplete, Assignments 3/4 pending.

Smallest next owner decision: authorize one bounded ListJobs read for the existing
App/main to identify job 12's actual revision/status/timing and review its hosting
baseline. Preserve maintenance and current counters; no new deployment, build,
source repair, broad audit or account testing is justified by the metadata alone.

## 2026-11-11 — Assignment 2 rollback reconciled and ordering fix prepared

Under explicit owner approval, fresh identity/resource/stage/maintenance checks
passed before one ContinueUpdateRollback skipped only
`BackendApiHttpApiDefaultStage89B5186D`. It reached UPDATE_ROLLBACK_COMPLETE at the
second bounded status observation. The Original template matched the old rollback
target; all nine checked stage properties and all 26 original physical resource
identities reconciled. The separate mutation quarantine, backend concurrency zero
and old backend remained intact. This is not complete stack drift detection.

The narrow source fix retains the existing dedicated route in a local variable
and adds `stage.addDependency(demoIssuanceRoute)`. Two environment regressions
failed before the fix and passed afterward, alongside the existing acyclic graph
checks. Typechecking, all 166 infrastructure tests, four real-artifact CLI tests,
13 hosting/projection tests, both repeatable offline synths and both DynamoDB
schema-parity checks passed. An initial schema command failed before reading the
schema because npm misquoted a Windows absolute path; its log was preserved and
the corrected relative-path invocation passed. The pinned CDK emits a nonblocking
`addDependency` deprecation warning. No dependency upgrade or backend rebuild.

Against each previously qualified candidate, the sole template delta is the
stage's DependsOn edge. The new staging template is 48,850 bytes, SHA-256
`8536423bc7e59b4143ce6a27263f8e29ced2ee0f80b69551c840d2389467c9d5`.
The original selected ZIP/manifest and already-published S3 destination are reused;
no upload. Fresh reads verified original role/trust/default policy, exact guard,
concurrency zero, old backend and CLOSED/deletion-protected Cognito pool.

One new `hireflux-staging-a2-44540308-route-8536423b-review` UPDATE change set
reached CREATE_COMPLETE / AVAILABLE. Actual scope is 1 Add / 5 Modify: Demo route,
Lambda, default policy, integration, invocation permission and stage. Only the
previously reviewed permission is Conditional; all other modifications are
nonreplacing. No App/Branch or protected data-resource changes. Its stored Original
template matches the qualified file, previous parameters remain, and STANDARD
rollback is enabled. It was **not executed**.

New receipt: 29/38 CLI commands (16/18 reconciliation, 13/20 preparation), one
continuation and one CreateChangeSet, zero ExecuteChangeSet/public requests/new
accounts/Demos/uploads/builds/Git publication. No login was needed. Earlier
failed sets, receipts and counters remain intact. Local evidence and full copyable
handoff: `.tools/assignment2-20261110/stage-ordering-recovery-20261111/`.

Assignment 2 remains incomplete under protected maintenance, awaiting separate
review/authorization for the exact new set's execution and conditional restoration;
application acceptance is still unverified. Assignment 1 stays complete and
Assignments 3/4 remain pending. No financial re-investigation: $0 usable-credit
assumption and manual spending controls remain; retained charges continue.

## 2026-11-11 — Assignment 2 recovery execution blocked by route ordering

The owner separately authorized one execution of the reviewed header-recovery
change set and conditional safe restoration. Fresh preflight matched the exact
qualified local delta/template, existing asset version/full checksum, operator,
stable stack, old code, concurrency zero, exact guard and CLOSED registration.
No new verifier, token, artifact upload, build or Git publication was involved.

The update began at 19:48:42 EST on November 11 (00:48:42 UTC November 12).
Amplify App/Branch were absent from this update. The API stage instead failed
with 404 because `POST /api/v1/demo-sessions` did not yet exist. The template's
route-settings map is a literal key and establishes no dependency on the new
route; the stage has no explicit DependsOn. The route waits for integration,
Lambda and the IAM policy, allowing the stage update to run first. IAM's update
was cancelled and rolled back. Stage rollback then returned 404 because those
route settings did not exist; the stack reached UPDATE_ROLLBACK_FAILED.

Read-only failure verification found the old Lambda and default IAM policy,
all 26 original physical identities and CLOSED signup preserved. The dedicated
route is absent; only `$default` remains. The stage's checked modeled settings
already match the old rollback target: empty route settings, auto-deploy,
original 10/20 global throttles, access logging and declared tags. This manual
comparison is not a complete drift-detection result. The stage is the only
rollback-failed resource.

Execution stopped with backend concurrency zero and the exact quarantine still
installed. No guard removal, concurrency restoration, Demo-control read/write,
hosted request or account/Demo test occurred. The execution used 24/45 CLI
commands, including one ExecuteChangeSet and bounded failure reads. The API remains
intentionally unavailable. No ContinueUpdateRollback, resource skip, force flag,
new change set or further infrastructure repair was attempted.

The next decision is a narrowly reviewed rollback recovery, followed by the
minimal source ordering fix: make the stage depend on the dedicated route and
add an ordering/acyclic regression before preparing another reviewed update.
Skipping the sole failed stage is only a candidate for explicit owner review
after reconciling its actual configuration with the rollback template; it is
outside the current normal-rollback authorization. Preserve maintenance until an
admission-aware backend is deployed and its CLOSED/PAUSED restoration gates pass.
Evidence is retained under `.tools/assignment2-20261110/recovery-execution-20261111/`.

## 2026-11-11 — Assignment 2 Amplify header recovery prepared

Executed the previously reviewed staging UPDATE once under owner supervision at
the accepted `44540308` application revision. The qualified backend ZIP and S3
object stayed unchanged. The private same-role verifier passed its impossible-write
baseline and live Deny sample; backend concurrency zero, health throttling and the
40-second drain established initial maintenance. The separate role quarantine
survived the update/rollback and again returned live AccessDenied afterward.

Amplify App UPDATE_FAILED with repository-authentication rejection/upstream GitHub
401. IAM's update was cancelled secondarily; normal rollback reached
UPDATE_ROLLBACK_COMPLETE. All 26 original physical identities, old Lambda code and
old default policy were preserved/restored. No new route or Amplify build was
observed. The exact rejected credential and expiry/revocation/scope cause were not
established; malformed header YAML was not the demonstrated failure. The canary
was deleted, while backend zero and the exact quarantine remain installed to
contain the admission-ignorant old binary. The failed execution used 47 CLI
commands plus three canary DynamoDB calls; no live accounts or Demos were created.

Implemented the separately authorized staging-only correction in the existing
hosting construct: omit optional stored App.CustomHeaders for staging, preserving
the unchanged root `customHttp.yml` and complete shared header contract. Production's
stored policy/publication guard are unchanged; production binding and header
migration remain separate gates. No backend/frontend source, dependency/lock,
accepted ZIP, S3 object or historical template changed. The correction remains
uncommitted and is not remotely CI-qualified.

Local qualification passed infrastructure typecheck, all 164 infra tests, four
real-artifact CLI tests, 13 focused header/projection tests and schema parity for
both environments. Two account-bound staging synths were byte-identical; the
production template was byte-identical to its accepted baseline. The only
substantive template delta from the failed candidate removes staging's stored
header property. An initially incomplete workspace installation lacked the already
pinned js-yaml; restoring locked dependencies from the local cache resolved the
module-load failure without changing versions or locks. Root-header source is
present at the accepted hosted revision, but delivered headers were not freshly
requested during maintenance.

Prepared one new unexecuted recovery UPDATE change set using the same execution
role, existing asset and previous NoEcho/bootstrap parameters. Fresh bounded
preflight confirmed the rolled-back stack, old backend, concurrency zero, exact
quarantine, closed registration and unchanged App. Actual scope is one Demo-route
Add/five Modify/no Remove: Lambda, managed default policy, integration, permission
and stage. App and Branch changes are absent; only the expected dynamic
Lambda-permission Conditional remains. CREATE_COMPLETE/AVAILABLE and stored
Original-template semantic identity were verified in 13/20 service commands.
Recovery template SHA-256 is
`e6bf8d1258b025e01b7f2cf29480e05d9da15ecabda7c75ddb04f9434c4f7ba3`.

Evidence is retained under `.tools/assignment2-20261110/execution-20261111/` and
`recovery-amplify-20261111/`; the [release procedure](assignment1-staging-release-procedure.md#assignment-2-staging-header-recovery--november-11-2026)
records the current recovery boundary. No second execution, maintenance
restoration, token action, artifact upload, Git publication, hosted request or
signup occurred. Assignment 2 remains in progress: separately authorize the exact
reviewed recovery change set, verify the new backend/CLOSED/PAUSED state, restore
staging safely, then approve bounded real Demo/Personal Account acceptance.

## 2026-11-10 — Assignment 1 locally qualified; remote CI publication pending

Continued the accepted four-assignment production roadmap from clean `main`
`a1b4df4d2f4f8de676eae7151b44dd26777b31c5`. Fixed the isolated infrastructure CI
failure by declaring infrastructure-owned development dependency `js-yaml`
exactly 4.3.2 and replacing the hosting test's frontend-installation import with
normal resolution. The lock adds only that parser and `argparse` 2.0.1; no
application, infrastructure behavior, workflow or unrelated dependency changed.

A clean source copy with no frontend installation passed infrastructure locked
installation, typecheck, all 164 unit tests, four real-artifact CLI tests, both
offline synths and both-environment schema parity. Nineteen focused hosting/script
tests passed with frontend-owned dependencies. Fresh unbound template bytes match
Batch 3 exactly. An additional explicit-account staging synth preserves the
retained Lambda permission's complete SourceArn expression without a source fix;
its template SHA-256 is
`ba2b06fc1d776ebbb98cbbcff84e99ed9e0dea5d2b475ad09038be0814b39c4a`.

Downloaded the existing November 5 CI artifact read-only and compared all 3,969
members with the retained Batch 3 ZIP. Extracted bytes and canonical metadata are
identical; classic-zlib recompression reproduces CI's exact ZIP hash. The differing
manifest lock hashes are explained exactly by Windows CRLF versus the LF Git blob.
Both archives pass the unchanged artifact verifier with their corresponding input
bytes. The selected ZIP remains untouched:
`08933f7b30edc158e09ac2528bc6c66554087a6706694bcf8f0e7a320da45066`.
Fresh infra audit has no high/critical finding; the pre-existing moderate bundled
CDK/minimatch advisory remains explicitly qualified, with no unrelated repair.

The [staging procedure](assignment1-staging-release-procedure.md) records the
release identities, temporary auto-build hold proposal, real change-set review,
old-code mutation quarantine proposal, concurrency-zero limitations and rollback
decisions. Those live controls need separate authorization and verification.
Evidence is retained in `.tools/assignment1-20261110/`. Two corrected local
invocations are recorded: Windows/npm output-path escaping and a frontend-owned
test dependency absent from the intentionally infra-only copy. No assertion was
weakened or failed receipt removed.

No Assignment 1 signed AWS request, deployment, hosted request, user/email activity,
commit, push or workflow/build trigger occurred. Separate preceding authentication
maintenance completed an approved CLI login and the single exact-identity STS
check after two stopped login attempts. Local work remains uncommitted; current
remote CI is not newly green. Next: approve the minimum source publication/remote
CI verification, then Assignment 2's actual supervised staging deployment and
acceptance. Production binding remains null, and signup opening is not authorized.

## 2026-11-04 — Phase 7B Authorization 1 read-only preflight completed conditionally

**Status: read-only preflight complete; conditional readiness for separately
authorized preparation only.** The first attempt stopped at 03:25:33 EST because
the nonrefreshing credential provider could not establish its required 25 seconds
of remaining validity. Zero of 32 allowed service invocations occurred, including
zero STS calls; this did not establish the exact expiry or a provider defect.
After one separately approved owner login, the continuation used 23/32 invocations,
including one STS and one Cost Explorer query, without repeated service operations
or transmitted service failures. It found the expected 26 staging resources,
UPDATE_COMPLETE, and registration CLOSED in Cognito and the backend.

The comparison exposed why fresh deployed-state evidence matters: live Lambda
code differs from the locally qualified Batch 3 ZIP. Equivalent resolved account
expressions also differ in the candidate security declarations; only a future real
change set can establish replacement reporting. Existing transaction IAM component
permissions were already present; Batch 3 restricts writes rather than repairing
a demonstrated missing permission. No item or Demo control-policy state was read.

The November 4 13:31:29 EST cost query covered November 1–3, returning an estimated
whole-account net of about USD0.957. It was delayed service-level evidence, not
final Bills or precise HireFlux attribution. Alarm OK states with empty action
lists and a budget with zero notification rules did not prove delivered alerts.
Runtime/account acceptance, control/rollback containment, actual replacement review
and launch cost supervision remain gates. Job 9 metadata names `ceaca6a`, not the
dirty Batch 3 source; served browser bytes were not fetched.

The accepted source/artifact snapshot was rechecked without rerunning tests,
builds or synthesis. No asset upload, AWS change-set preparation/execution, data
mutation, hosted journey, commit or push occurred. Evidence is the preserved
original STOP and final continuation in `.tools/phase7b-live-auth1-20261104/`,
particularly `handoff.md` and `completed-handoff-final.md`. Conditional readiness
concerns only a separately approved backend asset and unexecuted staging UPDATE
preparation; it is not production deployment or Authorization 4 acceptance.

## 2026-11-03 — Phase 7B Batch 3 shared production and offline release qualification

Implemented explicit mixed production capabilities/24-hour TTL, table-scoped
transaction component IAM with a write LeadingKeys boundary excluding operator
control, one separately throttled existing Demo POST route, and optional production
dashboard omission while preserving logs/alarms and staging stateful identities.
One canonical public binding/header policy now feeds frontend/CDK/rendering, and
target-specific build projection excludes staging IDs from fictional-production
artifacts. Stored staging headers preserve root equivalence; root remains unchanged.
Production remains unbound and its publication guard stops before publication.

Added independent CREATE, complete-source-bound publication and future paired
activation reviews without changing frozen historical UPDATE reviewers. Built two
identical current backend ZIPs and passed two cached, network-disabled pinned Linux
runtime checks. Final full checks: backend 811, frontend 672, infrastructure 164,
real-artifact CLI 4, script/header 19, and intercepted browser 20 scenarios, plus
affected lint/types/build/schema checks. Stale inventory assertions were corrected.

Boundary qualification: three initial provider-redirect fixtures unintentionally
requested the static staging callback. No live API/token/account activity occurred.
The corrected suite forwarded zero requests. All cloud resources, historical
ledgers, root policy, prior artifacts and release baselines remain preserved;
no commit/push/deployment occurred. Source starts at existing clean ceaca6a8,
including the owner's dnspython/Moto-fixture changes; final work is uncommitted.
See the [full handoff](phase7b-batch3-local-handoff.md) for exact evidence, limits,
financial assumptions and separately authorized next steps.

## 2026-11-03 — Dependency patch and concurrent-bootstrap fixture stabilized

**Status: committed source correction, retained by Batch 3.** Commit
`ceaca6a892b81f1ac48fd62cb900c5c052c4ddac` updated the locked dnspython distribution
from 2.8.0 to 2.9.0 and strengthened the existing Cognito bootstrap concurrency
fixture. A four-party barrier now collects four genuinely empty initial snapshots;
mock reads and transactions share a lock so Moto's intermediate writes/rollback
cannot masquerade as committed state before the requests race to initialize.
The convergence and record assertions remain; application code was unchanged.

This extends the October 24 test-fixture repair rather than changing DynamoDB
concurrency policy. The inspected commit contains no original standalone test
summary or specific advisory attribution, so neither is reconstructed. Subsequent
[Batch 3 qualification](phase7b-batch3-local-handoff.md#k-test-results) covers the
retained source/lock graph; its results are not a newly claimed test run for this
commit. Evidence is the local commit's two-file diff and the Batch 3 baseline.

## 2026-11-03 — Phase 7B Batch 2 atomic Demo admission and safe failed cleanup

Added finite versioned Demo issuance policy/counters in the existing table,
atomically fenced with owner-root absence, workspace and replay reservation.
Staging/production default to paused without policy; finite local/test compatibility
does not initialize production controls. Strong same-key reconciliation prevents
ambiguous replies from granting a second seed. Valid Demo and Personal operations
remain independent of issuance pause/control-store failure.

Failed cleanup now requires exact FAILED reservation provenance and conditional
per-item deletion. Durable, incompatible and unowned helper records are retained;
bounded partial progress leaves TTL remnants rather than widening deletion. The
frontend keeps request keys through uncertainty/read outages and preserves valid
reset sessions and identity/dirty-form safeguards.

Final qualification: **810 backend tests**, **672 frontend tests / 68 files**,
Ruff/format/Mypy/ESLint/TypeScript, isolated frontend build and artifact scan PASS.
Initial fault-injection/legacy test failures and their corrections are documented.
The accepted Batch 1 files were verified exactly against the intervening local
`ff1ecad` commit before editing. No AWS/hosted/account/email activity, CDK/ZIP work,
commit, push or deployment occurred. Registration remains CLOSED in source/defaults.
See the [full Batch 2 handoff](phase7b-batch2-local-handoff.md) for operator/recovery
contracts, collision/replay limitations and separately authorized Batch 3 scope.

## 2026-11-03 — Phase 7B Batch 1 shared production trust and fail-closed configuration

Implemented the owner-selected shared production foundation locally: mandatory
Cognito anchor with explicit optional Demo capability and a 24-hour production
Demo lifetime. Added one exact site/API/environment/provider/callback/logout
frontend binding, preserving staging IDs and leaving production unbound. Public
configuration errors cannot restore or start Demo/Personal sessions or fall back
to localhost/legacy Demo. Retry retires private caches, credentials and stale
continuations while preserving dirty-form consent. Provider failure remains
independent from trusted Demo availability. Existing verifiers, ownership,
persistence and Phase 6 UX remain.

Qualification: **670 backend tests**, **662 frontend tests / 67 files**, full
affected lint/type/format checks, **12 hosting checks**, isolated production-mode
frontend build and private-material scan, and **5 intercepted local Chromium
scenarios** passed. Initial fixture syntax/environment issues were corrected;
final checks pass. No AWS/GitHub/hosted traffic, login, account/email creation,
resource mutation, synth, release ZIP, commit, push or deployment occurred.
Registration remains CLOSED in source/defaults; no live setting was changed or
re-read. Admission/cleanup remain Batch 2; infrastructure/header/release work
remains Batch 3. See the [full Batch 1 handoff](phase7b-batch1-local-handoff.md).

## 2026-11-03 — Phase 7 direction recorded before shared-production implementation

**Status: owner-selected architecture, corroborated by the first retained Batch 1
record.** Option A keeps one production frontend, HTTP API/Lambda and DynamoDB
table for two independent experiences: isolated signed 24-hour Explore Demo and
genuine Cognito Personal Accounts. Staging remains a separate environment. Reusing
the existing identity/session and ownership boundaries avoids an unnecessary second
Demo backend, duplicated hosting and a separate release/operations path.

Cognito is the mandatory production anchor; registration stays CLOSED by default
and new Demo issuance requires finite operator admission policy. Neither shared
infrastructure nor a successful fictional Demo substitutes for persistent-account
acceptance, protection/recovery or cost controls. The decision preceded the batches;
it was not itself deployment or live acceptance. The request dates the selection
to November 2, but no original November 2 decision record was located; November 3
is the independently retained documentary checkpoint used here. Evidence:
[Batch 1 decision and scope](phase7b-batch1-local-handoff.md#a-executive-summary)
and the subsequent [Batch 3 contract](phase7b-batch3-local-handoff.md).

## 2026-10-29 — Phase 6 P1/P2 source checkpoint recorded

**Status: committed locally; deployment not established by Git history.** Commit
`efcd8afddcde93103637c6476a632245c431a141`, recorded at 23:21:21 EDT, consolidates
the existing P1/P2 implementation, tests and the two journal entries below across
33 files. Their qualification counts and browser limitations remain attached to
those original checkpoints. This commit is source provenance, not a new UX result
or proof of push, hosted publication or backend deployment. No additional execution
results are inferred from the commit message or file inventory.

## 2026-10-29 — Authorization 4 remained paused after browser and inbox prerequisites

**Status: real-provider acceptance incomplete.** The October 27 attempt stopped
at the native browser-control URL-verification boundary. The October 28 assessment
could not establish independently instrumented A/B browser contexts; unknown
historical browser traffic was left unknown rather than relabeled zero. A subsequent
authorized autonomous-prerequisite investigation found installed Playwright
metadata but no authorized mailbox-read connection for actual email confirmation.
It did not launch fresh acceptance contexts, reopen signup or substitute admin
confirmation for the required genuine registration flow.

The lesson was to distinguish available tooling from an executable acceptance
workflow. Synthetic fixtures and an installed browser framework cannot establish
email access, OPTIONS-inclusive request accounting, isolated real sessions or
provider acceptance. Two-account signup/confirmation, persistence/isolation,
recovery, refresh/logout, export and deletion remained unaccepted; no new
application defect was demonstrated by these prerequisite stops.

The October 29 recovery performed no AWS or hosted requests, signup, email or
account operations. Its latest CLOSED observation was still October 27, not a
fresh October 29 read. Locally retained evidence is the dated blocked handoff in
`.tools/phase5f-execution3/auth4-20261027/`, browser-capability assessment in
`auth4-20261028/`, and final autonomous-recovery handoff under
`auth4-autonomous-prerequisites-20261029T062508Z/` in that same directory.
The Phase 6 work below did not complete or supersede this acceptance requirement.

## 2026-10-29 — Phase 6 P2 navigation, first-record guidance and workspace wording

Implemented F5–F7 locally on the preserved, uncommitted P1 baseline. Applications
now carries the existing validated collection origin through Detail, Edit, save,
Back and next-step exits, removing one-use intents while retaining success
notices, optimistic concurrency and session fences. Genuine zero-record Home
and unfiltered All views offer a coherent first-application path. Empty Active,
Archived, filtered and incomplete-data states remain distinct without additional
classification requests. Existing creation forms and server-confirmed feedback
are reused.

Demo, account and local-development descriptions now follow existing session
capabilities. More no longer calls saved workspaces temporary; missing-interview
messages, Settings copy and the public title are accurate. Shared layout,
staging caveats, Cognito recovery and exit/reset behavior remain intact. No new
mobile badge or navigation structure was added.

Qualification: **606 frontend tests across 64 files**, a 29-test targeted recheck
and final 14-case navigation check, six native contrast checks, lint, TypeScript
and an isolated loopback production-style build pass. Ten distinct local browser
scenarios passed across
preserved runs, covering Edit continuity, first Saved/Applied creation, light/dark
Home, 320/390px More, 768px tablet navigation, long fictional account names,
keyboard/focus, scoped axe checks and public titles. Initial browser-fixture URL,
selector, breakpoint, radio-input and bootstrap-theme mistakes are retained in
the P2 evidence; they required no application workaround. All P1 F1–F4 tests and
behavior remain present. Evidence is under `.tools/phase6-p2-validation-20261029/`.
No backend/infrastructure/dependency change, AWS/GitHub call, real account or
inbox access, staging, commit, push or deployment occurred. This is local
qualification; deferred Phase 5F acceptance and live staging state are unchanged.

## 2026-10-29 — Phase 6 P1 UX correctness, accessibility and trust fixes

Implemented F1–F4 locally against clean `main` at
`f62d762b23ec86ebcd1492980d8cf83eee6bae54`. Grouped Applications retain
three-record previews while exposing the fourth-item disclosure at every
breakpoint. Settings reuses the existing route-blocking, shared dialog and
native unload patterns for dirty preferences, preserving deliberate saves,
conflict drafts, single sign-out confirmation and forced-expiry cleanup.

Analytics and grouped/flat Applications retain cached content, including valid
empty results, after failed background refreshes. A shared accessible warning
offers an explicit in-flight-disabled retry and clears after actual recovery;
next-page errors remain separate. Cache lifetimes, automatic retries and session
generation fencing are unchanged. Shared danger buttons now use a dedicated
semantic contrast foreground; general error/status colors remain unchanged.

Qualification: **573 frontend tests across 61 files**, six native contrast tests,
lint, TypeScript and an isolated production-style frontend build pass. Seven
distinct local synthetic browser scenarios passed across bounded runs: disclosure
at 390/640/768/1280px, effective light/dark danger states and scoped dialog axe,
and dirty Settings navigation plus a real canceled native reload. Initial new
browser-fixture timing/navigation-wait failures were corrected and preserved in
the local validation evidence; no application assertion or retry policy was
weakened. Effective enabled danger-text contrast measured 6.42:1 in workspace
light and 7.62:1 in dark. Inactive controls retain their existing styling; no
application-wide WCAG conformance claim is made.

Local outputs are isolated under `.tools/phase6-p1-validation-20261029/`;
accepted deployment artifacts and historical ledgers remain intact. F5–F7,
Home composition, authentication, backend/domain behavior and AWS configuration
were not changed. No dependency installation, AWS/GitHub operation, real account
or destructive data operation, commit, push or deployment occurred. Changes
remain uncommitted for owner review; no staging-state re-verification is implied.

## 2026-10-27 — Gate C registration closure recovered and independently verified

**Status: staging registration CLOSED at 13:53:11 EDT; acceptance still incomplete.**
The initial closure attempt could not transport a template-bearing command exceeding
65,000 characters through Windows' 32,767-character command-line limit. A neutral
reproduction produced WinError 206; it did not reconstruct the discarded original
exception. No closure execution occurred in that stopped attempt. Separately
qualified file-backed JSON transport reduced the actual command to 389 UTF-16
units, preserving the exact reviewed request; 32 offline cases covered the repair.
A later own-lock hash check hit PermissionError before creation. Its narrow approved
coordination-file correction retained the other preservation guards and fresh lease.

One subsequent create and one execution completed the two-flag closure while
retaining the deployed backend code. Independent reads found Cognito admin-only
at 13:53:02, Lambda advertisement false at 13:53:03 and public configuration false
at 13:53:10; final proof at 13:53:11 confirmed UPDATE_COMPLETE and all 26 resource
identities preserved. The continuation used 17 service invocations; cumulative
closure accounting was 24/40 attempts plus one signed-out configuration GET.

The manual supervision deadline had been exceeded; there was no automatic shutdown
or tester-only signup allowlist, and external registration during the OPEN interval
remains unknown. Closure did not delete previously created accounts/data or revoke
existing sessions. Existing sign-in/Demo configuration was preserved, not newly
accepted through authenticated journeys. Authorization 4 had not run. Evidence:
the original STOP and final complete handoffs in
`.tools/phase5f-execution3/gatec-registration-closure-20261027/` and
`gatec-registration-closure-continuation-20261027/`. These historical transport
repairs are not instructions to repeat an operation.

## 2026-10-26 — Gate C Authorization 3 opened registration under manual supervision

**Status: staging configuration activated; account acceptance not performed.**
The reviewed change set was executed exactly once and reached UPDATE_COMPLETE,
preserving all 26 physical resource identities. A JSON-only acknowledgement decoder
reported STOP for an operation whose documented success returns no result; the
exact discarded stdout was not retained. Independent event-token and terminal-stack
evidence established that the submission had been accepted. The mutation was never
retried; only permitted observations continued against the preserved ledger and
deadline.

The conservative manual-window anchor was 12:28:47 EDT, not the measured activation
instant. First provider OPEN evidence was 12:33:04, Lambda advertisement true at
12:33:05, and public configuration agreed. The sequence consumed 14/25 service
invocations plus one public GET, without users, emails, Demo issuance or account
data operations. Opening signup was a two-hour supervised configuration window,
not successful registration testing or permission to leave it open. There was no
automatic closure. Evidence is the Authorization 3 activation handoff under
`.tools/phase5f-execution3/gatec-authorization3-20261026/`, building on the
[default-closed registration contract](phase5f-self-service-registration-plan.md).

## 2026-10-26 — Gate C closed-state preparation and Authorization 2 review completed

**Status: artifact published and change set prepared; not executed.** Preparation
began October 25 by reconciling the 26-resource closed staging baseline and release
bindings. The candidate backend differed from deployed code only in lifecycle
comments, with identical parsed AST; it did not justify a separate closed-state
feature deployment. The bounded OPEN proposal could modify only the existing pool
policy and Lambda advertisement/code reference. The paired closure would retain
that code and reverse just the two registration flags, without IAM/table changes.

Tooling stops remained separate from application failures. October 26 remediation
qualified the canonical preparation path with 49 offline scenarios; a later
accounting adapter restored ten previously consumed calls rather than resetting
the allowance. Seven adapter groups passed. At 10:56:53 EDT, Authorization 2 had
completed one conditional ZIP publication with full-object verification and one
CREATE_COMPLETE/AVAILABLE change set: two Modify actions, Replacement=False,
26 cumulative invocations, no execution. Subsequent activation required its own
authorization and supervision.

Evidence is the October 25 Gate C preparation handoff, October 26 tooling-remediation
handoff, and final Authorization 2 complete handoff under
`.tools/phase5f-execution3/` (`gatec-tooling-remediation-20261026/` and
`gatec-login-recovery-20261026/`). The pinned
[registration-update contract](../infra/lib/release/registration-update-contract.ts)
remained distinct from the historical Cognito-introduction reviewer.

## 2026-10-25 — Gate B accepted the hosted Demo path with registration closed

**Status: bounded staging Demo acceptance; not persistent-account acceptance.**
An earlier expired AWS login stopped the final Applications attempt before browser
or Demo traffic. After separate owner-assisted renewal, the final journey passed
at 12:21:41 EDT: hosted landing → Explore Demo → ready Home → populated grouped
Applications. The checker observed 22 active opportunities, nine rendered previews,
the expected fictional company/job pairs and valid UUID application links. It did
not fetch every detail page. The displayed 24-hour expiry was checked; natural
signed expiry and physical TTL deletion were not retested.

Provider, direct public and browser configuration still reported registration
CLOSED. Final cumulative Gate B use was 18/18 selected GETs, 42/44 application API
requests including OPTIONS, 3/3 fictional demos and 7/12 build observations. The
last journey used three selected GETs, fourteen API requests and one Demo, with
zero console, page, API or request-guard errors. These ceilings cover the recorded
gate, not every incidental browser asset request or future authorization.

No persistent user, real signup or authenticated account journey was accepted.
The final authoritative evidence is locally retained as
`.tools/phase5f-execution3/HireFlux-GateB-Acceptance-and-AWS-Login-Recovery-Handoff-2026-10-25.md`;
the similarly named live-Applications handoff records the earlier authentication
STOP. The [registration plan](phase5f-self-service-registration-plan.md) remains
the source contract, not proof that the later account-acceptance gate passed.

## 2026-10-25 — Gate B browser evidence and Applications readiness repaired

**Status: October 24–25 checker qualification complete; live acceptance remained pending.**
An early whole-body, case-sensitive predicate could reject CSS-uppercase Home text and
failed to retain enough per-assertion evidence. Controlled fixtures established
that failure mode, not the exact cause of the original live STOP. Independent
scoped observations, explicit FAIL versus NOT VERIFIED outcomes and screenshots
before stopping replaced the compound guess; 25 offline cases covered positive,
negative and transport behavior without changing application source.

The October 25 Applications continuation exposed a second measurement error:
the heading could render before records arrived, and the checker assumed company
text lived inside the job-title link. The earlier screenshot preceded the actual
API response by about 84 ms. Thirteen focused cases qualified waiting for populated,
empty or explicit error outcomes and verifying the real record/link structure.
Old stops and source hashes remained preserved. Neither HTTP 200, a disappeared
skeleton nor correct heading text alone was accepted as proof of usable records.

This agent-assisted checker investigation improved evidence collection rather
than disguising uncertainty as a product fix. It did not prove the original live
cause or grant another browser/Demo attempt. Evidence is the dated browser-checker
repair and Applications-readiness-correction handoffs in
`.tools/phase5f-execution3/`; final hosted acceptance is recorded separately above.

## 2026-10-24 — Managed-signup publication stopped on CI, then fixture recovery passed

**Status: source published and CI recovered; Gate B browser acceptance still pending.**
The approved 29-file managed-signup release
`d0c780d09c8519e644d79ec9b5c5691950bdc51d` was committed at 06:10 EDT and then pushed.
Amplify job 5 succeeded, but the backend concurrency test failed in CI, so the gate stopped before its
browser/Demo journey. Publishing backend/infra source did not apply those resources
or deploy the candidate backend ZIP. Registration remained CLOSED.

Earlier Gate A had reconciled the unchanged 26-resource staging baseline and
CLOSED configuration. Its financial pause was superseded only after an approved
bounded cost review cleared this rollout with qualifications and existing manual
controls. That inspection was neither a backend deployment nor ongoing cost approval.

A controlled reproduction showed Moto rollback restoring an old whole-table
snapshot over another request's successful bootstrap. This explained a mock
isolation failure without asserting the exact historical CI interleaving. The
test-only correction serialized each whole mock transaction while four HTTP
requests and read snapshots still raced; full response equality and the three-record
assertion stayed intact. Exact-case, 32-case module and six related bootstrap
checks passed, with deliberate bad-response/missing-record controls retaining
failure sensitivity.

The separately approved one-file commit
`f62d762b23ec86ebcd1492980d8cf83eee6bae54` at 14:56 EDT triggered successful Amplify
job 6 and all five required exact-revision CI jobs in run 40123002064. The failed
run was preserved, not relabeled or rerun. No detailed remote suite count is
reconstructed from job conclusions. Evidence: local commit diffs and the CI
diagnosis, fixture-repair and recovery-publication handoffs in
`.tools/phase5f-execution3/`. A test-only push still triggered a real hosting build
because staging auto-build was enabled; source publication was an operational event.

## 2026-10-23 — Phase 5F managed signup and onboarding qualified locally

**Status: locally implemented; provider acceptance and rollout separate.** The
owner-selected public experience needed Create Account alongside Explore Demo and
returning Sign In. Reused Cognito managed signup in the existing Essentials pool
rather than introducing passwords, a custom signup API or another identity system.
Both client and controller gate signup on validated capability and reuse the SDK's
state/nonce/S256 PKCE transaction. Duplicate clicks share one attempt; conflicting,
stale or canceled intents cannot redirect. Delayed confirmation preserves the
five-minute transaction lifetime and offers fresh Sign In, without replaying an
expired code or promising that registration failed.

Landing and empty-account Home distinguish saved personal work from a fictional
Demo with no automatic transfer. One default-false infrastructure setting controls
provider signup policy and backend advertisement together; the historical release
rejected production opening. Focused backend tests distinguish supported self-signup
identity mappings from unsafe administrative-like mappings before sensitive erasure.
No new identity resolver or provider-admin permission was added.

The accepted local qualification records 632 backend, 544 frontend, 144 infra,
12 hosting and 20 fake-provider browser cases, four offline CLI cases, schema
parity and reproducible ZIP/isolated runtime checks. A separately approved same-major
dependency repair patched Zod, Vite, Vitest/matching internals and transitive undici
without expanding inventory. npm 10 lock generation hit a peer-resolution crash;
isolated npm 11.21.1 generated the minimal lock, then existing npm 10.9.3 install
compatibility and byte-idempotent regeneration passed. Final recorded audits were
clean; fixtures still did not establish actual Cognito confirmation/recovery.

Evidence: the [managed-signup plan and implementation record](phase5f-self-service-registration-plan.md),
the subsequent `d0c780d` diff, and the accepted Execution 2 handoff in
`.tools/phase5f-local/`. This was local qualification, not staging registration opening.

## 2026-10-23 — Phase 5E deployed Cognito and frontend; invitation acceptance paused

**Status: backend/Cognito and frontend deployed; authenticated-user acceptance
incomplete.** After the separate artifact/change-set preparation, one reviewed
UPDATE reached UPDATE_COMPLETE, preserving the original 22 physical identities
and verifying four Cognito additions. The accepted handoff records 69 final
configuration checks. One fast-forward push then published the previously committed
`ff18c6762aa1a1f5f423667659cfae83f74f786e`; Amplify job 4 built, deployed and verified
that exact revision. Seven selected public configuration/static probes and limited
signed-out browser initialization passed. Sign In and Explore Demo were not clicked
in that publication check; prior mock-provider test counts were not new live results.

The next invitation exercise encountered owner-input/tooling constraints and was
paused at the owner's direction before users, invitation emails or authentication
journeys were created. That was not a demonstrated Cognito application failure.
The owner selected self-service signup/onboarding planning instead of making admin
invitations the public entry flow. Unfinished two-user isolation, persistence,
recovery, refresh, export and deletion acceptance carried forward into Phase 5F;
deployment completion did not discharge those requirements.

Evidence: local release history, the tracked [Gate 0 release boundary](phase5e-readiness-gate0.md),
[account lifecycle contract](phase5d-account-lifecycle-handoff.md), and sanitized
October 23 Execution 4/5 handoffs under `.tools/phase5e-readiness/`. The subsequent
registration implementation and its separately authorized deployment gates are
recorded above; no private input or identity material is reproduced here.

## 2026-10-21 — Phase 5E technical preflight and local release identity established

**Status: technical inspection complete and source committed; deployment not yet
authorized at that checkpoint.** Authentication-path investigation separated a
local nonrefreshing snapshot-validity guard from claims about the owner's broader
login session. The completed bounded continuation used 15/15 metadata invocations
to reconcile identity, staging configuration, IAM and the candidate provider path.
Financial readiness for mutations still required a separate decision; a filtered
budget or delayed estimate could not establish usable promotional credit.

The qualified 5C/5D/5D.1 source and reviewed Gate 0 documentation were finalized
locally as `ff18c6762aa1a1f5f423667659cfae83f74f786e` at 19:45:55 EDT. No new product
feature, test campaign, artifact build or cloud deployment is implied by that
commit. Its later October 23 push/deployment is a separate historical event.
Evidence: local Git history, the [Gate 0 report](phase5e-readiness-gate0.md) and
[authentication-path diagnosis](phase5e-auth-path-diagnosis.md); original stopped
receipts remain preserved rather than replaced by the successful continuation.

## 2026-10-20 — Phase 5D.1 CDK security remediation and release requalification

**PASS.** Upgraded only aws-cdk-lib 2.272.0 → 2.273.0, the minimum verified
official release carrying bundled brace-expansion 5.0.12. CLI 2.1144.0 and other
dependencies remain pinned. The cited older CVE was already fixed in baseline
5.0.9; the actual remaining three later advisories are now absent. Inspected the
published tarball/SRI, matched all 13 installed brace-package files, confirmed
the sole installed copy and consistent full dependency tree. Clean locked install,
full infra audit (zero vulnerabilities), compilation, 127 unit tests, four real-
artifact offline CLI tests, both synths, schema parity and UPDATE guards pass.

Fresh staging/production templates are byte-identical to 5D, as are asset
manifests. A new CloudFront feature-flag recommendation appears only in the
assembly report; no resource/configuration change or relaxed guard is involved.
Construct-tree version labels also reflect 2.273.0; these two metadata files are
the only assembly file differences, with all asset/template bytes preserved.
The same four additions/two nonreplacing modifications and unchanged prior-
parameter/Amplify/deleted-PAT boundaries remain. Backend/frontend inputs and
artifacts were directly rehashed without rebuilding or rerunning their suites.
Old 5D evidence/handoff and frozen 4H records/ledgers remain unchanged.

The [short addendum](phase5d1-cdk-security-remediation.md) records exact old/new
identities, findings and current release metadata in `.tools/phase5d-remediation/`.
No AWS/GitHub account operation, hosted/provider traffic, commit/push, remote CI,
Amplify build, deployment, credential change or cost-control change occurred. The original
5E proposal remains unchanged apart from closing the CDK qualification. **Stopped
at 5D.1; Phase 5E still requires separate authorization.**

## 2026-10-20 — Phase 5D account lifecycle and Cognito release qualified locally

**PASS WITH EXPLICIT QUALIFICATIONS.** Reconciled actual 5B HEAD
`138309d759e43ba4eda131e9f047a5bcf919f446` and all 46 inherited uncommitted 5C
files before editing. Added recent-authenticated persistent full JSON export and
typed-confirmed deletion using fresh uncached admission and signed auth_time
within 300 seconds. Reused the bounded erasure engine, strong terminal proof,
manifest and transactional ACTIVE guards; LOCAL/demo semantics remain compatible.

Provider finalization uses only the verified canonical username/sub in the pinned
pool after DELETED. Minimal non-TTL progress arms REVIEW_REQUIRED before one SDK
dispatch, preventing blind retries after lost responses or completion-write loss.
Explicit rejection is distinguishable; unknown outcomes require independent
operator review. Added a typed metadata/strong-tombstone reconciliation helper,
inert without separately authorized live flags; no public bypass or worker.

Extended the existing frontend controller with one-use same-account OAuth intents,
fresh prompt=login/PKCE, a restricted account route, recent export, typed deletion,
truthful progress/status review and terminal credential/cache clearing. Different
account, canceled/stale/replayed intents and unknown writes cannot resume deletion.
Closed-registration metadata hides Create Account. Fictional-record, real-email,
disposable-storage and historical-retention warnings remain explicit.

Added exactly four Cognito resources per environment: Essentials email-username
pool, public code/PKCE client, managed-login v2 domain and explicit default branding.
Registration is closed; pool is protected/RETAIN. Real offline comparison against
the frozen staging template permits only four additions plus existing Lambda
code/config and exact-pool AdminDeleteUser policy modifications. All old logical
IDs, Amplify App/Branch, table, secrets, CORS, monitoring, budgets and bootstrap
remain stable. Inert UPDATE/UsePreviousValue fixtures contain no PAT value and
reject replacements, unapproved changes or any Amplify reconnection requirement.

Ruff/format/mypy, **630 backend tests**, **527 frontend tests**, **127 infra tests**,
four offline real-artifact CLI tests, both account-bound synths, schema parity,
12 hosting/artifact tests and 14 fake-provider desktop/mobile browser checks pass.
Full frontend qualification uses one worker after concurrent runs timed out;
assertions/timeouts were not weakened. Python/runtime and frontend audits are
clean. Patched dev-only Werkzeug 3.1.8 → 3.1.9 and added Cognito typing stubs.
The inherited bundled CDK high advisory remains open; a newer CDK is available
but unqualified, requiring explicit acceptance or a separately qualified update
before cloud release. No clean infra audit is claimed.

Two clean current Linux-target ZIP builds match SHA-256
`0934a7850fb2ec8c2946afc5828c76e830638a3965736434ef31025504f58f6d`.
Docker's owner-started Linux engine passed isolated Python 3.14/native RS256/
cold-warm transport checks with zero network attempts. The 30.21-MiB ZIP exceeds
only the soft warning. A separate 45-file frontend artifact passes public-origin,
private-material and source-map validation. New source/lock/template/artifact
identities and receipts live in `.tools/phase5d/`; prior artifacts are preserved.

Verified all 88 frozen evidence entries, ten consumed ledgers, 59 prior receipts,
old canonical/bound/5B artifacts and guidance/diagrams/workflows/historical handoffs.
A current-status edit to a frozen document was caught and restored byte-for-byte.
No commit/push, AWS/GitHub account call, hosted test, provider request, email,
credential change, resource mutation or deployment occurred. Tests remain paused;
$0 usable credit and the cash-funded baseline/manual thresholds remain accepted.
The [complete 15-part handoff](phase5d-account-lifecycle-handoff.md) contains the
closed-registration rollout, cost model and bounded 5E proposal. **STOP at local
5D; Phase 5E requires separate owner review and explicit authorization.**

## 2026-10-20 — Phase 5C frontend Cognito sessions completed locally

**PASS WITH EXPLICIT QUALIFICATIONS.** Extended the existing workspace controller
with a Cognito adapter, explicit demo/account selection, public validated auth
configuration, code/S256 PKCE callbacks, trusted persistent bootstrap, restoration,
coordinated rotation and local-first logout. Pinned oidc-client-ts 3.5.0 and
jwt-decode 4.0.0. The supported OidcClient layer avoids a second UserManager,
automatic renewal, provider discovery, browser userInfo and SDK storage events.
Backend signature verification/admission remains authoritative.

Guarded tab storage contains the full SDK User, including all three credentials;
localStorage/broadcast carry only credential-free logout coordination. Web Locks
refuse cloned refresh families; unsupported locking uses memory-only sessions.
One refresh attempt, revision-aware 401s and synchronous generation/epoch/storage
fences prevent stale identities from returning. Lost rotation responses require
interactive sign-in, with no retry or automatic family revocation. Query/cache,
forms, mutations and exports retain identity isolation. Disposal, interrupted
login, config outages and blocked cross-tab messaging have regression coverage.

Added managed signup/sign-in guidance, public callback/sign-out pages, persistent
profile/export/logout UI, lifecycle recovery and disposable-staging notices.
Fixed changed-field Settings PATCH, demo timezone-manual marking and 409 edit
preservation. Exact offline staging Cognito connect-src and no-referrer are
qualified with separate production rendering; API CORS and infrastructure remain
unchanged. Token expiry is conservatively capped at the token deadline to handle
SDK receipt-time latency without extending validity.

**510 unit/component tests, 12 hosting/artifact-verifier tests and eight mocked
Chromium desktop/mobile tests pass.** Lint, TypeScript, clean locked install,
production-mode build, 43-file private-material/source-map scan, dependency audit
(zero vulnerabilities) and CycloneDX generation pass. Preserved all 88 frozen
evidence entries, ten consumed ledgers, 59 prior receipts, canonical/bound assets
and the 5B candidate. Backend/infra/workflows/diagrams remain unchanged.

Actual starting HEAD was the clean 5B commit
`138309d759e43ba4eda131e9f047a5bcf919f446`; this reconciles the request's older
uncommitted-work premise. No commit/push, AWS/GitHub account call, real Cognito
request, hosted traffic, credential operation, remote CI or deployment occurred.
The [complete handoff](phase5c-frontend-cognito-handoff.md) records files, commands,
retry/storage policy and limitations. Mock qualification does not prove live
provider behavior; XSS/storage/browser limits remain explicit. Staging stays
paused and cash-funded. **Stop at 5C; 5D and 5E are not authorized.**

## 2026-10-20 — Phase 5B backend Cognito foundation completed locally

**PASS WITH EXPLICIT QUALIFICATIONS.** Implemented additive AUTH_CAPABILITIES with
legacy demo/guarded LOCAL compatibility; pinned RS256/issuer/client/access/scope/
time verification; bounded single-flight JWKS and token-hashed userInfo admission
caches; trusted opaque-subject ownership and STANDARD_USER only. One FastAPI
boundary rejects ambiguous bearer headers and never falls back between providers.
Provider outages leave demo requests independent. Public no-store auth-config has
no database/provider work and exposes no local identity or secrets.

Reused durable bootstrap/manifest/guards: first PERSISTENT bootstrap is empty and
atomic; no TTL; LOCAL alone may adopt legacy data. Explicit bootstrap synchronizes
changed trusted name/email conditionally while preserving settings/timestamps;
ordinary profile reads do not write. Persistent deletion/retry is blocked with
ACCOUNT_MANAGEMENT_UNAVAILABLE pending 5D. No provider-admin/IAM/infra/frontend work.

Pinned PyJWT[crypto] 2.15.1 and cryptography 50.0.2; preserved other versions. Ruff,
format, mypy, lock and **603 backend tests pass**. Production audit: zero known
vulnerabilities; existing dev-only Werkzeug 3.1.8 advisory remains qualified.
Two clean candidate ZIP builds match; isolated Python 3.14.8 AL2023/native RS256,
synthetic admission and Lambda runtime probes pass with zero network attempts.
Candidate compressed size 30.20 MiB exceeds the soft 30-MiB warning, below hard
limits; final release ZIP remains a 5D gate. Existing TestClient warning retained.

Preserved all 88 frozen evidence entries, ten consumed ledgers, 59 prior receipt
entries, accepted 5A contract, original canonical ZIP and bound template. Current
status updates live in the [complete 5B handoff](phase5b-backend-cognito-handoff.md),
architecture/domain/roadmap documentation and fake `.env.example`; indexed historical
readiness/evidence stays unchanged. Existing dirty work is preserved. All work is
uncommitted; no AWS/GitHub account calls, hosted traffic, credentials, push, remote
CI, Amplify build or deployment. Staging testing remains paused and cash-funded.
**5C–5E require separate authorization. Stop at 5B.**

## 2026-10-20 — Phase 5A accepted planning contract

Completed the [Cognito implementation contract](phase5a-cognito-implementation-contract.md)
with PASS — implementation-ready planning. Reconciled the existing source and
4H boundary, selected additive backend capabilities, direct safe opaque Cognito
subjects, bounded JWT/userInfo admission, existing frontend session ownership,
PKCE/refresh/logout, deferred destructive orchestration, four proposed Cognito
resources and a backend-first release preserving Amplify properties. This was
planning only, with no source/dependency/cloud operation; later owner authorization
allowed 5B above. The accepted original contract remains unchanged.

## 2026-10-20 — Phase 4H final qualified staging acceptance and evidence freeze

Completed the original staging qualification sequence with **PASS WITH EXPLICIT
QUALIFICATIONS — supervised staging accepted under documented restrictions**.
Reconciled all L01–L20 rows against accepted 4D–4G evidence, including blank-email
L17 N/A and explicitly unverified expiry, TTL deletion, secret failures, Lambda
log delivery, browser conflict/retry/export/reset, overload and recovery paths.
The owner accepted the existing Settings defect and cash-funded baseline;
unattended/broader use remains outside this decision. Additional tests stay paused.

Offline checks reconfirmed local HEAD 2146fc3, hosted revision d3a8fb1 and qualified
backend 6396f89 have identical backend/frontend/infra trees; the on-disk canonical
Linux ZIP and corrected bound template match accepted hashes. Verified all 55
entries in the prior 4E/4F/4G manifests, root financial evidence and consumed-ledger
hashes without altering them. The latest hosting archive remains receipt-backed,
not newly downloaded. No fresh remote or AWS state is implied.

Created the [final handoff](phase4h-staging-acceptance.md) and
[sanitized evidence index](phase4h-evidence-index.json), covering dated identities,
qualified functionality, outstanding risks, cash costs, manual review/stop
ownership, destructive teardown consequences, local-only evidence and PAT expiry
follow-up (October 22/23 historical metadata). Updated stale status pointers;
original phase records and Phase 5–7 order remain intact.

This phase used local documentation/hash checks only: no AWS/GitHub reads, hosted
traffic, tests, demo issuance, authentication, root access, credential operations,
resource change, build, deploy, commit or push. Evidence archival/publication and
any resumed supervised evaluation or maintenance require a separate concrete
owner-approved scope. No application or infrastructure source changed.

## 2026-10-20 — Root Billing access restored; funding decision remains required

Under the owner's narrow read-only authorization, the owner personally signed
in as root; verified account ending 9465 and reviewed October Bills/Credits only.
Bills is Pending with $0.00 estimated payable/tax and $1.77 applied credits,
implying about $1.77 pre-credit at displayed precision. Billing Home separately
shows $1.78 month-to-date and a $4.94 forecast; preserved the small discrepancy
instead of claiming exact gross precision or a final invoice. Expanded EC2
$1.61 (NAT/compute/EBS) and VPC $0.16 (IPv4/endpoint) are outside HireFlux's accepted
architecture and consistent with personal labs. Their continued live existence
was not checked. Shared service costs remain unallocated with inactive tags.

Root Credits exposes $119.99 nominal / $118.07 estimated remaining, unlike the
prior IAM zero view. However both $100 and $20 grant detail pages say Expired,
October 6, 2026. The section header still calls them Active credits (2), the
inactive tab has no rows, and application history is incomplete. No usable
promotional coverage or five-month runway is established. Root visibility solves
the permission problem; it does not resolve contradictory eligibility/history.

The visible bill remains behind new HireFlux usage (36 billed-view Lambda
requests versus 268 prior operational invocations; new hosting/API/table and
alarm/secret-storage lines absent). Thus it neither validates nor contradicts
the original monthly projections: $1.30–$2.30 idle, $1.60–$2.60 maintenance,
$3.20–$4.20 limited testing, before credits/tax. Standing costs and public/auto-build
exposure continue during the test pause. The filtered $10 budget still lacks
effective attribution/notifications based on the preserved October 19 evidence.

The owner then explicitly selected **"Accept cash-funded baseline; keep tests
paused."** Current outcome is **PASS WITH EXPLICIT QUALIFICATIONS for cash-funded
supervised staging**, assuming no usable promotional credit. This supersedes the
financial acceptance BLOCK through an explicit funding decision; credit eligibility,
history, delayed billing and prior technical limits remain qualifications. Recommend
keeping the accepted architecture/monitoring unchanged with manual cost supervision.
No test resumption or 4H start is implicit. See the
[updated Phase 4G handoff](phase4g-operations-reliability-cost-verification.md).

The owner signed out; observed the public AWS page's Sign in control and closed
the review tab. No root secrets/session data were requested or retained, no root
CLI/access key was created, and hireflux-operator was unchanged. No new application
requests, tests, resource/Billing/IAM changes, build, deploy, export, commit or push
occurred. Prior evidence/attempt ledgers remain preserved; local document and cost
view checks apply to this update.

## 2026-10-19 — Owner confirmed unverified financial baseline; billable 4G tests paused

The owner confirmed that Credits displays zero active/remaining/estimated credits
but the existing identity still cannot access Bills. October gross charges,
credits applied, the earlier ~$110 balance and any promotional expiry remain
**UNVERIFIED**. At the owner's explicit request, paused additional billable Phase
4G test activity until reconciliation through existing authorized owner access.
The unused 30-request allowance does not override this hold; no automatic resume
or Phase 4H start is authorized.

Used existing evidence only to identify continuing exposure: two secrets about
$0.80/month; 15 standard alarm-metric units $1.50/month list or expected $0.50
with ten qualifying shared free units; expected free qualifying dashboard; about
$0.0006/month retained S3 assets; small hosted/log/table storage; and possible
public traffic and future auto-build usage. The modeled standing baseline remains
about $1.30–$2.30 gross/month plus small storage/external usage, with no assumed
credit offset. Pausing tests does not shut down hosting or eliminate charges.

Updated the [Phase 4G handoff](phase4g-operations-reliability-cost-verification.md),
roadmap and local cost view. Preserved original receipts/final disposition and
recorded a separate owner-hold receipt/manifest. This follow-up made no AWS or
hosted requests, tests, deployments, pushes, IAM/Billing changes or resource
mutations. Only local documentation/evidence and TypeScript checks were run.

## 2026-10-19 — Phase 4G operations verified; cost/funding acceptance blocked

Under explicit 4G authorization and acceptance of the 4F limitations, revalidated
the temporary non-root identity, unchanged 22-resource CREATE_COMPLETE stack,
qualified Lambda settings/code, exact alarm/dashboard definitions, source trees
and successful Amplify job 2. Four sequential static GETs returned 200 with exact
accepted entry-file hashes. No backend API request, workspace, load test, build,
deployment, GitHub push, PAT, secret-value read or AWS setting change occurred.

Existing CloudWatch data showed 268 API requests/invocations, zero API 5xx and
Lambda errors/throttles, peak concurrency 4 of 5, API mean/max latency
151.87/5,771 ms and 268 API-log events. Table and three GSIs consumed 944 read /
5,234 write units. Sparse DynamoDB error/throttle series had no datapoints;
Lambda WARN/error delivery remains unverified. Amplify recorded 626 requests,
2,144,779 bytes and 298 4xx. A bounded existing-log sample included unrelated
technology/configuration probes; no entry-asset regression or 5xx was demonstrated.

Cost evidence exposed two important limits: Project/Environment billing tags are
Inactive, so the filtered $10 budget's $0 actual is not spend proof; Bills denies
this identity access, while Credits displays zero active/estimated remaining,
conflicting with the earlier ~$110 owner report. PAID/ACTIVE with $0 account-plan
credit remains the actual API result. A current owner-access gross/credit/baseline
check is pending. No Cost Explorer enablement, tag activation or permission change
was made. Current shared usage shows ample but delayed Lambda/log/KMS allowances.

Modeled gross monthly costs are about $1.30–$2.30 pure idle, $1.60–$2.60 mostly
idle with maintenance, and $3.20–$4.20 for 10–20 limited testers; plan $3–$5.
These are projections before credits/tax, not measured charges. Keep existing
logging/monitoring: 15 standard alarm-metric units cost $1.50 list or about $0.50
with ten qualifying shared free units, and the one dashboard qualifies for the
published allowance. No material cost problem justifies redesign. Retained S3
versions, secrets, logs, auto-build risks, manual thresholds and separately
authorized stop/deletion consequences are documented.

Disposition: **BLOCK on final cost/funding acceptance; technical operations passed
with explicit qualifications**. Natural expiry, physical TTL deletion, secret
failure, Lambda diagnostics, browser 409/network limits and the accepted Settings
defect remain accurately qualified. The original 4G/4H roadmap is preserved;
4H has not started. See the [complete Phase 4G handoff](phase4g-operations-reliability-cost-verification.md).
All 19 prior 4F evidence hashes remain unchanged. The redaction-aware local reader
correction and negative cases passed; no application source was changed.

## 2026-10-19 — Phase 4F hosted browser E2E passed with explicit qualifications

With fresh owner Bills/Credits/lab/supervision acceptance, verified unchanged
staging/Lambda and successful Amplify job 2 at `d3a8fb1`. Its existing 39-file
artifact passed the complete verifier; four actual hosted entry files matched
exact bytes, with correct HTTPS, security headers, SPA fallback, missing-asset 404
and allowed/rejected CORS. Local `2146fc3` is an unpushed documentation-only commit
with identical application/infra trees; backend remains qualified `6396f89`.

Used one newly authorized fictional workspace through the real hosted in-app
browser. Verified landing/deep-link guards, disabled preparation state, Home,
filters/search/empty states, visible sorting, 20-to-30-item unique pagination,
create/edit/applied transition/follow-up/next-step, note and interview workflows,
analytics/Search Health, Settings persistence, reload/history, responsive views,
keyboard/dialog focus, safe 404 recovery, reset cancellation and final exit.
Desktop 1280×900, tablet 768×1024 and mobile 390×844 had no page-wide horizontal
overflow in checked views. The extra application is archived, interview canceled,
note retained; the displayed workspace expiry is October 20 at 1:14 PM New York.
Final protected re-entry stayed anonymous. No token was copied or second workspace
issued; viewport overrides were reset and screenshots/evidence saved locally.

Found one nonblocking application defect: saving only default follow-up days
7→8 marks the unchanged automatic time zone manual. The value remains New York.
Source confirms the complete draft includes unchanged `time_zone`, and its update
hook treats that field as manual intent. Proposed a separately authorized partial
frontend update and focused regression/build/hosted requalification; no repair
was implemented. Reader projection/status assumptions, native date-input fill
behavior and one heading locator were corrected as tooling issues, with prior
stops preserved. No source, infrastructure, IAM, secret or deployment changed.

The bounded API log sample returned 191 events including 92 preflights, no 5xx
and no privacy findings; available console samples had no warnings/errors.
Pagination and missing browser network instrumentation limit attribution. Live
UI 409 handling, full cross-engine/accessibility coverage and all four inherited
Phase 4E limits remain unverified. Actual charges/credits were not measured;
manual thresholds and production findings remain open. No build, redeploy,
ledger reset, token creation, export, commit or push was performed.

Disposition: **PASS WITH EXPLICIT QUALIFICATIONS for supervised staging**.
See the [complete Phase 4F handoff and Phase 4G entry conditions](phase4f-hosted-browser-verification.md).
Phase 4G has not started; the original 4G/4H roadmap is unchanged.

## 2026-10-19 — Public HTTPS resolved; Phase 4E live backend passed with qualifications

Completed the bounded Phase 4D HTTPS diagnosis without changing the deployed
application: the old verifier incorrectly required the qualified root
`/theme-bootstrap.js` script to live under `/assets/`. A separate corrected reader
checked its exact qualified bytes; local positive/negative cases and seven live
HTTPS requests passed. Original STOP evidence and consumed deployment/build
ledgers remain preserved. This supersedes the HTTPS-blocked status in the earlier
October 19 entry below.

Under explicit Phase 4E authorization, refreshed the exact temporary non-root
identity, 22-resource inventory, all 40 configuration checks, matching live template
and healthy runtime. Seventy API requests plus two health requests verified real
authentication/isolation, signed issuance/cursors, idempotency, validation,
application/status/follow-up/note/interview behavior, optimistic conflicts,
archive/restore and required activity. Five strong projected DynamoDB queries
sampled 65 records with correct TTLs. Bounded API access logs correlated all 72
controlled requests without observed credentials or private test content.

The first test runner stopped on an invented ordinary-edit activity expectation;
source and strong persistence evidence confirmed correct application behavior.
Preserved that run and ledger, qualified a separate 48-request/256-assertion local
sequence with no AWS calls, then used exactly one additional owner-approved
fictional workspace. Its 48 live requests/263 assertions passed. The focused
Lambda/session/cursor suite passed 53 tests. Three total seeded workspaces expire
October 20; the original extra DRAFT remains, while the continuation's extra
application is archived, interview canceled and note API-deleted.

Disposition: **PASS WITH EXPLICIT QUALIFICATIONS for bounded supervised staging**.
Natural signed expiry, physical TTL deletion, live secret-unavailability failure
and Lambda log delivery at WARN remain unverified. No signing value was retrieved
by the operator; no application source, infrastructure, IAM, secret or monitoring change,
redeploy, requested rebuild, ledger reset, commit or push occurred in Phase 4E.

Lambda remains qualified `6396f89`; the separately observed docs-only main commit
`d3a8fb1` has identical backend/frontend/infra trees and automatically triggered
successful Amplify job 2. Actual billed spend/credits were not measured; accepted
manual thresholds and production findings remain open. Phase 4F has not started.
See the [complete Phase 4E result, limits and entry conditions](phase4e-live-backend-verification.md).

## 2026-10-19 — Staging infrastructure and initial build succeeded; HTTPS readiness stopped

Resumed the October 18 provider handoff after a fresh owner-controlled temporary
AWS login and refreshed cost/lab/supervision acceptance. Exact STS/profile/region,
qualified main `6396f89`, five CI jobs, official artifact, bootstrap/IAM, labs,
Lambda headroom and all three published asset versions passed fresh checks.
Independently reviewed the already-prepared 22-Add change set and executed it
once. CloudFormation and all 22 resources reached CREATE_COMPLETE with no failed
events. Forty configuration checks, five alarms, six dashboard widgets, USD10
budget and 18 actual resource-tag proofs passed. Bootstrap and published versions
were unchanged after deployment. AWS automatically created its standard API
Gateway service-linked role; its exact trust/managed policy was reviewed, resolving
the scoped inventory difference without a manual IAM change.

Corrected only separate ignored read-only verifier candidates for Amplify physical
ARNs, case-insensitive CORS header names and log ARN representations; frozen
originals and all API/security guards remained intact. Four positive/28 negative
offline cases passed. No deployable source, dependency or architecture changed.

One approved initial Amplify StartJob request created job 1. The launcher returned
STOP on a zero-padded job-ARN comparison; independent reads proved BUILD/DEPLOY/
VERIFY SUCCEED for the qualified revision. Its 39-file artifact passed verification
under managed Node 22.23.3. No second request was made. The bounded public HTTPS
reader then returned STOP; its exact failing assertion remains to be isolated.
Infrastructure/build success is not a complete Phase 4D readiness pass. No backend
invocation, demo/browser E2E, Phase 4E, further mutation or teardown followed.

See the [current outcome and precise resume boundary](phase4d-provider-recovery-outcome.md#october-19-staging-deployment-and-initial-build).
Source HEAD remains unchanged; these documentation updates are local and unpushed
to avoid triggering an unnecessary automatic build. Existing manual cost controls
remain in force; actual incremental spend and billing-tag coverage are unverified.

## 2026-10-16 — Provider recovery authorized; minimal budget correction qualified

Corrected only the Budgets metric to `UnblendedCost` and added a rendered
service-contract regression. Both environments and account-bound staging have
only that semantic change: IAM, conditions, tags, lifecycle and 22-resource
selection remain intact. Infra typecheck/122 tests/four real-artifact CLI tests,
schema parity and isolated synths passed. Corrected bound template SHA256 is
`106222638171615bfdedaa1e99f612381c6dfcc4c105ac22aec05a1f359aa21d`.
Canonical ZIP and manifest remain byte-identical locally.

Read-only GitHub metadata confirms HireFlux-only regional App authorization and
one finite classic token with only `admin:repo_hook`, marked Never used. The
owner can privately retrieve it. Prior 401 cause remains unresolved. A separate
hidden-input GitHub validator passed offline qualification; actual validation
and AWS acceptance are pending. No scope expansion or token replacement.

The owner authorized guarded ordinary deletion of only the failed stack, a fresh
reviewed CREATE attempt and initial build after all source/CI/security/cost gates.
No new mutation has occurred at this source checkpoint. Prior failures remain
preserved; Phase 4E remains deferred. See the
[provider recovery checkpoint](phase4d-provider-recovery-outcome.md).


## 2026-10-16 — Authorized executor recovery ran; provider failures rolled staging back

The owner authorized only `--require-approval never` on the existing secret-free
executor and one corrected use of the original change set. Removing those two
arguments reproduces the original helper hash; corrected SHA256 is
`847a728c57c075c020b42128f93e9a6e7bb0d633d86c05ca49e82035e96c838b`.
All fourteen existing groups and focused native non-TTY/approval/rollback/destroy
regressions passed. Hidden input, publisher, bridge/core, template/IAM/failure
policy and runtime remained unchanged. No new PAT, artifact rebuild or upload.

After owner AWS login renewal, fresh checks passed exact source `8f2e39b`, all
five CI jobs, original change-set/stack IDs, 22 Adds, roles/parameters/template,
blank email, zero resources and exact S3 versions/full-body hashes. Forty-one of
42 current configuration comparisons matched; the owner confirmed three new
personal-lab log groups and accepted the Billing baseline. The complete scoped
write-event metadata window was consistent with those labs/sign-in.

The single corrected invocation ran 05:30:48–05:33:58 UTC / 01:30:48–01:33:58 EDT.
It reached real provisioning, proving the CLI correction, but AWS Budgets rejected
the qualified `UNBLENDED_COST` metric (service accepts `UnblendedCost`) and Amplify
repository setup returned GitHub `401 Bad credentials`. The existing source/test
both repeat the invalid budget spelling. Token validity/cause was not inferred;
no token value was inspected, requested again or retrieved.

AWS-managed rollback reached ROLLBACK_COMPLETE; all eight attempted rows are
DELETE_COMPLETE. Final service reads confirm zero functions/apps/tables/secrets
(including planned deletion), staging alarms/dashboard/budget; no hosting/build.
Toolkit remains protected CREATE_COMPLETE/11/version32, concurrency1000/1000,
and the same two asset versions remain. The original change set is now absent;
failed stack metadata still has a masked PAT parameter. No manual deletion,
cleanup, retry, source fix, permission expansion or automatic credential action.

Verdict: **BLOCK — DEPLOYMENT INCOMPLETE OR UNSAFE**. The attempt is consumed.
Budget source/enum regression, fresh infra/source/CI/template qualification,
credential diagnosis and failed-stack lifecycle each need a reviewed separate
recovery decision before further mutation. See the
[actual recovery outcome](phase4d-recovery-outcome.md). Documentation remains
local/unpushed; no app verification or Phase 4E–4H work has started.

## 2026-10-15 — Phase 4D assets and CREATE review passed; execution blocked

The owner consolidated authorization for the qualified supervised deployment and
accepted the refreshed Bills/Credits/lab baseline and manual gross-spend controls.
Focused allowance/pricing review recommended retaining the existing monitoring:
likely USD0.50/month incremental CloudWatch alarms with shared allowance available,
USD1.50 without it; low-volume logs and the qualifying dashboard can fit published
allowances. No monitoring redesign or AWS Billing setting change was made.

Frozen source `8f2e39b` and all five exact-source jobs in CI run `38686294308`
remain qualified. One publisher invocation uploaded the canonical Linux ZIP and
secret-free template to the existing private toolkit bucket. Independent complete
readback verified both digests, sizes, version IDs, AWS-managed KMS encryption and
public blocking; later listing confirms exactly the same two versions. No repack,
dependency/source change or repeated upload occurred.

Corrected an owner-terminal shell launch before any helper invocation: Windows
PowerShell's Restricted policy blocked the launcher; installed PowerShell 7 ran
the same script without changing policy. The owner personally entered the PAT
through hidden input. Actual preparation ran once and returned review-only
success. Independent reviews verified exact template/role/parameters/tags and
22 expected Add actions, no replacements/imports/removals, with no SNS selection.
Actual change-set STANDARD/DisableRollback=false metadata and the executor's
omitted override were recorded under accepted normal AWS rollback behavior.

The single executor invocation at 15:15:26–15:15:41 UTC returned exit 1. Direct
subsequent reads show REVIEW_IN_PROGRESS, zero application resources and the same
CREATE_COMPLETE/AVAILABLE change set. Offline native reproduction proves a local
executor incompatibility: actual empty placeholder template yields a broadening
security diff, while default CDK approval cannot complete with all streams
redirected to DEVNULL. Original CLI stderr was intentionally discarded, so its
exact live error text is not claimed. No retry, helper patch, cleanup or deletion.

Verdict: **BLOCK — DEPLOYMENT INCOMPLETE OR UNSAFE**. Proposed-only recovery adds
`--require-approval never` to the independently reviewed secret-free executor,
then requalifies the helper/native approval path before separately authorized
one-attempt execution. No Lambda/Amplify/build/domain or live app monitoring
exists. Toolkit remains protected CREATE_COMPLETE/11 resources, quota1000/1000;
production/labs and GitHub repository access were not changed. Pattern screening
found no PAT; unnecessary AWS login-session tag identifiers were removed from one
ignored local receipt without changing AWS. See the
[actual outcome and recovery boundary](phase4d-deployment-outcome.md).

Documentation is updated locally only, after the blocked stopping point. No
commit/push or new build was triggered; source HEAD remains frozen. Phases 4E–4H,
actual cost-tag activation and inherited production findings remain outstanding.

## 2026-10-15 — Regional GitHub authorization verified; Phase 4C complete with conditions

Completed the paused preparation after the owner signed in to the connected
browser. AWS Amplify (us-east-1) was absent from installed Apps. Prepared exactly
Only select repositories → HireFlux and presented the actual permissions: write
amplify.yml, read code/metadata, read/write checks, pull requests and repository
hooks. The owner explicitly authorized that installation and completed GitHub's
Confirm access check. Saved installation settings verify the same three permission
groups and one selected repository, xiolest1/HireFlux. No other writable/private
repository selection, PAT creation, AWS app creation or build was performed.
GitHub's public-repository read-only caveat is recorded; installation does not
prove live Amplify clone, webhook delivery or build success.

The expired AWS session was renewed through owner browser authentication for
the same temporary hireflux-operator profile. Other profiles/shared credentials
were preserved. Fresh CLI and pinned-CDK live validation match the intended non-root
account/us-east-1, without static fallback or role assumption. Toolkit remains
protected CREATE_COMPLETE, 11 resources, version 32; Original template matches 4B.
Staging stack/Amplify apps remain absent, total/unreserved concurrency 1,000/1,000.
Cost-key lookup still succeeds with no Project/Environment keys; no activation,
Cost Explorer, plan, quota, IAM or application mutation occurred.

The future owner bridge passes fourteen grouped synthetic checks and independent
review, including native parameter serialization, same-token bounded retries,
existing-stack/no-import/mutation denial, TLS/CA/profile endpoint/credential guards,
NoEcho masking, paginated model-shaped change sets and raw publisher/executor
output suppression. No real token entry or live deployment mode was invoked.
Its limits and exact proposed 4D procedure remain explicit; no token in argv,
environment, context, files, logs or hosted artifacts is an accepted shortcut.

Preparation revision 7d1e81e passed all five exact-SHA jobs in run 38656976715.
Downloaded artifact 11936704057 matches its reported outer digest; inner ZIP and
manifest byte-equal the separately downloaded 4B artifact and canonical Linux
package. No runtime/infra/dependency/workflow/local-only-wrapper change or repack.
The completion documentation receives its own exact-revision CI before handoff.

Verdict: **PASS WITH DOCUMENTED PHASE 4D CONDITIONS — READY FOR SUPERVISED 4D**.
Owner creates the finite-expiry scoped PAT only in the separately authorized 4D
window, using the qualified bridge. After normal tagged resources appear, owner
separately approves two-key activation, waits for propagation and verifies billing
coverage in 4G. Blank email/manual monitoring, USD2 review/USD5 first-week gross
stop proposal and fresh Bills/lab baseline remain deployment-window duties.
The [deployment contract](phase4c-deployment-contract.md) includes the twenty-step
checklist; ignored local handoff records all 32 required evidence fields and actual
final HEAD/run/artifact. No application asset upload/deployment, production or lab
mutation; Phase 4D still requires separate explicit authorization.

## 2026-10-14 — Deployment inputs, artifact and cost readiness reviewed (Phase 4C)

Continued from final Phase 4B source `96ce9fc` and independently verified its
exact five-job green CI. Downloaded artifact 11910763095: outer digest, canonical
Linux inner bytes, adjacent manifest and all 3,756 member hashes/CRCs match.
No rebuild, Windows substitution or AWS upload. Fresh isolated staging/production
synths pass with zero network attempts; actual account-bound staging template is
byte-identical to accepted 4B. Existing 119 infra and eight frontend hosting
fixtures pass. Runtime/infra/dependencies/workflow/wrapper remain unchanged.

Read-only AWS confirms original native temporary identity/us-east-1, protected
CREATE_COMPLETE CDKToolkit with 11 resources/version 32, absent application and
Amplify apps, and 1,000 total/unreserved concurrency. API PAID/ACTIVE/zero
account-plan credits remains separate from private owner Billing evidence.
Project/Environment cost-allocation key lookup succeeded with an empty list;
no activation or Cost Explorer change. Documented post-4D appearance, separate
two-key activation approval, propagation, service coverage gaps and 4G review.

Verified actual three parameters, sole NoEcho PAT consumer, acyclic App/backend/
Branch wiring, monorepo build and exact USD10 Project AND Environment budget.
Blank OperationalAlertEmail selects 22 of 25 declarations, retains five alarms
and dashboard, omits SNS/subscribers and delivers no email. Whole-account manual
monitoring and proposed USD2 review/USD5 first-week stop remain required. Tags
materialize on 19 declarations/18 blank-selected resources; bootstrap is outside
the app filter. Hosted inputs/artifacts and actual billing remain live checks.

Regional GitHub App/PAT scope and credential-transfer review are documented in
the [Phase 4C deployment contract](phase4c-deployment-contract.md). The owner
confirmed GitHub sign-in in a session unavailable to the connected browser;
actual installation/access confirmation and separate authorization remain pending.
Real PAT creation is intentionally deferred to supervised 4D.
The implemented future owner-entry bridge passes fourteen synthetic native-CDK
transport/entry/failure/retry/mutation-guard groups and independent review. It
uses hidden input and an anonymous pipe, not token CLI arguments/files; real mode
was never invoked. Documented limits include trusted-host memory, lower-level
pinned exports and seven idempotent native transport attempts, not helper retries.
Disposition: **AWAITING OWNER AUTHORIZATION**. No AWS or GitHub authorization mutation, app build/
deployment, production or unrelated lab change. Final documentation checkpoint
receives its own exact-revision CI; actual delivery evidence remains local.

## 2026-10-14 — Standard bootstrap verified; qualified architecture preserved (Phase 4B)

Continued the existing recovery after the owner's AWS Support update. Temporary
`hireflux-operator` login had expired; browser reauthentication succeeded without
changing other profiles or the shared credentials file. Fresh CLI STS and native
pinned-CDK validation match the original non-root identity in explicit us-east-1,
with native login credentials and no static fallback. No authentication secrets
were saved in evidence.

Live Lambda settings and Service Quotas now report **1,000 total /1,000 unreserved**,
with zero functions. The original desired-1,001 request is **CASE_CLOSED**;
Support's reported approved 1,000 is independently applied. **L05 passes** for
the unchanged reservation of 5. No new quota request or reservation change.

The relevant inventory changed from the October 11 snapshot: a normal Service
Quotas service-linked role appeared with the authorized request, a later NAT
service role was added, two lab Lambda log groups remain, and a CloudTrail
source condition changed. No regional NAT gateway or Lambda function is present.
The owner confirmed expected lab changes and continued acceptance of the last
manual Billing baseline/personal-lab context. API plan remains PAID/ACTIVE with
USD 0 account-plan credits and no expiration field; owner promotional-credit
evidence remains distinct and private. No lab or Billing mutation occurred.

Before bootstrap, default toolkit names and export were absent, with no HireFlux collisions.
The current standard bootstrap template still selects 11 resources at version 32,
with the default qualifier, AdministratorAccess execution, same-account role
delegation, no external trust/customer key and explicit no-import behavior.
Operator simulation allows 27 reviewed actions but does not prove live creation.
The owner separately approved the exact administrative model and supervision/
stop/recovery duties. The first invocation from infra exited before a toolkit
existed. Offline analysis proved the pinned CLI loads the configured app without
required environment context even for an explicit AWS target. Inspected resources
and labs were unchanged; no automatic retry. The owner explicitly approved one
corrected attempt from the neutral repository root, with identical pinned flags,
template and privileges. No source or wrapper change.

Corrected execution succeeded: **CDKToolkit CREATE_COMPLETE**, termination
protection, exact 11 resources, semantically identical template and approval
parameters. Five trusts/managed-policy sets and four inline policies match; S3
private/TLS/public-block/versioning/AWS-managed KMS/lifecycle/empty assets, ECR
immutability/AES256/service policy/lifecycle/empty images and SSM **32** all pass.
Direct AWS status verified completion despite a local progress-output encoding
issue. Only expected toolkit additions; inspected labs unchanged and application
resources absent. All fourteen drafts remain inactive. Broad bootstrap authority
and existing operator AdministratorAccess are explicitly accepted, not isolation.

Accepted implementation HEAD is `0ef61b75e60def13db78bde17cbbb70d36981b08`;
all five accepted CI jobs are green and the artifact remains available. Full
Linux ZIP verification and fresh credential-isolated account-bound synth pass
without rebuilding/uploading the qualified artifact or changing implementation.
The [current recovery record](production-account-readiness.md#51-phase-4b-applied-quota-and-bootstrap-approval-checkpoint)
supersedes the prior pending-quota summary while preserving historical findings.
AWS Phase 4B exit conditions are satisfied; the reviewed documentation revision
receives its own exact-SHA CI qualification before final handoff. No app
deployment/upload, Phase 4C, production, account-plan, Organizations or new-account
action. Owner retains Billing follow-up and future separately authorized recovery.

## 2026-10-11 — Temporary login qualified; Lambda quota request pending (Phase 4B)

Continued recovery of the same blocked Phase 4B. The owner completed the approved
browser login/MFA using a new temporary `hireflux-operator` profile. CLI STS
matches the original non-root identity, every AWS call explicitly selects
us-east-1, and credential-source metadata reports native login. The existing
profile and shared credentials file were preserved. Pinned CDK also resolved
the profile and performed live read-only STS validation without exporting or
logging credentials.

Fresh GetAccountPlanState remains **PAID / ACTIVE**, with USD 0 account-plan
credits and no expiration field. The owner's separately reported promotional
credits, remaining benefit window and month-to-date Billing review satisfy the
basic baseline condition; financial details remain local. Cost Explorer was not
enabled or retried. Metadata still shows unrelated labs, no HireFlux collisions
or default bootstrap resources, and no external/federated trust among inspected
roles. The owner confirmed only personal labs and no important shared workloads.

The authorized Lambda request for 150 failed with IllegalArgumentException:
AWS requires a requested value greater than its default 1,000, despite this
account's applied quota of 10. The audit record confirms that rejection and no
request was created. After a separate direct owner approval, exactly one new
request for **1,001** was accepted. Its bounded follow-up is **CASE_OPENED**;
the normal AWS support case exists, but actual total/unreserved concurrency
remains **10/10**, below the required 105. Exact request/case IDs remain ignored
in `.tools/phase4b-recovery/handoff.md`; no duplicate or automatic retry occurred.

Reviewed standard version-32 CDKToolkit: 11 selected resources, same-account
role delegation, broad AdministratorAccess execution, no external trust or
customer-managed KMS key. Explicitly disabling existing-resource import avoids
the pinned CLI's default adoption behavior. Bootstrap remains unapproved and
unexecuted; the fourteen policy drafts remain inactive alternatives. Toolkit
storage/persistence and preliminary later staging costs are documented in the
[recovery record](production-account-readiness.md#50-phase-4b-recovery-temporary-login-and-quota-request).

HEAD and fresh GitHub main remain `0ef61b75e60def13db78bde17cbbb70d36981b08`,
with all five accepted CI jobs green. Full existing artifact verification and
credential-isolated account-bound staging synth preserve the exact Linux ZIP
and accepted template; no rebuild or upload. Documentation/status only changed;
no application, infra implementation, dependency, workflow or wrapper change.
Decision: **PHASE 4B — QUOTA REQUEST PENDING**. No bootstrap, app deployment,
Amplify authorization, production, account-plan, Organizations or account creation.
Phase 4C remains blocked.

## 2026-10-08 — Shared-account remediation design; Billing decision pending (Phase 4B)

Continued the blocked preflight under read-only/local-only authorization. Fresh
GetAccountPlanState returned **PAID / ACTIVE**, contradicting the owner's Free-
plan assumption. The owner explicitly requested preservation of the measured
result and continued mutation blocking while manually checking Billing. Private
credit/identity/usage receipts remain ignored. No upgrade or account change.

All fourteen requested service families returned metadata successfully, and
nineteen CloudFormation type schemas were read. These reads do not prove create
eligibility. The service review distinguishes documented both-plan catalog
support, pricing/credit offers, successful account reads and untested exact
creation features. No limited-signup list was treated as standalone entitlement.
Lambda remains total/unreserved **10/10**; its account-level quota is adjustable,
with no request history returned. A separately authorized request for total 150
is a conditional path; AWS approval is not established. A no-reservation staging
fallback is analyzed only as a proposal requiring renewed 3F/3G/4A qualification.

CLI 2.36.47, existing console login/MFA metadata and two allowed sign-in action
simulations support a browser-login plan. Pinned CDK contains native login-
session support. No authentication/profile/credential action occurred. Browser
login would retain the current administrator's authority; it is not privilege
separation by itself.

Added fourteen [local review policy drafts](proposals/phase4b-remediation/README.md)
for execution, boundaries, deployment, assets, generated-ID shells, optional SNS/
KMS and trust. Read-only custom-policy simulation evaluated 37 fixtures: 36
matched, while an owned-topic SNS cleanup positive returned deny and remains
open. Drafts intentionally do not permit account log-policy mutation or unknown
API/App destructive scope. Current generated role/names and default bootstrap
authority cannot use them unchanged; the 6,021-character boundary also requires
size review for any extension. No policy was installed, no source design was
implemented and no check was weakened.

Fresh GitHub main still matches **0ef61b75e60def13db78bde17cbbb70d36981b08**;
accepted run 37647631455 retains all five successful jobs. Linux artifact
11495790358 remains available and current member/input/source checks preserve
SHA `4fb0923cd4fb0e817c0a6b9ceb724218c6cbb4cfab0462fd6ccceec1ce8b75d3`.
No ZIP rebuild, Windows substitution or AWS upload. The thirteen-field handoff
and private receipts are saved locally under ignored `.tools/phase4b-remediation`;
the [canonical remediation record](production-account-readiness.md#49-phase-4b-shared-account-remediation-design-and-plan-discrepancy)
captures the decision without private resource identifiers.

Decision: **BLOCK PENDING AWS DECISION**. All three blockers have conditional
paths but remain open. Billing review is next; Cost Explorer activation, quota,
IAM, bootstrap, deployment and production actions remain separately unauthorized.
Only documentation/proposal artifacts changed; no runtime/infra source, lock,
workflow, .env.example or Diagrams change, and no commit/push during assessment.

## 2026-10-07 — Read-only AWS preflight; bootstrap blocked (Phase 4B)

Entered at clean, source-qualified main
`f86eeb78512e5191fa1b01d9ce3e6bd06aaf2467`, with the intended GitHub origin
and zero local/remote divergence. Used AWS CLI v2 2.36.47, repository-pinned
CDK CLI 2.1144.0 and aws-cdk-lib 2.272.0. STS authenticated a non-root IAM user
through an existing shared-credentials profile; no credentials were created,
rotated or persisted. The user positively identified the account as intended
staging but **shared**, requiring a separate deployment-permission review.

Completed targeted metadata reads in explicit us-east-1. CDKToolkit and
hireflux-staging are absent; the expected bootstrap bucket, ECR repository,
five roles and version parameter are also absent. Inspected resource names
show no HireFlux collisions. Unrelated names, caller identity and exact account
receipts remain ignored/local. No secret values were read. The current operator's
IAM simulation allowed all 31 reviewed actions; this neither grants permission
nor proves freedom from SCP/resource-policy constraints.

Found actual Lambda total/unreserved concurrency of **10/10**, with no functions
or code storage consumed. Reservation 5 requires at least 105 unreserved under
AWS's remaining-100 rule, so the qualified stack cannot be deployed as defined.
No concurrency, other workload reservation or quota was changed. Cost Explorer's
small month-to-date UnblendedCost query returned AccessDeniedException. Spending
is unknown, not zero; manual Billing review or an authorized read-only billing
identity is still required. No billing feature or permission was enabled.

Rendered and reviewed the pinned standard bootstrap offline with networking
blocked: template version 32, qualifier hnb659fds, 11 selected resources without
a customer-managed KMS key or external trusted account. Its standard
CloudFormation execution-role default is AdministratorAccess, which is broad
account deployment authority and is **not accepted for this shared account**.
No custom policy was invented and bootstrap was not attempted. The decision is
**BLOCK PHASE 4C**, with three blockers: shared-account permission design,
insufficient concurrency, and the unconfirmed account cost baseline.

Revalidated the actual run-72 Linux artifact, outer digest, all 3,756 member
hashes, 71 application sources, dependency lock and project input. Preserved the
qualified Linux ZIP/manifest in the ignored canonical artifact location; its
full SHA is `4fb0923cd4fb0e817c0a6b9ceb724218c6cbb4cfab0462fd6ccceec1ce8b75d3`.
The Windows compression variant is not a Phase 4D input. Account-bound offline
synth passed with 25 declarations, three parameters and zero outputs. The full
template comparison preserved policy, topology and conditional graphs apart
from expected account binding and qualified Linux asset identity. Required
bootstrap version is 6. No application asset was uploaded.

Fresh registry/audit checks retain the same one-high-package/three-advisory CDK
finding at the current pinned releases. Anonymous issuance cost amplification
also remains open. L02's identity/region evidence is captured; L03/L04/L05 are
blocked or partial, and L06–L20 remain pending. The
[complete preflight record](production-account-readiness.md#48-phase-4b-read-only-aws-preflight-and-blocked-bootstrap)
distinguishes this blocked attempt from successful bootstrap. Only documentation
changes; no app/infrastructure source, test, workflow, lock, .env.example or
Diagrams changes. No application deployment, Amplify authorization/PAT, OIDC,
tag activation, SNS/email setup, AWS resource mutation or production action.

## 2026-10-07 — Source checkpoint and remote CI qualification (Phase 4A)

Started with a clean main at `067ade6ee14cd3e0b6e72ae0542c80b55181a19e`
(`3G: Final Adversarial readiness review`). The accepted thirteen-file 3G change
was already committed and pushed before this task. Verified the intended
xiolest1/HireFlux origin, fetched normally and confirmed origin/main, local HEAD
and merge-base agree, with zero ahead/behind. No empty checkpoint was invented.

Inspected push run [37574880027](https://github.com/xiolest1/HireFlux/actions/runs/37574880027),
attempt 1, for that exact SHA. All five jobs succeeded: backend 3.13 and 3.14
each passed 422 tests; frontend passed 364 tests plus four header and four
negative-build fixtures; infrastructure passed 119 unit and four real-artifact
tests, both synths and fresh schema parity; Lambda built twice and passed the
isolated official-runtime probe with zero network attempts. Downloaded all four
artifacts, checked their contents, contracts, digests and approximately 90-day
retention. No private file or credential marker was found. Rulesets read empty;
branch-protection access was denied by the integration and Actions settings were
outside the connector's supported endpoints, so neither is claimed inspected.

Investigated a real ZIP hash discrepancy instead of treating green CI as proof
of byte equality. Post-3G Windows zlib-ng ZIP is `a7d89abc...` (26,646,194 bytes);
Linux CI ZIP is `4fb0923c...` (26,642,450). All 3,756 extracted files and manifest
inputs match; 629 members have different compressed lengths. Recompressing the
accepted members inside the pinned Lambda image using classic zlib 1.2.11
reproduces the exact remote hash. This explains the discrepancy and renews
ADR 0009's compression-toolchain evidence; it does not pretend the two raw hashes
are equal. Expanded bytes remain 57,541,431, with 31 distributions/71 sources.

Fresh locked local checks pass Ruff/format (111 files), Mypy (71 sources),
422 backend tests (121.81s), frontend lint/typecheck, 364 tests in 46 files
(76.51s), four header/four negative-build fixtures and a verified 39-file build.
Infra passes typecheck/build, 119 tests (18.47s), four real-CLI artifact tests
(25.83s), both actual synths and fresh schema parity. Both templates retain
25 declarations, three parameters, zero outputs, 22/25 conditional selection
and acyclic graphs; their local hashes match 3G. Rebuilt Lambda twice reproduces
the accepted Windows hash and passes the pinned official-runtime probe. Initial
Windows npm shim and sandbox temporary-file errors were resolved using the
already documented PowerShell script shell and authorized host execution; no
test, timeout, assertion or product policy changed.

Host-selected and exact Linux runtime audits each report 31 packages and zero
findings; frontend is clean. Infra still reports one high bundled brace-expansion
5.0.9 package with three advisories, at latest checked CDK library 2.272.0/CLI
2.1144.0. Remote CI has no infra-audit step; its green state does not clear this
finding. No lock, dependency override, audit suppression or workflow change.
The tracked-file scan reviewed 436 paths. Existing PDFs/PNG baselines and the
1,109,662-byte OG image are intentional; no new binary/large artifact is added.
Container /home paths and six historical external QA paths are explained;
all new documentation links are repository-relative. Local .env was excluded.

The [canonical 4A record](production-account-readiness.md#47-phase-4a-source-control-and-remote-ci-qualification)
qualifies the source with documented non-blocking conditions, closes L01 and
retains L02–L20 and all six production finding groups. This evidence is committed
separately; the final delivery requires the documentation HEAD's own green push
run because quality.yml has no documentation path filter. The final handoff
records that SHA/run without an endless self-referential documentation commit.
No AWS command/account interaction, bootstrap, deploy, upload, Amplify
authorization, PAT/email/credential creation, repository security-setting change,
force push or history rewrite occurred. Phase 4B remains a separate request;
production is untouched and not launch-ready.

## 2026-10-07 — Final combined AWS readiness review (Phase 3G)

Started on clean main at accepted Phase 3F commit `67b7843`. Reviewed the complete
staging/production templates, runtime/auth/data paths, artifact, frontend hosting,
IAM, secrets, lifecycle/replacements, operations, costs, supply chain and quality
workflow. Decision: **PASS WITH EXPLICIT PHASE 4 CONDITIONS**. Nothing is deployed;
production remains unavailable for accounts and is not launch-ready.

Found and fixed two concrete defects within 3G's limited correction authority.
The interview-label key query did not follow LastEvaluatedKey: a legitimate
continuation page produced a persistent 409 on rename. The existing integration
assertions now run with ordinary and forced continuation pages; the paginated
case failed before the fix and both pass afterward, including version changes,
stale conflict and workspace/nested label agreement. The adapter now collects
all strongly read keys before the existing atomic guarded transaction.

The prior configurable maximum of 96 interviews bounded only transaction actions
and could exceed DynamoDB's separate 4 MiB aggregate limit. The supported maximum
is now 25, keeping the product default unchanged and lower overrides valid.
Configuration tests reject 26/96 and accept default/25/1. Maximum-field canonical
mapping analysis gives interview/application/note upper estimates of
98,539/29,670/20,480 bytes. Twenty-five interviews plus a 64 KiB reserve for all
other items total 2,529,011 bytes and at most 29 durable actions. The old 96 setting
could exceed 8.79 MB of text alone. No data was reset or migrated; existing local
over-capacity overrides/data require deliberate operator handling.

Fresh final checks pass Ruff and format (111 files), Mypy (71 sources), all
422 backend tests (90.71s), frontend lint/typecheck and 364 tests in 46 files
(78.87s), deployment-style frontend build/verification (39 files), four header
fixtures and four build-negative fixtures. Infra locked install/typecheck/build,
all 119 tests (13.17s), both actual synths, four real-ZIP offline CLI tests
(37.15s) and fresh Python/CDK schema parity pass. Real CLI repeats both synths
twice, checks separate synthetic account bindings and rejects profiles/mutations
without network access. All expected 25 logical IDs remain unchanged; blank/
nonempty email selects 22/25 without dangling refs, and both full graphs are
acyclic with zero outputs. Existing warnings/notices are documented rather than
silenced; no policy/test was weakened.

Rebuilt the locked Python 3.14 x86_64 Lambda twice with identical bytes/manifests:
SHA-256 `a7d89abc928d7e87dc445df03da4d17811d013d3f193aa0e289478995ba7b72e`,
26,646,194 compressed bytes, 57,541,431 expanded bytes, 3,756 files, 31 runtime
distributions and 71 source inputs. It supersedes the historical 950c8d... ZIP.
The pinned official Linux Lambda image passes six native imports, read-only/
unprivileged packaging, cold/warm health/auth/CORS/safe-error/large-proxy tests,
two secret reads then warm reuse and zero network attempts. Actual guard probes
include quote/backslash/control/Unicode encoding and safe 413; no raw-body-only
fit assumption remains. All manifest member hashes and staged ZIP bytes match.

Measured one synthetic Moto demo seed, without AWS or load testing: 71 transaction,
2 PutItem, 134 GetItem and 9 Query attempts. The same idempotency key returns the
same credential without reseeding. These are attempted requests, not billed units
or a cloud throughput estimate. Anonymous fresh-key issuance still has no global/
per-IP cap. Existing quotas/rate/concurrency/TTL/budgets help but do not cap daily
spend; initial staging must be supervised with a human stop owner and account-wide
cost review. Caller request IDs also lack an explicit cross-service native-ID
bridge, and SDK calls can exceed soft work budgets; live diagnostics/timing
qualification remains required.

Fresh host-runtime and exact Linux-manifest pip-audit checks find zero known
vulnerabilities (31 packages each; Linux includes uvloop instead of colorama).
Frontend npm audit is clean. Infra audit remains one high vulnerable bundled
brace-expansion 5.0.9 package with three advisories. Registry recheck still reports
CDK library 2.272.0 / CLI 2.1144.0 as latest; no compatible bundle fix is available
there. The advisory remains open and scoped to tooling; no suppression, override,
patch or lock change. Scanned 436 tracked paths/text files for private config and
credential markers without printing real values; none found. This is not a claim
that regex can detect every possible secret.

The [complete A–AF handoff](production-account-readiness.md#46-phase-3g-final-synthesized-review-and-handoff)
records all 25 resources and their failure/cost purpose, full IAM/secret/parameter/
asset review, replacement/rollback rules, all 58 invariants and all 86 exit-gate
answers. There are zero open local pre-4 defects (two fixed), twenty pending live
qualification rows and six production finding groups. CI actions remain mutable
major tags and artifact retention inherits an uninspected repository policy;
remote CI was not executed. No AWS account lookup, bootstrap/deploy/upload,
GitHub authorization, Billing/tag change, SNS confirmation/delivery, custom domain,
production account, commit or push occurred. Public docs/registry reads, local
Docker/Moto checks and ignored generated artifacts are the only external/tool work.

Changed exactly four runtime/test files and nine documentation files. No frontend,
CDK source, workflow, lock, .env.example value or Diagrams artifact changed.
Updated the current roadmap/status/architecture and access-pattern cap; historical
phase snapshots remain explicitly historical. Local Markdown links/anchors and
git diff --check pass. Phase 4 is next only under separate authorization and its
live gates; Phase 5/6/7 remain deferred.

## 2026-10-06 — Operational logs, scaling and cost guardrails (Phase 3F)

Started from clean accepted Phase 3E commit 1e0184f. Added focused
OperationalLogs/OperationalGuardrails constructs and immutable environment
policy without changing application architecture or runtime source. Existing
thirteen topology resource IDs remain stable; each template now declares 25
resources and zero outputs. Blank alert email selects 22; nonempty email selects
25. AWS deployment, account lookups and later phases were not performed.

Separate STANDARD Lambda/API log groups retain 14 days in staging with
Delete/Delete and 30 days in production with Retain/Retain. Explicit Lambda JSON
logging uses application/system WARN: the installed Mangum version logs raw
request paths at INFO. Existing sanitized application/adapter error logging
remains unchanged; access logs use request ID and route key without raw paths,
IP/user agent, tokens, query strings or bodies. Scoped CreateLogStream and
PutLogEvents replace AWSLambdaBasicExecutionRole; no CreateLogGroup, custom
metric, SNS or billing permission enters the execution role.

The existing HTTP API default stage disables detailed metrics and applies
rate/burst 10/20 staging, 20/40 production. Lambda reservations are 5/10; quota
qualification remains Phase 4 and throttling is best-effort. Five native alarms
monitor Lambda Errors/Throttles, API 5xx and DynamoDB throttles/system errors,
using five-minute sums >=1 and notBreaching missing data. SystemErrors requires
2 of 3 windows; the rest 1 of 1. DynamoDB sums use TableName+Operation across
the six actual request operations, avoiding silently empty table-only metrics.
Partial batch throttles still require additional manual diagnostic metrics.
No routine validation/conditional-conflict alarm or custom collection was added.

One six-graph dashboard per environment contains 14 visible series / 24 native
metric inputs, all scoped locally. Optional NoEcho OperationalAlertEmail
conditions topic/subscription/topic policy and alarm/budget delivery; absent
email creates no SNS resource. Publishing is restricted to CloudWatch from this
account's five exact alarm ARNs. Email confirmation/delivery remains Phase 4.
Monthly COST/UNBLENDED_COST budgets are USD 10/30 with an explicit AND filter
for Project=HireFlux and Environment=selected. Actual >80%/>100% notifications
are optional. There is no BudgetsAction or spending cap. Billing-tag activation,
propagation and observed attribution are future gates; shared/untaggable charges
can be excluded and budget data is delayed. Pricing includes fifteen underlying
alarm metrics, not merely five alarm resources; no fixed/free monthly claim.

Validation: locked infra install, typecheck/build and all 119 unit tests pass
(14.08s final run). The four real-ZIP offline CLI tests pass (22.74s), including
both environments twice with identical template bytes, separate synthetic
account bindings, staged asset hashes and rejected mutation/profile commands.
Actual staging/production CLI synth passes with 25 resources and zero outputs;
fresh backend export and both schema-parity checks pass. Full inventory,
logging/privacy, alarm statistics/dimensions, dashboard statistics/scope and the
actual blank/nonempty notification conditions are tested. Existing IAM/CORS,
hosting graph, schema and protected production lifecycle assertions pass.

Backend Ruff check/format (111 files) and Mypy (71 sources) pass; focused Lambda
runtime and schema-export tests pass 47/47 in 1.35s, including sanitized errors,
secrets, cold/warm reuse and proxy bounds. The existing Starlette/httpx
deprecation warning remains. A local probe against installed Mangum confirms
INFO path emission, WARN suppression and the existing ERROR exception sanitizer;
AWS-managed JSON delivery remains a Phase 4 gate. Frontend hosting-header 4/4 and hosted-build
negative 4/4 pass. Backend/frontend runtime source and locks are unchanged;
full product suites and browser QA were not rerun for this infrastructure-only
change. Sandbox DNS blocked the first locked reinstall and sandbox temporary
lock-file rename blocked the first real-CLI tests; host reruns passed without
weakening tests/network blocking. The sandbox Python run stalled; its host
focused rerun passed. No product failure is masked as a passing sandbox run.

The verified ZIP SHA remains
950c8d1fbc3c4872dba29d6e4eddd3439f304509cbcd5b0ca370157cc15c4bcf
(26,646,067 compressed bytes; 57,540,712 expanded; 3,756 files). All 71 runtime
source inputs and lock/project hashes still match; no rebuild was required.
CDK library 2.272.0 / CLI 2.1144.0 remain latest at recheck, with one high bundled
brace-expansion 5.0.9 finding. Upstream brace-expansion fixes exist but no newer
compatible CDK release was available. No lock/override/patch/suppression change;
frontend audit reports zero vulnerabilities. This remains an open review item.

CI's existing infrastructure step now names the operational guards; npm test
automatically includes them. Existing read-only, artifact, synth and parity gates
remain; no deploy credentials/OIDC or account actions are added, and remote CI
was not run. Updated README, canonical architecture, architecture index,
environment guide, roadmap, infra guide, this devlog and readiness section 45;
added [ADR 0013](adr/0013-operational-guardrails.md) and the full 71-point handoff.
No real email, credentials or secret value was added. Phase 3G review is next,
with no local-definition blocker; Phase 4 operational qualification and Phase
5/6 authentication/hardening remain required. Nothing was committed or pushed.
Documentation checks: all 136 local links across the nine changed Markdown files
resolve and git diff --check passes. Exactly 22 reviewed files are changed;
generated evidence remains ignored.

## 2026-10-06 — Two-week development-log reconciliation

Reviewed the rolling two-week window from 2026-09-22 through 2026-10-06 against
all 11 commits in that interval, the current uncommitted Phase 3E changes, the
accepted Home implementation contract, ADRs, roadmap, and phase handoffs. Commit
dates below are repository author dates in America/New_York; the existing phase
entries retain their recorded work dates, which can precede the eventual commit.
This is a documentation backfill, not a new implementation or test run.

The review found missing dedicated entries for the September 25 Home redesign,
the October 5 Phase 1 readiness audit, and the October 6 dependency lock fixes.
Those entries are now included below with their evidence and validation limits.
The footer was also stale at Phase 3C and now identifies Phase 3F as next.
Existing detailed light-theme, landing, CI, Phase 2A/2B/2C, and Phase 3A–3E
entries are retained; rejected landing work remains explicitly superseded.

Coverage of the reviewed history:

- **September 25 — Home semantics and composition:** `4b99630` and `1ad1ccc`.
  Backend action corrections, the Home presentation model, date-led commitments,
  quieter reporting, disclosure/retrieval behavior, research/contract documents,
  focused tests and reviewed Home snapshots are recorded in the backfilled entry.
- **September 26 — Workspace light theme:** `b91bddd`. The existing detailed
  entry records scoped tokens, portal inheritance, contrast/keyboard/responsive
  checks, one corrected light snapshot, and the pre-existing focus limitation.
- **September 26 — Landing story restoration and closing boundary:** `fb629df`
  records the rejected natural-flow experiment and restoration; `18a1760`
  contains the subsequent shared animated workspace/Quiet Coda boundary. The
  existing entries distinguish the superseded experiment from the retained
  shared owner, geometry, reveal, restored-scroll, focus and fallback behavior.
- **September 29 — CI/OpenAPI and frontend dependency repair:** `533cee1`.
  The existing entry records the side-effect-free application factory, clean
  OpenAPI generation, separately named artifact steps, dependency refresh,
  supported-Python checks, and the exact historical validation results.
- **October 5–6 — Account-readiness and durable local foundation:** `c854e02`
  includes the Phase 1 audit and Phase 2A backend; `db7fa98` commits Phase 2B
  frontend sessions and Phase 2C manifest/ACTIVE guards/export/erasure work.
  Their work entries are dated October 5. See the detailed
  [Phase 1–2C readiness record](production-account-readiness.md).
- **October 6 — Dependency lock corrections:** `cd0995a`. The separate entry
  records the exact urllib3 and source-map-js version changes without inventing
  a standalone test/audit result for that commit.
- **October 6 — AWS definitions and packaging:** `f5be6f8` commits the Phase
  3A/3B/3C foundation together; `645e834` commits Phase 3D. The current Phase 3E
  hosting work remains uncommitted. Individual entries preserve each slice's
  artifact hashes, inventory, security boundary and validation scope; these
  infrastructure definitions have not been deployed.

Current cumulative state: local demo plus development-only durable workspaces;
strong durable manifest, guarded writes, bounded export and resumable erasure;
general frontend sessions with identity-generation fencing; deterministic
Lambda packaging; and separate staging/production browser-to-backend templates
with 13 resources and zero outputs each. Phase 3F controls, Phase 3G qualification,
AWS staging, Cognito accounts, production hardening and deployment remain future
work. The latest validation evidence remains the Phase 3E record below, not a
fresh suite run during this documentation review. The open CDK bundled dependency
advisory and historical UI limitations are not silently marked resolved.

Documentation checks passed: every reviewed commit is referenced, all 19 local
Markdown links resolve, existing committed historical entries are unchanged,
and `git diff --check` is clean. Only this development log was edited for the
reconciliation; prior uncommitted Phase 3E changes were preserved.

## 2026-10-06 — Static Amplify hosting and exact origin wiring (Phase 3E)

Started from clean accepted commit 645e834 (Phase 3D). Verified the local origin
remote as https://github.com/xiolest1/HireFlux.git; source config explicitly uses
the equivalent canonical URL without .git. No branch/profile/machine inference.
AWS documentation was checked for static App/Branch properties, GitHub connection,
monorepo build/header syntax, default-domain URL shape, SPA rewrites and Node
selection. No AWS/GitHub account lookup, authorization or mutation occurred.

Added focused FrontendHosting CfnApp/CfnBranch composition. Each stack owns a
static WEB app and one main branch. Staging BETA auto-builds; production
PRODUCTION does not. No service/compute role, backend, previews or auto-branches.
App names use the existing environment naming helper; hosting is replaceable
Delete/Delete while protected production table/secret lifecycle is unchanged.
The NoEcho/no-default AmplifyGitHubAccessToken parameter is referenced only by
App.AccessToken; no value is supplied, synthesized or added to build inputs.

App's static monorepo root is frontend; the appRoot build selects Node 22,
npm ci and npm run build, publishing dist/** only. Branch receives same-stack
VITE_API_BASE_URL, demo workspace mode and token-derived VITE_PUBLIC_SITE_URL.
Production's existing demo build adapter does not supply production auth.
Configured main + App.DefaultDomain produces the exact single CORS origin for
gateway/Lambda. App has no backend references, backend has no Branch references,
Branch references App/API. Tests traverse all references/DependsOn and inject
both known cycle regressions. No sentinel, lookup or manual URL copying remains.

Preserved the existing monorepo customHttp.yml authority and security headers.
CSP now permits self plus the narrow us-east-1 execute-api HTTPS source because
an exact API-ID App header dependency would conflict with App-derived CORS.
No other directive weakens. The aligned template/helper is static rather than
environment-rendered; YAML validation rejects wrong roots, duplicate/weakened
headers and broad CSP. Already locked js-yaml 4.3.2 is promoted to direct dev
tooling; proof confirms all other lock metadata/package resolutions unchanged.
Added 200 SPA regex/static-extension tests and a hosted-build verifier with
negative fixtures; Vite source-map default and all frontend runtime/session code
remain unchanged. No backend runtime/source/lock input changed or ZIP rebuild.

Validation: frontend locked install, lint and types pass; full final Vitest
46 files / 364 tests pass (72.43s) with two workers and unchanged timeouts.
Initial fully parallel local run under concurrent validation had five failures;
four were timeouts. Final limited-worker full run passes, with the existing jsdom
navigation diagnostic. Hosting-header 4/4 and hosted-build negative 4/4 pass.
Synthetic deployment-style npm build passes; 39 files contain expected public
API/site URLs, no private/local endpoints/placeholders or source maps. Local
headless Chromium QA at 390/1280px with actual hosted headers and rewrite passes
deep-link redirect, SPA 200, missing JS 404, regional API fetch and CSP denial of
unrelated HTTPS. Zero page errors/unexpected external requests. No full visual
snapshot/Playwright suite or live Amplify smoke run; UI/session source unchanged.

Backend Ruff/format (111 files), strict Mypy (71 runtime files) and full pytest
419 pass (140.41s, existing Starlette/httpx warning). Infra typecheck/build pass;
99/99 offline unit tests pass (13.296s), real artifact CLI 4/4 (25.232s), both
documented synths and fresh Python/CDK parity pass. Actual templates each have
13 reviewed resources, zero outputs, GitHub input and BootstrapVersion parameters.
Credential/sentinel/prohibited-resource scans and YAML/CI layout review pass.
Original table/backend logical IDs/security and same artifact are preserved:
950c8d1fbc3c4872dba29d6e4eddd3439f304509cbcd5b0ca370157cc15c4bcf;
26,646,067 compressed / 57,540,712 expanded bytes / 3,756 files.

Frontend audit reports zero vulnerabilities. CDK remains library 2.272.0 / CLI
2.1144.0 (latest verified) with one high bundled brace-expansion 5.0.9 finding;
no safe compatible upstream fix, override, patch or suppression. Advisory remains
an open qualification follow-up, not a blocker to local Phase 3F definitions.
CI preserves all gates and adds synthetic public frontend build variables plus
header/build checks and artifact scanning; no credential/deploy/OIDC step.
Windows npm executable scripts used --script-shell pwsh for the ampersand path;
no persisted npm setting changed. Generated validation evidence remains ignored.

Updated README/canonical architecture/frontend/infra/environment/roadmap guides,
ADR 0012, dev log and complete 68-point section 44 handoff. Recorded Phase 4
account/bootstrap/GitHub prerequisites and live staging smoke gates without
performing them. No Phase 3F/3G/4/5/6 implementation, AWS deployment, credential,
commit or push. Phase 3F is next; production remains non-launch-ready.

## 2026-10-06 — Backend AWS request-path definition (Phase 3D)

Started from a clean worktree and preserved the accepted Phase 3A/3B/3C
foundations. Audited all current DynamoDB calls before granting permissions.
The new BackendApi construct binds the separately built, manifest/source-verified
ZIP to one Python 3.14/x86_64 Lambda, with 1024 MB/15 seconds, an explicit role,
two generated signing secrets, and HTTP API default route/stage with explicit
payload 2.0/20-second integration. Both environments synthesize 11 resources and
zero outputs. The original WorkspaceTable68AC2584 identity/schema is unchanged.

The role grants only exact table item/transaction actions, Query on the table
and GSI1/GSI2/GSI3, and GetSecretValue on the two generated secret references.
No Scan/admin/wildcard application grants are present. Basic Lambda logging is
the sole managed policy; explicit retention/alarms/concurrency remain Phase 3F.
Signing values resolve once at cold start with bounded SDK retries/timeouts and
sanitized failures. Warm invocations reuse them; no plaintext enters environment
variables or CloudFormation. Staging uses demo with Delete secret lifecycle;
production uses unavailable cognito with Retain. Shared frozen CORS policy uses
only per-environment .invalid origins; Phase 3E must replace them centrally.

Found and fixed a concrete synchronous transport issue: a 4,000,000-byte JSON
body can exceed Lambda's 6 MiB response limit when nested proxy JSON escapes
quotes/backslashes. The Lambda-only adapter measures the full envelope, switches
to base64 when necessary, and otherwise returns a safe 413. Gateway decoding
preserves response bytes. Existing local ASGI behavior/public export budgets,
frontend code, business policy, ownership and table data are unchanged.

Two clean builds match: SHA-256
950c8d1fbc3c4872dba29d6e4eddd3439f304509cbcd5b0ca370157cc15c4bcf;
26,646,067 compressed bytes; 57,540,712 expanded bytes; 3,756 files and 31
production distributions. The official pinned Linux Lambda image passes native
imports, cold/warm payload-v2 cases, two cold secret reads/warm reuse, large JSON,
sanitized errors and invalid configuration with zero network attempts.

Validation: Ruff/format pass (111 files); strict Mypy passes (71 runtime files);
full backend 419 tests pass (65.58s, existing Starlette/httpx warning); uv lock
and installed dependency checks pass. Infra typecheck/build pass; final unit
suite 84/84 passes (6.113s); real artifact offline CLI suite 4/4 passes (22.814s),
including deterministic repeated synthesis and staged ZIP identity. Both actual
synth commands and fresh Python/CDK schema parity pass. The ZIP's 31 locked
dependencies pass pip-audit with no known vulnerabilities. Frontend is unchanged.
CI now builds/validates the ZIP before infra synthesis and downloads the backend
schema export for parity; remote CI has not run in this session.

Rechecked current CDK library 2.272.0/CLI 2.1144.0: the bundled brace-expansion
5.0.9 advisory remains one high npm finding, with three reported advisories.
No newer compatible upstream release, override, patch or suppression is used.
The fixed ZIP asset accepts no user-controlled glob; this does not make the CDK
audit clean. Windows sandbox temp-file restrictions were resolved by running
the same local checks on the host, with credential isolation/network blocking
retained for synthesis. No AWS lookup/bootstrap/upload/mutation/deployment,
credential use, commit or push occurred. Phase 3E is next; the advisory is an
open qualification follow-up, not a blocker to local hosting definition work.

Updated canonical architecture, README/backend/infra guides, environment/roadmap
docs, ADR 0011 and the complete 69-point section 43 handoff. Earlier dev-log
entries remain historical snapshots.

## 2026-10-06 — DynamoDB cloud definition and schema parity (Phase 3C)

Preserved the accepted dirty Phase 3A/3B baseline and inventoried the running
backend schema before implementation: PK/SK and all six GSI key attributes are
strings; GSI1/GSI2/GSI3 use ALL projection; TTL is numeric epoch-seconds
expires_at; local billing is PAY_PER_REQUEST. GSI1 also serves opportunity context
as well as non-archived applications and owner interviews; canonical architecture
wording now includes that existing access pattern. No schema/query redesign occurred.

The shared stack now creates one mature single-region Table L2 as WorkspaceTable,
exposes readonly workspaceTable and leaves physical naming generated. Its pinned
logical ID is WorkspaceTable68AC2584 in both separate environment stacks. Both
use the exact eight key attributes, three GSIs, on-demand billing, STANDARD,
expires_at TTL and AWS-owned encryption. CDK emits SSEEnabled false for AWS-owned
encryption; this does not disable encryption at rest. No stream, replica, custom
resource, seed, resource policy, KMS key, application IAM grant or compute is added.

Environment data policy is frozen and validated: staging PITR/deletion protection
off with Delete removal/replacement; production both on with Retain removal and
replacement. Tests protect logical/construct identity, generated naming, correct
tags, table ownership/isolation and the complete one-resource/zero-output inventory.
Key/path/name/index evolution is explicitly a future migration/replacement review.

A new operator helper exports the actual unchanged Python initializer and TTL
constant. The explicit parity command compares each synthesized schema's keys,
types, index names/keys/projections, INCLUDE attributes, TTL and billing. It
normalizes ordering and excludes lifecycle-only differences. Mutation tests detect
renaming/type changes, missing/extra/duplicate indexes, projection changes,
INCLUDE attr loss, TTL aliases/disablement and extra attributes/LSIs. CLI runs
under network blocking and records even caught attempts. Ordinary CDK synth/tests
do not need Python, a schema export, Docker or the Lambda ZIP.

Validation: Node 22.20; infra typecheck/build pass; all 60 tests pass (29.481s),
including existing credential-isolated/offline repeatability and account binding
tests. Both synth commands and the fresh backend/CDK parity command pass; manually
inspected templates each contain only WorkspaceTable68AC2584 AWS::DynamoDB::Table
and zero outputs. No empty-resource warning remains. Bootstrap metadata is still
a future prerequisite, not an AWS lookup. The preflight audit still reports the
one high bundled brace-expansion finding; no newer CDK library/CLI was available,
no override/manual patch/suppression was added and no clean audit is claimed.

Python 3.14.7 Ruff/format and strict Mypy pass (110 files / 70 runtime source
files). Focused export/initializer, demo TTL, durable bootstrap/manifest/erasure
regressions pass 85 tests (56.41s), with the existing Starlette/httpx warning.
The tightened exporter proof also passes with SDK/network calls blocked. Runtime
source is unchanged, so the full product suite and Lambda rebuild were not needed.
Hash comparison confirms all 70 runtime files, both dependency locks and the
accepted Phase 3B ZIP remain byte-identical. No frontend or browser change occurred.

CI adds the fresh export and parity step to the locked backend Python 3.14 job,
with Node 22 and the locked infra graph. Existing standalone infra and Lambda
packaging jobs remain independent; permissions stay read-only, with no AWS
credentials, OIDC or deployment commands. Generated schema evidence stays ignored.
Updated current architecture, guides, environments, roadmap, readiness and
[ADR 0010](adr/0010-dynamodb-cloud-lifecycle.md). Production PITR historical
retention/privacy is explicitly separate from live erasure and remains Phase 6
hardening (retention, restore, tombstones and reconciliation).

No AWS lookup/mutation/deployment, local table/data operation, Lambda/IAM/API/
secret resource, artifact rebuild, commit or push occurred. Phase 3D is next,
not started. See [section 42](production-account-readiness.md#42-phase-3c-implementation-and-handoff).

## 2026-10-06 — Lambda runtime and deterministic backend artifact (Phase 3B)

Added `hireflux_backend.lambda_handler.handler` around the existing factory,
with one app/SDK client reused across warm requests and explicit Mangum lifespan
off. No startup/shutdown hooks exist. Environment-only Lambda configuration
requires the deployment inputs, ignores `.env`, rejects local auth/custom SDK
endpoints and sanitizes configuration errors. Mangum 0.21 initializes Python
3.14's event loop itself. A focused filter removes its duplicate internal
exception traceback after FastAPI sends the safe 500 response.

Selected Python 3.14, standard CPython, Linux x86_64 on AL2023/glibc 2.34.
The backend builder exports the unchanged uv lock's production graph, installs
hash-verified Linux wheels with pinned uv 0.12.5 and no source builds, and bundles
31 distributions including locked boto3/botocore. Sorted POSIX paths, fixed
timestamps/modes, LF project source, retained relative package metadata and
fixed compression give identical ZIP hashes/inventories across two clean builds.
The ZIP and per-file manifest are ignored local evidence, not a CDK asset.

Final ZIP: SHA-256
`e60378e34385cbd52f81baa9767b1b9e6d64610c1697bbed7cae87847fe8a4d9`,
26,643,818 compressed bytes; 57,534,564 expanded bytes; 3,755 files.
This is 25.410/54.869 MiB against project 40/200 MiB budgets and AWS 50/250 MiB
ZIP/expanded limits. The builder rejects prohibited files, foreign native
binaries, symlinks and staging escapes. Private configured-value/host-path scan
passed without printing values. No source tests, tooling, `.env` or credentials
are bundled; SDK documentation helper subpackages remain required runtime code.

The digest-pinned official Lambda Python 3.14 image (Python 3.14.8) passed all
six native imports and real cold/warm health 200, missing-route 404, missing-demo
401, CORS, query/header, base64/cookie/CSV transport, unsupported event and safe
500/logging cases. The non-root process runs with a read-only root/package,
no capabilities, no network, no site-packages or checkout fallback, and zero
recorded network attempts. Docker's default noexec tmpfs initially prevented
native mappings; only the ephemeral extraction mount permits execution, while
the package is read-only. Docker is local verification equipment, not the
deployment package type. Normal unit/API tests continue to use Moto without Docker.

Python 3.14.7 validation passed Ruff, format and strict Mypy (70 source files).
The final full suite passed 389 tests in 70.12s, including 31 new Lambda and
packaging cases; results are recorded in readiness section 41. Focused
Lambda/packaging tests pass 31 cases. Lock check/pip check passed; ignored OpenAPI
and CycloneDX evidence regenerated. Pip-audit 2.10.1 found zero known
vulnerabilities across all 31 actual runtime distributions, including Linux-only
uvloop. The existing Starlette/httpx test-client deprecation warning remains.

Pre-implementation CDK advisory recheck found no newer library/CLI and the same
bundled brace-expansion vulnerability. It is accurately carried forward:
Python packaging does not invoke CDK or bundle its Node graph. Infra typecheck,
build, 37 tests (19.668s), and both synths pass; inspected templates still contain
zero resources/outputs. CI now tests backend Python 3.13/3.14 and adds a separate
local two-build/isolated-artifact job with read-only permissions and no AWS
credentials. YAML/phase-boundary checks passed. Frontend/runtime graphs and
browser behavior were unchanged; no browser or frontend rerun was needed.

See [backend guide](../backend/README.md),
[ADR 0009](adr/0009-lambda-runtime-and-deterministic-packaging.md), and
[section 41](production-account-readiness.md#41-phase-3b-implementation-and-handoff).
The prior dirty Phase 3A baseline is preserved. No AWS mutation, infrastructure
resource/asset, deployment, commit or push occurred. Phase 3C is next, not started.

## 2026-10-06 — CDK project and environment foundation (Phase 3A)

Added the independent `infra/` TypeScript CDK v2 package on the clean accepted
Phase 2 baseline. One shared empty stack receives immutable, validated staging
or production configuration, distinct stack names/namespaces, common tags, the
existing `us-east-1` region, and optional separate account context. Generic entry
has no default/aliases. Naming helpers enforce a conservative project convention;
future resource construct IDs remain stable semantic identifiers.

Pinned CDK library 2.272.0, CLI 2.1144.0, constructs 10.8.1, TypeScript 5.9.3,
and Node types 24.10.1 with a lockfile. Node's built-in runner and CDK assertions
keep the toolchain small. Scripts invoke TypeScript through Node because Windows
npm shims mishandled the ampersand in this repository path. The CLI wrapper
isolates credentials/profiles, sets the canonical region, disables telemetry,
notices and lookups, and allows only local synth/list/version commands.

Validation: normal and cached/offline lockfile installation passed; typecheck and
build passed; 37 tests passed (21.344s). Network-blocked CLI tests synthesize each
environment twice with identical template bytes and also exercise distinct explicit
account bindings. An early test detected CDK probing IMDS for region despite the
SDK credential-chain switch; explicitly supplying the canonical region removed
all recorded network attempts. Sandbox temporary lock-file renames required host
test execution; assertions were preserved.

Both documented synth commands passed. Inspected templates have zero resources
and outputs, environment metadata, and only default CDK BootstrapVersion parameter/
CheckBootstrapVersion rule. Empty-template warnings are expected. The quality
workflow now adds a credential-free infra job; YAML/command/permission checks
passed. Generated assemblies/build/modules are ignored. Product source, .env,
.env.example, and Diagrams are unchanged; product suites were not rerun for this
isolated package/documentation change. Final diff whitespace checks passed.

Npm audit reports one high-severity vulnerable bundled dependency (brace-expansion
5.0.9 under CDK). Automatic fix and an override cannot replace it; no ineffective
override or manual dependency patch is retained. This open toolchain finding must
be rechecked before 3B asset packaging. No audit pass is claimed. No AWS resources,
bootstrap, deploy/destroy, credentials, commit, or push were added/performed.

See [infra guide](../infra/README.md),
[ADR 0008](adr/0008-aws-cdk-environment-foundation.md), and
[section 40](production-account-readiness.md#40-phase-3a-implementation-and-handoff).
Phase 3B was the next slice; its subsequent implementation is recorded above.

## 2026-10-06 — Backend and frontend dependency lock corrections (backfilled)

Commit `cd0995a` (`Dependency-audit issue fixed`) updates exactly two locked
packages: backend urllib3 from 2.7.0 to 2.8.0, and frontend source-map-js from
1.2.1 to 1.2.2. Their distribution URLs and integrity hashes were updated with
the versions. Dependency manifests, application behavior, tests, audit thresholds
and CI policy were not changed by that commit.

This entry is reconstructed from the committed lockfile diff. That diff does
not establish an independent test run, audit output, or advisory identifier;
none is invented here. Later Phase 3B/3D/3E entries record the actual locked
installation, runtime artifact and dependency-audit checks performed against
the updated graph. The separate CDK bundled brace-expansion advisory introduced
with the infrastructure toolchain remains open in the latest Phase 3E record.

## 2026-10-05 — Durable workspace safety foundation (Phase 2C)

Layered the final local architecture phase on the accepted uncommitted Phase
2A/2B baseline. Added minimal strong durable APPLICATION_REF inventory, explicit
manifest completeness, and confirmed local backfill using lifetime quota evidence
plus strong canonical/ref verification. Archive/status/restore retain references.
Backfill is non-destructive/idempotent and cannot complete on lagged, orphaned,
temporary, incompatible, or concurrently changed evidence. Normal local data was
not reset or migrated automatically.

Durable states now include DELETING/DELETED. Every distinct ordinary write path
atomically checks ACTIVE/provenance/schema/no TTL with its canonical/version,
activity, quota, counter, and projection writes. Single-item settings/application
edits now transact. The local reconciliation path also excludes frozen owners.
The interview maximum is 96 to keep worst-case label synchronization within 100
transaction items; its default remains 25.

Authenticated durable DELETE /me and POST /me/deletion/retry freeze and process
bounded erasure; GET /me/deletion reports safe state/timestamps/retryable failure.
Strong owner/ref/application queries erase entire partitions, including unknown
owned records, with bounded UnprocessedItems retries. References disappear only
after strong empty-partition proof. Owner data is erased before a minimal non-TTL
DELETED tombstone remains. Bootstrap cannot resurrect a frozen/deleted subject.
There is no destructive product UI, provider deletion, recent-auth simulation,
worker, request-path Scan, or TTL-based erasure guarantee.

Full JSON export uses the complete strong manifest and incrementally enforces
record, actual public-record UTF-8 byte, and injectable monotonic-work limits.
Exact final JSON bytes/time are checked before delivery, including derived
interview guidance. Existing application/child record-count semantics and CSV
formula neutralization/status-index discovery remain. Exports are current copies,
not transactional snapshots; oversized work returns an explicit 413 error.

Validation: Python 3.14.7 with locked dependencies; Ruff/format/mypy and 358 backend
tests passed (46 new parameterized cases). Frontend lint/typecheck/build and all
364 tests in 46 files passed, preserving the 42 Phase 2B session tests. Hosting
headers passed 3/3. Production demo Playwright passed 12/12; unchanged durable
browser smoke passed 1/1 (18.8s), including responsive/axe checks and persisted
application/note/interview/preferences across refresh, leave, and reactivation.
Sandbox socket/cache restrictions required host validation. A loaded parallel
frontend run and first browser empty-state wait timed out; lower-concurrency and
sequential reruns passed without changing assertions or product code.

Real DynamoDB Local smoke used only disposable HireFluxPhase2C-7a284d96285e.
Paused-after-preflight application creation and settings writes were released
after committed freeze and failed without any data/counter/ref change. Committed
applications were strongly discovered and erased. Mixed active/archived data,
notes/interviews/activity/context/counters, unknown child/owner records, and
preferences were covered. Non-destructive backfill passed twice; full strong
export passed; erasure needed ten bounded calls and left only the tombstone.
Temporary resources were cleaned up; normal local data and user services were
preserved. No commit/push/deployment occurred.

See [ADR 0007](adr/0007-durable-workspace-manifest-and-erasure.md) and
[section 39 handoff](production-account-readiness.md#39-phase-2c-implementation-and-handoff).
Phase 2 is complete. Phase 3 is CDK TypeScript definitions/synth/tests only;
it has not started. Provider-backed authentication/deletion and production
retention/backup policy remain Phase 5/6 work.

## 2026-10-05 — General frontend workspace sessions (Phase 2B)

Completed the shared workspace-session boundary on the existing Phase 2A backend
contract. The discriminated controller/provider orchestrates initialization,
activation/bootstrap, ready, reset switching, expiry/invalidation, anonymous,
and safe stable errors. Adapter-specific demo storage, expiry/events, provisioning,
and durable local behavior remain separate from ordinary product pages.

Development can pair `VITE_WORKSPACE_MODE=local` with `AUTH_MODE=local` to open
an empty durable workspace, with no browser-selected owner or fabricated bearer.
Bootstrap is Zod-validated before protected pages mount, and seeds current
profile/settings caches. Refresh and reactivation preserve saved data/settings;
intentional leave stores only a tab-local boolean. Production local mode fails
closed with disabled activation. This is fixed local backend access, not login,
real sign-out, Cognito, or production account readiness.

Each transition advances an immutable generation before cancelling/clearing old
queries and mutations. Fresh clients and remounted workspace observers prevent
cross-identity placeholder data. Request/body/download checks, scoped mutations,
callbacks, continuations, 401s, navigation, toasts, and theme rollback reject
stale work. Reset preserves its confirmation/retry intent and restores a previous
workspace only while still valid. Voluntary leave confirms registered dirty
forms; forced expiry clears protected content despite navigation blockers.

Durable preferences remain server-authoritative, including UTC/default values.
Demo-only detection/simulations stay temporary-only. Central identity UI cleanup
retains harmless device preferences. Layout, Settings, and Landing show truthful
lifetime differences; durable local Settings exposes the existing JSON export.
No backend contract, dependency, CSP, diagram, or AWS change was needed.

Validation: frontend lint/typecheck/production build; 46 Vitest files/364 tests
including 42 new session tests; hosting headers 3/3; production-demo Playwright
workspace/theme suite 12/12; real durable local smoke 1/1. Python 3.14.7 backend
Ruff, formatting (93 files), mypy (63 source files), and all 312 tests passed,
with the existing Starlette/httpx deprecation warning. Deliberately configured
production local mode was checked in Chromium: disabled activation, no protected
content, zero API requests, and no forbidden bundled authority/credential markers.

The full-stack smoke used a new disposable DynamoDB Local table and separate
backend/Vite ports. It verified empty bootstrap, application/note/interview
creation, Asia/Tokyo/LIGHT preferences through refresh, leave cleanup, and
reactivation with preserved data. Settings passed responsive overflow checks at
1280/768/390/320px and axe accessibility. Smoke selectors were corrected to match
the existing UI; a transient concurrent browser network-resource error cleared
on a sequential rerun. Temporary resources were removed; HireFluxLocal was not
reset. Existing dirty documentation was preserved. No commit or push was made.

See [ADR 0006](adr/0006-frontend-workspace-session-boundary.md) and the exact
[Phase 2B handoff](production-account-readiness.md#38-phase-2b-implementation-and-handoff).
Phase 2C is next: deletion state, strong application manifest, write guards, and
export safety. CDK/AWS and real authentication remain later phases. Stop after 2B.

## 2026-10-05 — Durable backend identity and empty workspace bootstrap (Phase 2A)

Completed the local backend foundation identified by the Phase 1 readiness audit.
The verified principal now contains owner, role, identity kind, and explicit
`data_expires_at`; name/email come from separate trusted profile attributes.
Demo identities require data expiry, durable identities forbid it, and demo
classification is derived from kind. Authentication modes and local deployment
guards remain unchanged. No Cognito authentication or browser account session
was introduced.

Added authenticated non-demo `POST /api/v1/me/bootstrap`, accepting no body or
`{}`. A conditional transaction creates an empty ACTIVE durable workspace,
profile, and deterministic UTC settings under existing owner keys, without TTL,
fictional seed data, or eager counters. Replays preserve preferences, versions,
and timestamps. Compatible legacy records and incomplete provisioning markers
recover without deleting data; missing settings in an already ACTIVE workspace
fail explicitly because customized preferences cannot safely be reconstructed.
Temporary/type/owner/provenance/schema conflicts are never repaired by stripping
expiry. Legacy application checks include archived applications and child/helper
items through existing GSI2 access paths; discovery is eventually consistent and
does not replace the strong manifest deferred to Phase 2C.

One central readiness dependency now blocks ordinary durable owner routes before
service side effects. Verified demos bypass that durable query and retain their
existing provisioning flow. GET /me and export read established profiles;
Demo Recruiter display-name compatibility is demo-only and read-only. The
deprecated nullable `last_login_at` response is always null rather than claiming
that profile creation or an ordinary request is a login event. Existing legacy
storage is preserved.

Phase 2A validation passed all 312 backend tests, Ruff lint/format, and strict
Mypy across 63 source files; the focused bootstrap/identity suites passed 45
tests. Because the existing repository environment uses unsupported Python
3.12, all backend checks were repeated successfully in an isolated Python
3.14.7 environment using existing manifest pins and lockfile constraints. All
322 frontend tests across 45 files, frontend lint/typecheck/build, OpenAPI
generation, and `git diff --check` passed. Existing TestClient deprecation
warnings remain. No frontend tests, dependency manifests, or lockfiles changed.

Real DynamoDB Local smoke checks proved persistence across separate processes
for bootstrap, applications, notes, interviews, and customized settings, with no
durable TTL. Concurrent bootstrap from the same empty snapshot also converged.
Both checks passed on Python 3.14.7. Disposable smoke tables and the temporary
validation environment were removed; existing HireFluxLocal data was untouched.
No AWS deployment, table reset, or application index migration was performed.

Recorded the accepted decision in [ADR 0005](adr/0005-durable-local-workspace-bootstrap.md)
and the full file/validation/recovery handoff in
[readiness audit section 37](production-account-readiness.md#37-phase-2a-implementation-and-handoff).
The current order is Phase 2B frontend sessions, Phase 2C persistent-account
safety, Phase 3 CDK synth, Phase 4 AWS staging demo, Phase 5 Cognito staging
accounts, Phase 6 hardening, then Phase 7 production deployment.

## 2026-10-05 — Production-account architecture and readiness audit (Phase 1, backfilled)

Created [production-account-readiness.md](production-account-readiness.md) as a
documentation-only audit before the durable-workspace implementation. It was
later committed with Phase 2A in `c854e02`; that shared commit date does not make
the audit itself an account-authentication implementation. The original audit
and its validation record remain distinct from the later implementation handoffs
appended to the same document.

Inspected backend verified identity/ownership, role and profile authority,
temporary versus durable TTL, readiness/provisioning, transactional quotas and
projections, export/erasure gaps, and deployed configuration guards. Inspected
frontend demo credentials, storage, cache/session replacement, saved preferences,
route protection and identity-bound asynchronous work. Recorded the persistence
inventory, threat/privacy findings, first-login failure/recovery matrix, test
matrix, decision boundaries and the smallest backend-first Phase 2 slice.

Recommended preserving the modular monolith and existing DynamoDB access paths,
separating credential lifetime from data lifetime, empty idempotent durable
bootstrap, general frontend sessions with generation fencing, and strong
manifest/account-state gates before public personal-data access. The target
auth direction was direct verified Cognito sub ownership and managed login with
authorization code/PKCE, with verification at the FastAPI boundary. These were
architecture recommendations; the audit added no Cognito verifier, provider
session, account login, AWS resources or new database/index.

Historical validation is deliberately limited: four focused backend unit suites
passed 20 tests, with the existing TestClient warning. The broader attempted
backend run was interrupted after unit progress stalled; integration tests were
inspected but no integration success was claimed. Frontend attempts failed
before test execution because of the Windows ampersand path and sandbox cache
rename restrictions; no frontend pass was claimed. Document structure/references
and diff whitespace were checked. Later Phase 2/3 full checks are recorded in
their own entries and do not retroactively change this audit's evidence.

## 2026-09-29 — Repair post-push CI artifact generation and dependency auditing

Investigated the reported commit/push failure against the live GitHub refs and
Actions run `36285527115`. Local `main`, its `origin/main` tracking ref, and
GitHub `main` all pointed to `18a1760`; the worktree was clean and push dry-run
succeeded. Git metadata, active hooks, lock files, index conflicts, and object
integrity showed no blocking problem. The failure occurred after the successful
push in GitHub Actions, not during add, commit, authentication, or ref updates.

Reproduced the OpenAPI command's exact three missing-settings errors from a
temporary directory without `.env`. Importing `main.create_app` initialized
`main.app` before the generator could supply its explicit test settings.
Pytest's configured environment and the local `.env` had hidden this import
side effect. Moved the unchanged application construction code into
`hireflux_backend.app_factory` and made the generator import that module.
`hireflux_backend.main:app` remains the runtime entry point and still rejects
missing configuration. Added subprocess tests for clean-environment contract
generation, side-effect-free factory imports, and required runtime settings.
No deployment secrets, relaxed validation, or database startup writes were added.
Separated the SBOM and OpenAPI commands into individually named workflow steps.

The same run also failed the frontend audit gate. Updated Vitest to 4.1.11 and
compatible transitive versions of brace-expansion, js-yaml, and undici, while
removing unused lock entries including vulnerable fast-uri. The regenerated
lockfile passes npm audit with zero reported vulnerabilities. Audit thresholds
and security checks remain intact.

The existing local backend virtual environment used Python 3.12, outside the
declared support range. Verification used separate ignored temporary locked
Python 3.13 and 3.14 environments, preserving the existing one. A running
HireFlux Vite process held a native CSS module open during npm ci; it was stopped
specifically for dependency installation, without touching the unrelated
portfolio dev server. No branches, worktrees, stashes, or historical objects
were reset, removed, or rewritten.

Validation passed Ruff lint/format and strict Mypy (59 source files), all 267
backend tests on both Python 3.13 and 3.14, all 322 frontend tests (45 files,
one worker on Windows), frontend lint/typecheck, three hosting-header tests,
and the production build. The locked Python runtime audit found no known
vulnerabilities and npm audit reported zero vulnerabilities. Both generated
artifacts succeeded without runtime configuration on Python 3.13. The existing
Starlette/httpx test-client deprecation warning remains non-failing and unrelated
to the CI artifact failure.

## 2026-09-26 — Shared animated workspace / Quiet Coda closing boundary

Implemented the approved shared-boundary correction, not another margin shave
and not the rejected natural-flow/static-desktop substitution. The entry tree
was clean at `fb629df` (`Landing page`). The previous restoration record below
remains intact.

The defect was independent scroll ownership: the workspace stayed pinned while
Coda moved in ordinary flow after its spacer. Remaining pin travel therefore
reappeared as empty space on reverse scrolling. A second defect made the old
endpoint unreachable on very tall windows. The settled separation was already
appropriate; no section padding, release-buffer size or Coda/Footer spacing
was reduced in this pass.

Matched baseline measurements confirm 325px at 0.90 reverse progress on
1280 × 900, versus 100px after the correction. The old 2215 × 1687 page clamps
at about 0.898 progress with a 538px gap; the implemented page reaches release
and holds 108px. The 2157 × 1797 baseline gap is about 648px, versus 108px.

`LandingPage` now places the existing story body and single Coda in a neutral
closing track. The introduction stays outside that track; Footer stays outside
`main`. J3 retains the stage trigger but pins the shared track. Existing scene
tweens, shell dimensions, chapter boundaries, Action entrance/dwell, 0.35 scrub
and original 2.5-viewport clock (including its existing pixel rounding) remain.
The same timeline offsets Coda by negative `outerDelta` and resolves it to zero
at authored 0.67 using the envelope's existing 0.135 duration/easing. This
matches their displacement throughout forward and reverse traversal; it does
not add another workspace movement or scroll owner.

The tested internal geometry helper reads untransformed offsets/heights and
excludes reveal transforms and pin reservation. The existing resize observer
also observes the closing track, Coda flow and Footer. Refresh recomputes the
envelope delta and the stable pin anchor:
`max(0, viewportHeight - stageHeight - postStoryFlowHeight + 32px)`.
Ordinary tested desktops keep anchor zero. At 2215 × 1687, anchor is about
462px, actual trigger range 904–5122, and maximum scroll 5154: release is now
reachable with 32px remaining. At 2182 × 1651 and 2157 × 1797, anchors are
426px and 572px respectively. These tall-screen anchors apply throughout the
chapters; they are not an animated downward chase or a new fallback rule.

Normal Coda entry is gated until actual timeline time 0.825, then still requires
the existing viewport observer's entry. It can appear during final dwell, as
explicitly approved. Shorter desktops may enter after release. The optional
gate defaults to the previous reveal behavior everywhere else. Restored,
already-reached/passed, focus, reduced-motion, unsupported-observer and existing
fail-visible paths bypass choreography. Revealed content is never re-hidden
or replayed on reverse traversal. Offscreen Coda focus settles the same owner
and scrolls into reachable post-pin flow; already-visible controls do not cause
an unnecessary exit. Coda-local recovery CSS persists for that Coda DOM lifetime
so family changes cannot restart child keyframes. The original nine-word reveal,
one accessible heading, native CTA, and shared Explore / Preparing / Continue
session behavior remain unchanged.

Checkpoint capture/restoration now uses the owner's actual start/end and the
shared pin's untransformed post-story position. A lower tall-screen anchor is
not mistaken for pre-story merely because the root sits below the reading line.
The checkpoint format, chapter mapping, trusted-intent guard and bounded
correction policy remain unchanged. Height-resize coverage waits for existing
owner reconciliation and ScrollTrigger's delayed refresh before synthetic
checkpoint jumps; these tests add no production timer or refresh system.

Rendered evidence uses the read-only committed HEAD implementation on a
separate local Vite port and the implemented page at matching widths/themes/
checkpoints. The baseline server explicitly includes its removed Tailwind
utility candidates so its original 64px bottom padding is actually compiled;
it does not modify repository source. Evidence is external at
`C:/Users/xiole/AppData/Local/Temp/hireflux-shared-closing-20260926/`:
`index.html`, `geometry.json`, 560 matched checkpoint images across seven
desktop sizes/two themes, ordinary/tall traversal recordings, and responsive
focus captures. Forward/reverse samples include 0.12, 0.32, 0.55, 0.76, 0.90,
0.94, 0.96, 0.98, 1.00 and 1.02. Unreachable baseline samples record actual
clamped progress rather than claiming endpoint completion. Representative
ordinary/tall, earlier-chapter, Action and light/dark frames were visually
inspected; after-reveal gaps are 100px ordinarily and 108px on taller screens,
with only the existing 3px pending-reveal offset before entry.
Additional real wheel-input recordings in both themes verify stable 100px/
108px separation through release and reverse re-entry; numerical samples are
in `wheel-qa.json`. All 26 ordinary desktop/fallback console checks have zero
errors, warnings or horizontal overflow (`console-qa.json`). The wheel records
include all four chapters at ordinary desktop size and reverse into Interviews
on the tall screen; the full checkpoint gallery covers all four at both sizes.

Unchanged selection was rechecked at 1280 × 720 (native C), 1024 × 768 and
768 × 1024 (full Progressive-C), 430 × 932 and 390 × 844 (compact C),
320 × 720 (A), and desktop reduced motion (native C), in both themes.
Ordinary widths have no horizontal overflow or console/page errors. Coda
retains natural wrapping and usable focus at 320px/200% root text. That extreme
whole-page test exposes a pre-existing 67px overflow from the frozen Hero
CTA/visual, reproduced identically in HEAD; Coda itself remains contained.
This is an explicit out-of-scope limitation, not a claim of global enlarged-text
perfection. Physical-device Safari/Firefox acceptance was not performed.

Validation: lint, TypeScript, all 322 unit/integration tests in 45 files with
two workers, 13 dedicated accessibility tests, production build and three
hosting-header tests pass. An initial unconstrained unit run overlapped browser
work and timed out in unrelated lazy-route tests; the bounded complete rerun
passes without changing their expectations. An initial full browser run exposed
a synthetic resize/restoration test that jumped before the existing delayed
refresh settled; synchronizing the fixture preserved its geometry/chapter
assertions and its isolated rerun passed. A subsequent cold full run had one
unrelated first-page failure: the trace records HTTP 404 for `/` before React
mounted. Three isolated 320px landing reruns passed unchanged. The final full
run uses an explicitly verified HTTP-200 built preview without an overlapping
build: all 257 applicable Playwright/Axe tests pass, with 338
project/capability-gated cases skipped, in 6.8 minutes. `git diff --check` also
passes. No visual reference images have been updated; frozen landing/workspace
references remain intact.

Production scope: `LandingPage.tsx`, `ConnectedStory.tsx`,
`ConnectedStoryJ3.tsx`, `useConnectedStoryArchitecture.ts`,
`LandingViewportReveal.tsx`, `styles.css`, and new
`connectedClosingGeometry.ts`. Tests: the existing J3, reveal, architecture and
landing-page motion unit tests; new `connectedClosingGeometry.test.ts`; existing
reconciliation and visual-regression browser assertions; new
`connected-closing-track.spec.ts`. Only this devlog is changed in documentation.
No backend, route, API, product-data, dependency, accepted design-document,
Home/theme, renderer-selection or shared demo-provisioning changes; no new
observer constructor, scroll listener, timeline, trigger, negative margin,
runway, decorative panel, commit or deployment.

## 2026-09-26 — Restore the original animated Connected Workspace

The natural-flow implementation below was rejected after rendered product
review. Its new exit-budget eligibility rule deliberately selected C-native on
tall desktop windows, exposing all chapters at once instead of the animated
Connected Workspace the candidate-facing page was intended to preserve. The
geometry tests passed that newly authored fallback contract; that did not
establish preservation of the desired desktop experience. The change was too
broad for the original handoff complaint and is not the accepted production
direction.

Restored the exact pre-change versions from `b91bddd` (`Light mode improvement`)
of all eleven tracked production/test files touched by that implementation.
This restores the existing J3 GSAP pin, exact 2.5-viewport travel, original
chapter timing, Action entrance/dwell, renderer-selection rules and checkpoint
mapping. Removed the new sticky track, exit-budget dependency, tall-screen
native-selection rule, added tail observations and story/Coda readiness gate.
The earlier Coda word reveal, accessible heading, shared demo lifecycle,
spacing, mobile/tablet and reduced-motion presentations are unchanged.

Removed only the three agent-created rejected implementation files:
`connectedStoryJ3Geometry.ts`, `connectedStoryJ3Geometry.test.ts` and
`j3-natural-flow-exit.spec.ts`. An external recoverable copy of these and the
eleven rejected file versions is retained at
`C:/Users/xiole/AppData/Local/Temp/hireflux-rejected-natural-flow-backup/`.
No reset, checkout, commit, staging, deployment or dependency change was used.
The entry worktree contained only the preceding agent-owned changes; no
unrelated user changes were reverted. The production/test tree now matches
the pre-change commit, and only this dated devlog correction remains modified.
Accepted design documents, Home/light-theme work, backend and product data
remain untouched.

Validation passed lint, TypeScript, all 310 unit/integration tests in 44 files
with two workers, 13 dedicated accessibility tests, production build and three
hosting-header tests. Live Chromium review verified J3, one owner, one timeline,
one ScrollTrigger and one original pin spacer at 1280 × 900, 1440 × 900,
1818 × 1080, 2182 × 1651 and the submitted screenshot's 2157 × 1797 dimensions
in dark and light themes. Every size traversed Applications → Interviews →
Preparation → Action and reversed back through that order; the native
all-chapters presentation no longer replaces J3 at those tall sizes. Forty
chapter captures and a tall-desktop forward/reverse recording were captured;
representative chapter frames were inspected, alongside deterministic rendered
chapter/owner checks. There were no browser console/page errors or
ordinary-width overflow. The unchanged 1280 × 720 native C, 1024 × 768 and
768 × 1024 full Progressive-C,
430 × 932 and 390 × 844 compact C, 320 × 720 A, and reduced-motion native C
selections were rechecked. Coda focus recovery remains visible and usable.
The complete two-worker production-preview Playwright/Axe run passed 240 tests
with 270 intentional viewport/capability skips in 5.0 minutes, including the
restored pin-distance, Action dwell/release, Coda reveal, checkpoint, route
cleanup, keyboard and shared CTA contracts. No visual baselines were changed.
`git diff --check` passes; the frontend production and test tree has no diff.
Evidence stays outside the repository at
`C:/Users/xiole/AppData/Local/Temp/hireflux-restored-workspace-20260926/`.

This is a recovery, not a new exit correction. The original reverse-scroll
spacing behavior and tall-screen endpoint reachability limitation return
with the original architecture. Maximum scroll reaches approximately 0.905
timeline progress at 2182 × 1651 and 0.880 at 2157 × 1797, while ordinary tested
desktops reach 1.00. Animated Action is present, but the extreme-tall endpoint
is not represented as fully released. These limitations must not be concealed
by changing renderer eligibility or replacing the animated presentation.
Any further gap work requires a separate bounded pass that preserves this
workspace experience.

## 2026-09-26 — Natural-flow J3 Action ending and geometry-based fallback (superseded)

Historical rejected implementation record: the code and its new test contracts
described in this entry have been rolled back by the recovery entry above.

Implemented the approved exit-contract change, not another spacing reduction.
The previous GSAP pin kept the workspace stationary while the normal-flow Coda
remained downstream of its reservation. Reverse scrolling therefore increased
their visible separation even though the settled gap was already about 100px.
Tall viewports could also put the configured trigger endpoint beyond the page's
maximum scroll position. Earlier planning captures are retained outside the
repository; they are before evidence, not new production results.

J3 now has a local native sticky track ending at authored time 0.67. Its one
existing GSAP timeline and one ScrollTrigger complete the Action entrance during
ordinary document movement. The stationary 0.825–0.88 hold and GSAP pin spacer
are removed. The former exact 2.5-viewport reservation is intentionally replaced
by a bounded sticky/natural-flow clock; 2.5 viewports remains the reference rate
for earlier choreography. Chapter content, stage/shell dimensions and screen
position, earlier tween timing, typography, product data, the existing envelope
release movement, and all section/release-buffer spacing remain unchanged.
Envelope clearance uses untransformed stage/envelope heights so refresh cannot
accumulate a previous translation.

The tested internal geometry helper calculates reference rate 2.5H / 0.88,
sticky travel 0.67 × rate, desired Action travel 0.155 × rate, and available
Action travel stage height + measured post-story flow through Footer − H.
Actual Action travel is the smaller of desired and available. Eligibility
requires at least 0.135 × rate; missing/invalid measurements fail safe. Tail
measurement uses offset geometry, actual release height and Connected bottom
padding, excluding reveal transforms and any story reservation. Existing resize,
font-readiness and refresh mechanisms recompute the budget; the existing resize
observer additionally watches Coda and Footer. No new observer, listener,
timer, timeline, trigger, dependency or document-end runway was introduced.

For the current desktop copy and 16px root text, measured stage height is 688px
and tail flow is 561px. At 1280/1440 × 900, reference rate is 2556.818px per
authored unit, sticky travel 1713.068px, desired Action travel 396.307px and
available/effective Action travel 349px: total trigger travel 2062.068px.
At 1280 × 800, sticky travel is 1522.727px and effective Action travel
352.273px: total 1875px, with 449px available. Both endpoints are reachable.
The current measured eligibility boundary is approximately 903px high at the
tested desktop width; 900px retains J3 and 906px deliberately selects C-native.
1818 × 1080 and 2182 × 1651 also select C-native, not another sticky mode.
This boundary is content/font/geometry-dependent, not a new hardcoded breakpoint.
Existing tablet/full Progressive-C, phone/compact Progressive-C, short-viewport,
A and reduced-motion rules remain intact.

Version-1 chapter/local-progress checkpoints are retained. J3 restoration now
maps semantic progress into the actual sticky and natural-flow ranges instead
of assuming spacer top + 2.5H. Coda's existing reveal receives only boundary
readiness from the story owner: normal first entry waits for Action settlement;
restored post-story checkpoints, focus, reduced motion, unsupported observers
and existing fail-visible paths resolve immediately without delayed children.
A reload edge found in recording review was corrected: an existing post-story
checkpoint now explicitly resolves wrapper and children with motion="none".
The optional reveal gate defaults to previous behavior for all other consumers;
it reuses the existing observer and never re-hides or replays a revealed Coda.
Word choreography, accessible heading and the shared native demo action are
unchanged.

Controlled Chromium forward/reverse frames cover normalized actual travel
0.76, 0.82, 0.86, 0.90, 0.94, 0.96, 0.98, 1.00 and 1.02 at 1440 × 900,
1280 × 900 and 1280 × 800 in both themes. These fractions describe the new
actual travel, not the former 2.5H reservation. Settled shell-to-heading spacing
is 100px. Late reverse Action measurements are approximately 100–106px; first
entry's pending wrapper adds its existing 3px settle. At 900px height, reverse
0.90/0.94/0.98 gaps are approximately 105.35/100.31/100px. Reverse into
Preparation returns the earlier authored scene rather than leaving completed
Action stationary above an expanding void. Small movements around the sticky
join (+8/+2/0/−2/−8px) produce stage tops −7.75/−1.75/0/0/0px in both themes,
with no release jump. Tests check one owner, timeline and trigger, no pin spacer,
endpoint reachability, Coda eligibility/one-shot restoration, Footer ordering
and zero ordinary-width overflow. Height-only resizing returns from native
fallback to J3 without reload. Existing route/Back/Forward/keyboard-intent,
CTA lifecycle and cleanup coverage remains active.

Rendered light-mode rechecks cover 1280 × 720 native C, 1024 × 768 and
768 × 1024 full Progressive-C, 430 × 932 and 390 × 844 compact Progressive-C,
320 × 720 A, reduced-motion 1280 × 900 native C, and both tall native fallbacks.
Focus recovery settles pending Coda immediately. At 320 × 568 with doubled
root text, Coda itself is contained and its native action wraps and remains
usable, but unchanged surrounding landing regions produce 67px whole-page
horizontal overflow. This was not concealed or fixed through unrelated Hero,
Header or Benefits changes. Cold fragment navigation to #quiet-coda-title did
not automatically scroll the lazy SPA page in the manual probe; restored
checkpoint visibility and focus were verified separately. No new route/hash
behavior was introduced.

Evidence is external at
`C:/Users/xiole/AppData/Local/Temp/hireflux-natural-flow-20260926/gallery.html`.
The directory contains deterministic desktop frames, responsive/fallback and
large-text captures, plus final dark/light forward/reverse recordings and reload
captures. Final recordings are named `dark-forward-reverse-final.webm` and
`light-forward-reverse-final.webm`; older unqualified recordings predate the
restoration correction. Before production captures are in
`C:/Users/xiole/AppData/Local/Temp/hireflux-gap-planning-20260926/current-*.png`;
prototype trial images there are not represented as production evidence.
Visual baselines have not been regenerated: existing references pass without
updates. Screenshot similarity alone is not the geometry acceptance criterion.

Validation passed ESLint, TypeScript, 322 Vitest tests in 45 files with
`--maxWorkers=2`, a final 51-test focused geometry/lifecycle rerun, 13 dedicated
accessibility tests, production build, three hosting-header tests, and
`git diff --check` including this documentation addition. Initial unrestricted
Vitest concurrency produced timeouts in unrelated route tests; bounded full
reruns passed without weakened expectations. An earlier complete browser run
passed 246 tests with 294 intentional skips. The expanded final run passed all
new geometry/restoration tests but encountered `ERR_NO_BUFFER_SPACE` while
navigating an unchanged Home light-theme fixture (246 passed, 298 skipped,
one infrastructure failure). That fixture passed unchanged in isolation; the
complete final two-worker Playwright/Axe rerun passed 247 tests with 298
intentional viewport/capability skips in 4.9 minutes. No expectations or
production behavior were changed to accommodate the infrastructure failure.

Remaining limits: a deliberate first-entry readiness gate keeps Coda pending if
the visitor pauses before Action finishes; it is not an additional layout
reservation. Earlier-chapter reverse traversal necessarily returns earlier
scenes, not a permanently adjacent CTA. Physical-device Safari and human comfort
were not tested. The enlarged-text overflow and cold-fragment behavior above
remain outside this bounded exit correction; no fully clean whole-page 200%
text claim is made.

Production scope is `ConnectedStory.tsx`, `ConnectedStoryFitProbe.tsx`,
`ConnectedStoryJ3.tsx`, `connectedStoryReconciliation.ts`,
`useConnectedStoryArchitecture.ts`, `LandingViewportReveal.tsx`,
`LandingPage.tsx` and new `connectedStoryJ3Geometry.ts`. Test scope is the
existing J3, architecture and viewport-reveal unit files, new geometry unit
coverage, existing `lp-j7-connected-reconciliation.spec.ts` and new
`j3-natural-flow-exit.spec.ts`. `docs/devlog.md` is the only documentation change.
The worktree was clean at entry; no unrelated changes were reverted. Styles,
Coda, C renderers, Hero, Benefits, Footer, accepted design documents, backend,
API/routes, product data, dependencies and snapshots are untouched. No files
were staged/committed/deployed, and no generated evidence was added to Git.

## 2026-09-26 — Authenticated workspace light-mode refinement

Implemented the approved presentation-only light theme. The starting worktree
was clean at `1ad1ccc` (`Homepage improvement`); no pre-existing work was reverted,
staged, committed, or removed. Home's open-canvas anatomy, copy, date-led
commitments, focal eligibility, peer equality, action/reason/uncertainty,
disclosures, destinations, mutation behavior, and distinct quiet/loading/failure
states remain unchanged.

`AppLayout` now exposes `data-workspace-shell`. Workspace light overrides are
root-scoped through `:root:not(.dark):has([data-workspace-shell])`, so body-mounted
dialogs, drawers and focused workspaces inherit the same variables. Global light
defaults outside the shell and every dark definition remain intact. There is no
new theme listener, polyfill, dependency, observer, or motion. Browsers without
`:has()` retain the previous readable palette; that legacy-browser fallback was
checked structurally, not exercised in a separate unsupported browser.

The surface ladder is canvas `#eef0f1`, shell/ordinary surface `#f8f9fa`, raised
`#ffffff`, inset `#e7ebed`, hover `#e5e9ec`, pressed `#dbe1e5`, and selected
`#e2eef0`. Primary/secondary/tertiary ink is `#20262f` / `#485460` / `#586471`;
disabled ink stays unchanged. Subtle/default/control boundaries are `#dde2e5` /
`#d2d8dc` / `#727e89`. Teal accent/strong/soft is `#126579` / `#0b5164` /
`#e2f0f2`. Danger, warning, information, violet and success use the approved
foreground/soft-background pairs without changing status mappings. Light shell
surfaces are opaque; sticky behavior, navigation geometry, fonts and logo remain.

Commitments alone receive the specified low-amplitude two-layer shadow and a
subtle outline. Undated work and suggestions remain unraised. Home disclosures
and secondary destinations use neutral supporting ink, retaining hover feedback,
arrows, chevrons and focus outlines. Active navigation gains a light-only inset
indicator without changing its dimensions. Home's nonzero weekly bars use opaque
`#417e8d`; values, dimensions and the accessible weekly list remain intact. No
unrelated chart has a dedicated fill override. Existing selects use the strong
control boundary in light workspace scope.

Rendered evidence uses the production preview and deterministic fictional API
fixtures, with both the initial preference and saved settings explicitly LIGHT.
Six identical before/after Home fixtures (peers, focal, high volume, undated,
waiting, partial failure) were captured at 1440, 1280, 1024, 768, 430, 390 and
320px: 42 before and 42 after images outside repository state. The decision
heights remain unchanged (for example, peers: 547px at 1280 and 902px at 390;
focal: 340px and 528.5px respectively). Rendered comparison shows stronger
white commitment separation and quieter supporting context, not a layout
compression. Recognition speed and extended-use comfort were not user-tested.

Additional captures cover healthy Applications, detail/create/edit, Interviews,
Analytics, Settings, a menu, editing drawers, focused interview preparation,
reset confirmation, loading, no records, pending/success/failed mutation
feedback, and long content at 320px with doubled root text size. The route audit
uses a locally scoped, typed healthy OpportunityWorkspace mock: the legacy shared
mock embeds a full interview instead of the compact response's required
`preparation_essentials_complete` flag and otherwise exercises the response-error
state. Production response validation and unrelated baseline mocks were not
changed to accommodate that fixture defect.

Browser tests verify light → dark → light, saved-theme reload, direct workspace
entry, exit to original landing light tokens, portal inheritance, returned-item
expansion, keyboard disclosure/focus, native pending disablement, mutation recovery,
and no horizontal overflow. Axe passes for tested Home states, routes, editing
drawers, focused workspaces and enlarged content. An additional held pending
mutation Axe probe reported no violations. Effective-color checks account for
alpha composition and ancestor backgrounds: Home chart 4.00:1, range-control
boundary 3.63:1, tested focus outline 5.53:1. Expanded peer-state text passes
size-appropriate 4.5:1/3:1 thresholds; tertiary text and control tokens also pass
across raised, canvas, inset, hover and pressed backgrounds. Decorative card
outlines and genuinely disabled controls are not treated as required control
boundaries or active text.

Only `light-dashboard-desktop-1280-win32.png` was updated after inspection. Its
previous "light" capture was actually dark because the saved-settings fixture
overrode the initial local preference. The new helper and explicit light
assertion correct that mismatch. Other inspected light references passed their
existing pixel tolerance; all dark and landing reference files remain unchanged.

Validation passed ESLint, TypeScript, 310 Vitest tests across 44 files (bounded
`--maxWorkers=2`), 13 dedicated accessibility tests, production build, three
hosting-header tests, and `git diff --check`. The complete Playwright/Axe run
passed 240 tests with 270 intentional viewport/capability skips using two workers;
the final focused light-theme suite passed 12/12. Initial high-concurrency unit
failures resolved in isolated/bounded reruns after correcting the new landing
test's session setup. The first full browser run had one unchanged landing
keyboard-reconciliation failure; that test passed two repeated reruns and the
complete bounded rerun. No production workaround or weakened expectation was
added for it. Backend checks were not run because backend/domain/API code is
untouched.

Known unrelated P2 accessibility defect: application detail → More opportunity
actions → Manage next step → Escape returns focus to BODY after cleanup instead
of the More opener. This reproduces in both light and dark mode; the menu item
that opened the drawer is removed, and the unchanged focus helper only restores
connected nodes. It was not repaired in this no-interaction-change theme pass.
Direct-trigger drawer closure, menu Escape and focused-workspace entry/closure
were tested separately. No new P1/P2/P3 theme/layout defect was found. Physical
devices, screen-reader narration, legacy `:has()`-unsupported rendering and
extended-use comfort remain unverified, not claimed as passes.

External gallery:
`C:/Users/xiole/AppData/Local/Temp/hireflux-workspace-light-gallery-2026-09-26.html`.
It links the original PNGs and was rendered to verify the comparison loads. These
temporary artifacts may be removed by OS cleanup and are not Git changes.

Production files changed: `frontend/src/styles.css`,
`frontend/src/components/AppLayout.tsx`,
`frontend/src/features/workspace/HomeDecisionSection.tsx`,
`frontend/src/pages/DashboardPage.tsx`. Tests/fixtures changed:
`frontend/e2e/fixtures.ts`, `frontend/e2e/visual-regression.spec.ts`,
`frontend/src/components/AppLayout.test.tsx`,
`frontend/src/features/workspace/HomeDecisionSection.test.tsx`; new test:
`frontend/e2e/workspace-light-theme.spec.ts`. Supporting changes are this entry
and the single intentional Home light snapshot. Stage 1/2/3 documents, backend,
API contracts, dependencies, routes, models and landing production files are
unchanged. No generated evidence or build output was added to Git state.

## 2026-09-25 — Home decision semantics and date-led composition (backfilled)

Reconstructed from commits `4b99630` (`Home page improvement`) and `1ad1ccc`
(`Homepage improvement`), the retained production code, focused tests, and
[Home implementation contract](home-implementation-contract.md). The supporting
Stage 1 cognition audit, Stage 2 information architecture, and Stage 3 composition
research/translation documents record the design basis; their document dates
may precede the September 25 implementation commits.

Corrected the server-owned Dashboard action contract: undated candidate steps
are CANDIDATE_ACTION_UNDATED without an invented due date; the 14-day
APPLIED/SCREENING cue is STALE_APPLICATION without an overdue date; optional
next-step responsibility is explicit; and scheduled interviews beyond 24 hours
can appear as INTERVIEW_UPCOMING. Search Health's separate 21/14/9-day heuristics
remain strategic interpretation, not recorded deadlines. Pydantic responses,
central frontend validation and timezone-focused backend tests were updated.
The contract records frontend-first compatibility ordering for a split release
and the existing 100-follow-up/five-interview source limits.

Added the small Home presentation model over server facts, with distinct loading,
failure, cached partial evidence, available work, waiting, no known action and
no-records states. A failed refresh or ownership query cannot imply an all-clear.
Applications classification is consulted only when Home surfaces no action;
Analytics failure stays independent of operational work. React does not invent
ownership, commitments, milestone facts or rate denominators.

Replaced the crowded Dashboard composition with one decision area. Recorded
follow-ups and interviews use date-led commitment cards; a single eligible
commitment can be focal, multiple commitments remain peers, and undated steps
and stage-age suggestions stay quieter. Small peer sets remain visible; larger
returned groups have disclosure access to every returned item. Reasons, ownership,
evidence limits and existing complete/reschedule controls remain discoverable.
Date-only follow-ups preserve their saved calendar day; interview instants use
the workspace timezone. Interview links target the owning application's
Interviews section, and mutation failures stay beside the relevant work.

Recently updated records, search activity and the optional Search tour became
supporting context. Selected-range weekly history, totals, comparison and
interpretation use the Analytics response; all-time and empty periods do not
fabricate miniature trends or period comparisons. Focused composition tests
cover those distinctions and independent Analytics failure.

Added Home model/component/composition coverage and deterministic browser
fixtures for peers, focal work, high volume, undated work, waiting and partial
failure. Browser assertions cover disclosure/keyboard behavior, navigation,
mutation recovery, accessibility and responsive overflow. The two Home desktop
light/dark snapshots changed with the redesign; the September 26 theme entry
records the later correction of a falsely dark light fixture separately.
The remaining API routes, storage model and status policy were not redesigned.

The commit diffs and retained tests establish implementation and coverage, but
no original September 25 full-suite result or count was found in the dev log;
none is reconstructed as a claimed pass. The subsequent September 26 entry
records lint/types, 310 frontend tests, accessibility/build/header checks and
the completed browser run against this Home baseline plus the theme changes.
Those are later validation results, not a new test run for this backfill.

## 2026-09-15 — Connected Workspace → Demo Coda transition polish

The desktop landing boundary still felt abrupt after the first release-buffer
reduction: the Connected Workspace ended into a quiet structural interval, and
Quiet Coda was a static sibling with no visual handoff. The rendered source
measurement identified the release buffer as the dominant controllable gap;
the existing Connected bottom padding and Coda/Footer spacing were retained so
the product climax does not collapse into the operational footer.

The J3 release buffer is now `clamp(4rem, calc(100svh - 56rem), 8rem)`, giving a
64px floor at 900px and 800px desktop heights and a 128px cap on taller
viewports. Quiet Coda is wrapped at the page boundary with the existing
fail-visible `LandingViewportReveal`. Normal motion now gives the released
workspace a restrained opacity/3px Coda handoff using the established 220ms
reveal behavior; reduced motion, restored scroll, focus capture, missing
IntersectionObserver support, and already-passed geometry resolve directly to
the final visible state.

Connected Workspace markup and Action Center choreography, exact 2.5× pin
travel, single ScrollTrigger ownership, CTA lifecycle, Coda markup/copy, the
footer, mobile/tablet/short-viewport fallbacks, and reduced-motion Connected
behavior remain unchanged. No second ScrollTrigger, manual scroll listener,
custom observer, decorative transition panel, gradient band, or extra CTA was
added. This keeps Action Center as product climax, Quiet Coda as narrative
closure, and the footer as operational closure.

Focused component coverage passed 29/29 tests. Focused browser coverage passed
J3 travel, release geometry, normal-motion reveal-after-release, one-owner/
one-spacer, Coda structure, and enlarged-text cases. The normal-motion test
confirms Coda remains pending and visually hidden while the stage is fixed,
then resolves after release while the stage is relative. Full validation passed
ESLint, TypeScript, 284 Vitest tests, 13 accessibility tests, hosting-header
checks, the production build, and the complete Playwright/Axe suite (188
passed, 182 intentional skips). Deterministic dark-mode before-release and
Coda-handoff captures for 1280×900 and 1440×900 are stored outside repository
state; no snapshots or build artifacts are tracked. The remaining limitation
is subjective visual preference for the final gap, which still benefits from
human review at the target desktop sizes.

## 2026-09-14 — Connected Workspace post-story gap reduction

Rendered review of the desktop landing page still showed too much open space
between the J3 Action Center shell and the Quiet Coda/demo action. Source and
browser measurements attributed the gap to the J3 release buffer plus the
existing 64px Connected section bottom padding and the stage-envelope's small
visual offset; Quiet Coda does not add top padding. At a 900px desktop height,
the previous release buffer was 160px and the combined shell-to-Coda gap was
approximately 256px.

The J3-only release rule now uses
`clamp(4rem, calc(100svh - 52rem), 10rem)`. This yields approximately 68px at
900px and the 64px floor at 800px and 720px, reducing the expected 900px
shell-to-Coda gap by roughly 92px while retaining a positive, deliberate
breathing margin. Connected shell dimensions, Action Center dwell and chapter
pacing, chapter boundaries, ScrollTrigger ownership/start/end, exact 2.5
viewport travel, CTA timing, Quiet Coda markup/copy/lifecycle, and mobile,
tablet, short-viewport, and reduced-motion fallbacks remain unchanged.

Focused J3 geometry coverage passed at 1440×900, 1280×900, and 1280×800,
including computed release-buffer values, Action visibility before release,
post-release pin state, one pin spacer/owner, footer ordering, overflow, and
the unchanged 2.5× travel. Full validation also passed ESLint, TypeScript,
284 Vitest tests, 13 accessibility tests, hosting-header checks, the production
build, and the complete Playwright/Axe suite (187 passed, 178 intentional
skips). Deterministic dark-mode Action/Coda captures for 1280×900 and
1440×900 were written outside repository state for before/after inspection;
the supplied screenshots remain the before reference. The production build
emitted 464.15/138.74 kB main JavaScript, 83.04/19.75 kB lazy landing
JavaScript, 73.15/23.99 kB J3 JavaScript, and 128.37/20.74 kB CSS raw/gzip.
No snapshots or generated artifacts were added, and no commit or deployment
was made. The remaining limitation is that the supplied before evidence and
automated after captures establish geometry and ordering; subjective gap
preference still merits a final human visual check in the local browser.

## 2026-09-14 — Progressive-C normal-startup enablement

The full and compact Progressive-C presentations are now the normal eligible
Connected Workspace experience. A missing deployment value and exact lowercase
`on` both permit the existing fit, motion-preference, capability, and J3
selection policy to choose Progressive-C. Exact lowercase `off` remains the
emergency build-time disable; malformed and case-variant values still fail
closed. The example environment now reflects the enabled default.

This corrects an integration defect rather than changing the accepted
renderers. Ordinary local startup previously selected native C at 768×1024 and
family A at 390×844 because the absent flag was treated as disabled, even though
both Progressive-C presentations had already passed their eligibility probes.
No breakpoint, fit threshold, endpoint geometry, chapter ownership,
reduced-motion fallback, J3 behavior, API, or product copy changed.

Normal-path browser validation confirmed full Progressive-C at 1024×768,
820×1180, and 768×1024; compact Progressive-C at 430×932, 390×844, 375×812,
and 360×800; family A at 844×390; and unchanged J3 at 1440×900. Representative
light-mode results matched dark mode. Reduced motion resolved to native C at
768×1024 and family A at 390×844. Every measured target had zero horizontal
overflow and no console errors. Before/after screenshots and short 768×1024 and
390×844 recordings were retained outside repository state under the local temp
evidence directory.

Cross-mode validation exposed one bounded reconciliation defect after enabling
the compact path by default: Preparation remained the written semantic
checkpoint through J3 → native C → compact C → native C, but the final J3 resize
could reinterpret already-reflowed native geometry as Action Center. The
existing controller-owned-checkpoint guard now applies to C family exits as well
as C presentation changes. The full chain again settles on Preparation without
changing trusted-input vetoes, scroll geometry, or presentation ownership.

Validation passed ESLint, TypeScript, 284 Vitest tests, the production build,
three hosting-header tests, and the complete Playwright/Axe suite with 185
passes and 170 intentional project-specific skips. A separate exact-`off`
production preview selected native C at 768×1024, family A at 390×844, and J3 at
1440×900. The normal production bundle emitted 464.15/138.75 kB main JavaScript,
81.25/19.43 kB lazy landing JavaScript, 73.15/23.99 kB J3 JavaScript, and
126.75/20.53 kB CSS raw/gzip.

The preceding release-candidate entries record the earlier guarded rollout and
are retained as historical context; this entry supersedes their off-by-default
operational policy.

## 2026-09-13 — Progressive-C release-candidate checkpoint

Progressive-C completed responsive product review and the bounded endpoint-
handoff correction. Outgoing endpoints now stop painting immediately when
semantic ownership changes, while the incoming endpoint settles over 180ms
inside the persistent workspace shell. Forward, reverse, fast-traversal,
reduced-motion, restoration, fit, accessibility, and production-build checks
passed without reopening the accepted architecture.

The release-policy decision is to enable Progressive-C with documented
physical-validation debt. The immutable implementation checkpoint deliberately
keeps `VITE_CONNECTED_STORY_PROGRESSIVE_C=off`; only an authoritative
production build/deployment setting may later enable it with exact lowercase
`on`. No local or example environment value constitutes production enablement.

Physical iOS Safari and Android Chrome validation remains deferred. Typical
phone geometries do not enter Progressive-C under the current width, height,
fit, motion, and capability predicates, although physical fallback,
orientation, touch, browser-chrome, BFCache, lifecycle, tablet, and
device-specific behavior remain incompletely validated. Unsupported, uncertain,
or insufficient-fit conditions fail closed to native-C or A.

Rollback preserves the accepted implementation source: set the authoritative
production build value to `off`, rebuild, redeploy, allow hosting/CDN
propagation, and verify native-C. The flag is a Vite build-time seam, not a
runtime kill switch. No production configuration change or deployment is
recorded by this checkpoint.

## 2026-09-12 — LP-K5 progressive-C production implementation (acceptance pending)

Implemented the frozen Candidate-A progressive-C presentation inside the J7
selector/reconciliation system. Native C was first extracted without changing
its markup or presentation, then C gained an atomic `native | progressive`
presentation identity. The candidate is guarded by the single normalized
`VITE_CONNECTED_STORY_PROGRESSIVE_C` seam: only exact `on` permits eligibility;
`off`, missing, and unrecognized values fail closed. The committed example and
intended deployment default remain `off` because mandatory physical-device
acceptance is unavailable.

Progressive C renders one source-ordered semantic chapter list beside one
decorative, inert, sticky HireFlux workspace. Applications, Interviews,
Preparation, and Action Center stay mounted as stable endpoints, with exactly
one visual endpoint active. One feature-scoped `IntersectionObserver` resolves a
narrow center reading band through a deterministic geometry function; chapter
boundaries update React and history only when ownership changes. It creates no
GSAP timeline, ScrollTrigger, pin spacer, nested scroller, per-frame React scroll
state, or additional restoration authority. Configuration and CSS variables
share one source of truth: 768px minimum width, 720px usable height, 700px
container width, 20px root-font ceiling, 16px sticky inset, 560px shell,
2% observer band, 1px tie epsilon, 78/85/90vh chapter travel, 25vh release tail,
180ms endpoint transition, 1px fit tolerance, 8px entry reserve, and 1px
retention reserve.

Validation found and corrected three bounded implementation defects. The first
fit probe measured a 606px workspace because the extracted chrome's `h-full`
child double-counted the header; a flex-column shell now leaves the content the
intended 560px frame without weakening fit policy. Observer instrumentation
initially counted unrelated landing reveal observers; the browser fixture now
identifies only the progressive center-band observer. Finally, viewport reflow
could reinterpret an already-settled Preparation checkpoint as Action before a
progressive/native handoff. Same-family C changes now preserve the last
controller-owned semantic checkpoint, refresh only owned lifecycle guard
revisions, and still let a new trusted user intent veto correction. A restored
Action checkpoint also holds the observer until J7 settlement, eliminating the
default-Applications bootstrap flash.

Production evidence at 768×1024 covers all four endpoints, forward/reverse and
fast traversal, Action dwell/release, same-family 768×1024 → 768×700 → 768×1024
reconciliation, reduced-motion fallback, route restoration, Axe, one-observer
ownership, no pinning, and zero horizontal overflow. A controlled forward/reverse
recording and endpoint screenshots were captured under the system temporary
directory rather than committed. Measured CLS was
`0.000005378382411436178`; Chromium and Firefox candidate smoke passed. The full
deployment-off Playwright/Axe matrix passed 169 tests with 166 intentional
project/feature skips; the candidate matrix passed all 12 applicable tests with
23 intentional viewport skips. Serialized Vitest passed 269/269, focused
accessibility passed 13/13, hosting-header tests passed 3/3, and ESLint,
TypeScript, both production builds, and `git diff --check` passed.

Final rollback and candidate bundles are materially identical because the
candidate remains inside the lazy landing graph: main 464.15/138.74–138.75 kB,
landing 67.28/18.10 kB, CSS 123.75/20.10 kB, shared landing/Hero GSAP
73.03/28.85 kB, and J3/ScrollTrigger 73.15/23.99 kB raw/gzip. Relative to the
LP-J7-F1 baseline, the main entry is unchanged, while the lazy landing grows
11.79/2.76 kB and CSS grows 1.84/0.38 kB. Authenticated entry continues to omit
the lazy landing graph. Physical iOS Safari, Android Chrome, mid-range Android,
real browser-chrome visual-viewport churn, and physical BFCache/resume remain
unverified, so the result is verdict B: implementation complete, production
acceptance incomplete. No architecture contradiction, commit, or push occurred.

## 2026-09-12 — LP-J7-F1 contract clarification and validation closure

Clarified the Connected Workspace loading contract without reopening the frozen
Hero: existing landing-page GSAP outside Connected Workspace remains permitted,
while J3 exclusively owns the Connected Workspace GSAP/ScrollTrigger lifecycle
and J3-specific chunk. Built-preview network evidence confirms C loads no J3
chunk and owns zero pins, J3 loads that chunk once and owns one pin, and a warm
J3 re-entry issues no second request. The earlier global-zero-GSAP gate is
superseded; Hero's existing GSAP is not a Connected Workspace isolation defect.

Verified that `scrollStoryTravelViewportHeights = 2.5` is multiplied by
`window.innerHeight` for ScrollTrigger end geometry. At 1280×900, the rendered
pin-spacer travel is 2250px, so the prior “2.5vh” phrase was report shorthand,
not literal CSS or an implementation error. No travel, choreography, boundary,
or release value changed.

Focused fault injection exposed one bounded J7 defect: a throwing or missing
`ResizeObserver` could escape effect setup. The controller now catches
construction/observation failure and denies unprovable richer capacity, settling
deterministically on terminal-safe A. Tests cover unavailable, constructor
failure, observation failure, cleanup, and a following normal J3 initialization.
An unready destination test also proves the existing ten-frame J3 readiness
window settles without correction or duplicate ownership and permits a later
valid C → J3 reconciliation; no readiness policy changed.

Production Playwright now proves the pending-import route-unmount race, cache-only
late resolution, coherent cached J3 remount, exact 2.5-viewport travel, and
trusted keyboard correction veto. The keyboard case also confirms a consumed
End key remains local to a focused textarea while semantic reconciliation
continues. Playwright's supported touchscreen surface exposes trusted tap but no
faithful moving gesture; CDP desktop touch required artificial frame timing and
was therefore rejected as evidence. Headless Chromium exposes no physical
scrollbar gutter. Touch and scrollbar veto remain explicitly unverified, as
allowed by F1; BFCache and WebKit remain unavailable surfaces.

Final validation passed ESLint, TypeScript, 255 Vitest tests, 13 focused
accessibility tests, a 95-case built-preview F1 matrix (25 passed, 70 intentional
project/tooling skips), an exhaustive desktop J7/F1 run (13 passed, 4 skips),
Firefox C/J3 loading and J3 → C → J3 ownership, the production build, and
`git diff --check`. Final emitted sizes are 464.15/138.74 kB main,
55.49/15.34 kB landing, 73.03/28.85 kB shared landing/Hero GSAP,
73.15/23.99 kB J3/ScrollTrigger, and 121.91/19.72 kB CSS raw/gzip.

## 2026-09-12 — LP-J7 J3/C/A production reconciliation

Replaced the retired Full/Adapted/Static Connected Workspace ownership with the
frozen Policy-B J3/C/A architecture. One canonical journey model now owns
`pre-story → applications → interviews → preparation → action-center →
post-story`; one landing-specific controller owns the immutable environment
revision, family target, active owner, semantic capture, bounded correction,
history checkpoint, intent veto, and cleanup. The production selector is
monotonic: A is the terminal-safe native chronology, C is the persistent native
product frame, and J3 is the frozen animated composition.

J3 eligibility uses the accepted 1180×760 viewport, 1080px container, and
17.5px root-font seeds plus an inert, zero-footprint live-geometry fit probe.
C requires 700×700, a 660px container, and a root font no larger than 20px;
reduced motion resolves directly to the richest safe native family. Typography
readiness is bounded at 240ms and initial J3 loading at 800ms. A timed-out or
failed import commits C/A, caches a late module without activating it, and
permits that cache to initialize only under a later external, still-current J3
decision. The correction guard remains `max(96px, 20vh)`, with chapter identity
outranking local progress and zero or one immediate correction per transaction.

The old production host and mode-selection CSS were removed. J3 remains one
scoped GSAP context, one timeline, and one ScrollTrigger/pin, preserving the
2.5-viewport travel, authored chapter boundaries, S2 outer-envelope emphasis,
and R68 release geometry. C and A use shared factual leaves but independent,
source-ordered native compositions; neither mounts GSAP, ScrollTrigger, a pin,
or a hidden semantic duplicate. A namespaced version-1
`history.state.__hirefluxConnectedStory` checkpoint shallow-merges semantic
position into the current entry without storing business state or raw scroll
coordinates.

Production browser validation covered initial J3/C/A selection, reduced motion,
slow/failed/stale J3 imports, C↔A and J3↔C handoffs, semantic continuity,
trusted-input correction veto, Back/Forward, route unmount/remount, cold/warm
module behavior, accessibility, overflow, and 200% text. The complete Chromium
matrix passed 166 tests with 109 intentional project/mode skips after the
obsolete Full/Adapted/Static block and its 11 snapshots were retired; Firefox also
preserved J3 → C → J3 ownership with one owner, correct pin counts, and zero
horizontal overflow. WebKit was unavailable locally, and a real
`pageshow.persisted` BFCache restore could not be exercised, so those surfaces
remain explicitly unverified rather than inferred from handler coverage.

Final validation passed ESLint, TypeScript, all 250 Vitest tests, 13 focused
accessibility tests, three hosting-header tests, the production build, and
`git diff --check`. Against clean `8be3784`, Vite reports main 283.02/84.82 →
464.14/138.74 kB and its shared runtime chunk 191.18/58.83 → 9.72/3.85 kB;
the combined bootstrap pair is effectively flat at 474.20/143.65 →
473.87/142.59 kB raw/gzip. The former 182.16/63.24 kB landing chunk is split
into landing 56.24/15.54, shared landing/hero GSAP 73.03/28.85, and J3 plus
ScrollTrigger 73.15/23.99 kB. CSS decreased from 122.57/19.84 to
121.91/19.72 kB. The frozen Hero still owns GSAP core in the shared landing
graph; only the J3/ScrollTrigger family chunk is excluded from C/A requests.
LP-J7-F1 subsequently clarified that this is the intended isolation boundary:
C/A exclude the J3/ScrollTrigger family chunk and lifecycle, while frozen Hero
GSAP remains permitted. No frozen Hero behavior was changed.

## 2026-09-09 — V2-2 bridged Quiet Coda composition

Resolved the remaining lower-page composition imbalance without changing the
Quiet Coda copy, semantic order, shared demo lifecycle, or landing motion. The
Stage 6-F1 Coda still used the narrow `max-w-7xl` gutter beneath the wider,
right-weighted Connected Workspace proof, so its 768px content region began at
approximately x=112px on a 1440px viewport and read as visually undersized after
Action Center. The secondary issue was the Connected section's 96px desktop
bottom padding, which left more post-story distance than the now-bridged Coda
needed.

Three production render treatments were compared outside repository state. A
narrative-rail continuation remained too far left and too small; a centered
constraint balanced the canvas but resembled a standalone conversion block;
the selected bridged, left-aligned treatment connected the narrative rail,
right-heavy product stage, and Footer while preserving the editorial character
of the page. No comparison CSS or screenshots were retained in the repository.

`QuietCoda` now owns a local 90rem, 12-column grid. Its one existing content
node occupies columns 2–11 at `md` and columns 3–10 from `lg`, with a 4xl cap;
the headline gains a 3xl measure from `md`, while support copy remains 2xl and
the action/reassurance remain left aligned. Measured/derived content geometry is
approximately x=261/896px at 1440px, x=235/811px at 1280px, x=192/640px at
1024px, x=95/710px at 900px, and x=84/600px at 768px. The 430px, 390px, and
320px layouts keep the existing 16px gutter and full-width composition.

The Connected section retains its existing top padding and all story-owned
travel/release geometry, but its `sm`-and-up bottom padding is now 64px rather
than 96px. This reduces stage-to-headline distance at 1440px from roughly 256px
to 224px and shell-to-headline distance from roughly 344px to 312px. The 160px
full and 128px adapted release buffers are unchanged, as are the Coda-to-Footer
gaps of 128px large desktop, 96px intermediate, and 80px mobile. The result uses
ordinary flow/grid utilities only: no transforms, negative margins, positioned
alignment, fixed heights, duplicated markup, reveal consumer, observer, GSAP,
or ScrollTrigger change was introduced.

Focused component coverage now locks the local grid, wider headline measure,
two-beat source order, one stable native action, and absence of fake positioning
or motion. Browser assertions cover the 64px post-story boundary, bridged
desktop/tablet anchor, centered content region with left-aligned text, unchanged
mobile gutter, 44px action, source/focus order, static presentation, overflow,
and 200% text reflow. The first M6 run correctly exposed only the intentional
32px document/section-height delta and one synthetic restored-coordinate clamp;
its geometry fixtures were updated to the new normal-flow boundary while
preserving the same Preparation chapter and production lifecycle behavior.

Final validation passed ESLint, TypeScript, all 250 Vitest tests, 13 focused
accessibility tests, the full M6 matrix (19 passed, 65 mode-skipped), M7-F1
(11/11), deterministic Coda/landing visual checks (16 passed, 4 mode-skipped),
and the complete Playwright/Axe matrix (159 passed, 96 mode-skipped). The
production build passes at 283.02/84.81 kB main, 182.16/63.24 kB lazy landing,
and 122.57/19.84 kB CSS raw/gzip. Compared with Stage 6-F1, main is unchanged;
the local grid utilities add 0.15/0.05 kB to the landing chunk and 0.39/0.07 kB
to CSS. Only the intentional dark desktop 1280, light desktop 1280, and light
tablet 768 landing baselines changed; 390px and 320px baselines and all frozen
Hero, Benefits, Connected Workspace, and Action Center behavior remain intact.

## 2026-09-09 — M6-T1 restored-scroll harness determinism remediation

Retired the remaining synthetic M6 restored-scroll harness timing debt without
changing production code. Repeated 4× CPU-throttled reproduction showed the old
fixture coupled its restoration to a native `IntersectionObserver` delivery:
the Connected reveal observer registered, the unchanged 300ms fail-visible
watchdog resolved the reveal and disconnected the observer, the native callback
never arrived, and the harness-owned restoration therefore remained queued at
`scrollY = 0`. The failure was a test scheduling assumption, not a failure of
the rendered restored-scroll contract.

The M6 browser fixture now gives the restored handshake explicit causal
ownership. When the Connected reveal is observed, it snapshots the
pre-restoration rectangle into an immutable `DOMRect`, applies the queued
restoration, confirms the element's real post-restoration rectangle, and
releases exactly one stale-negative observer entry from a controlled microtask.
The test waits on recorded lifecycle facts rather than elapsed time:
observer creation, stale capture, restoration, current-geometry confirmation,
callback release, observer cleanup, and reconciliation return. Production still
performs the authoritative live `getBoundingClientRect()` read; the fixture does
not force reveal state or invoke an internal reconciliation helper. The real
300ms watchdog remains active, unchanged, and unmocked.

The repaired full-mode scenario recorded stale geometry at top/bottom
1162.19/1318.19px before restoration and live geometry at
-803.81/-647.81px when the stale entry was processed, proving the two geometry
sources remain independent. A temporary negative control made the affected
production branch trust stale entry geometry; the repaired test then failed at
the expected `pending` versus `revealed` assertion. That mutation and its
temporary control setting were fully reverted before normal validation, and
`LandingViewportReveal.tsx` has no final diff.

An initial repeatability run exposed one remaining observation-only race in the
test's transient `pending` assertion (9 passes, 1 failure). Replacing that check
with a condition-based observer-registration assertion removed the incidental
sampling requirement without weakening the lifecycle contract. The final exact
test then passed 10/10 first attempts under identical 4× throttling with no
retries or timeout increase. The complete M6 matrix passed 19 cases with 65
intentional skips; M7-F1 passed 11/11; focused `LandingViewportReveal` tests
passed 20/20; all 249 Vitest tests and 13 accessibility tests passed; and the
full Playwright/Axe matrix passed 159 cases with 96 intentional skips. ESLint,
TypeScript, production build, and final diff checks also pass. Bundle output is
unchanged at 283.02/84.81 kB main, 182.01/63.19 kB lazy landing, and
122.18/19.77 kB CSS raw/gzip. M6-T1 changes only its browser harness and this
log; it creates no production visual or snapshot delta.

## 2026-09-09 — Stage 6-F1 Quiet Coda rhythm remediation

Rendered review found that the lower landing page stacked two ordinary section
gaps after the frozen Connected Workspace release: the Connected section's
96px desktop bottom padding and Quiet Coda's separate 96px desktop top padding.
That 192px post-story gap sat downstream of the required story stage and
160px release buffer, making the Coda feel detached even though no negative
margin, transform offset, positioned overlap, or other visual compensation was
present. The Coda-to-Footer gap was only 96px, which reinforced the imbalance.
The full story's release buffer remains viewport-relative in definition but is
clamped to 160px throughout the validated 720–900px desktop heights; the
adapted buffer remains 128px at 900×720.

Three controlled rendered treatments were compared: the Stage 6 baseline;
Coda top 48px with a 128px footer-side buffer; and a single-boundary treatment
with 96px total post-story spacing and 128px before the Footer. The selected
implementation keeps Connected Workspace completely unchanged and lets its
existing bottom padding own the handoff. Quiet Coda now has no top padding and
uses Coda-local bottom padding of 80px mobile, 96px from `sm`, and 128px from
`lg`. The correction is entirely normal-flow and preserves the existing
`max-w-7xl` alignment and text measure. No shared landing spacing primitive,
Footer component/style, story geometry, copy, semantic structure, CTA
lifecycle, or motion system changed.

Stable Chromium measurements after fonts and ScrollTrigger initialization
show the full-mode story at 1365.17 → 3365.17 for 1280×800 (2000px travel, one
pin spacer) and the adapted story at 1712.85 → 3152.85 for 900×720 (1440px,
one spacer), unchanged from Stage 6. Connected-section-end → Coda-headline is
now 0px because the section's own 96px/64px bottom padding supplies the full
exhale; story-end → headline is 96px desktop/adapted and 64px mobile. The
perceptual Action surface → headline distance is 360.67px in full mode and
304.67px in adapted mode, down by exactly 96px. Internal rhythm remains
20px headline-to-support, 32px support-to-action, and 12px
action-to-reassurance. Reassurance → Footer increases from 96px to 128px on
large desktop, 80px to 96px at 900px, and 64px to 80px on mobile. The same
results held at 1280×720, 1280×800, 1440×900, 900×720, and 390×844.

Live dark/light desktop and dark mobile review confirmed a finite exhale after
Action Center, a clearer referent for “What happened,” and stronger separation
between narrative closure and the operational Footer. The 320px 200%-text test
retains normal flow, touch-target sizing, source order, and containment. Five
deterministic landing baselines changed only in the approved lower-page region:
dark desktop 1280 and light desktop 1280, tablet 768, mobile 390, and narrow
320. They were inspected, updated, and rerun successfully; frozen Hero,
Product Benefits, Connected Workspace, and Action Center imagery remained
unchanged.

ESLint, TypeScript, all 249 Vitest tests, 13 focused accessibility tests, the
focused Coda browser checks, the deterministic landing set (10/10), the full
Playwright/Axe matrix (159 passed, 96 intentional skips), M7-F1 lifecycle
coverage (11/11), production build, and `git diff --check` pass. The M6 matrix
completed 18 applicable passes with 65 skips and one synthetic full-mode
restoration timeout under 4× CPU throttling; the same assertion reproduced
against the untouched Stage 6 spacing and passed unchanged without CPU
throttling, isolating a harness timing limit rather than an F1 regression. The
build remains effectively unchanged at 283.02/84.81 kB main,
182.01/63.19 kB lazy landing, and 122.18/19.77 kB CSS raw/gzip. Generated
`dist` output remains untracked.

## 2026-09-09 — Stage 6 Quiet Coda implementation and freeze

Implemented the approved Quiet Coda as a dedicated, static landing component
inside the primary `<main>`, after the complete Connected Workspace section and
before the unchanged Footer. The section preserves the frozen two-beat,
four-element source order: the insight “What happened should help you see what
matters now.” and its personal-relevance sentence form the narrative beat; the
single demo action and “No sign-up. The temporary demo starts with fictional
data.” form the integrated action beat. It is left-aligned, open,
typography-led, and uses existing landing spacing, type, color, and secondary
button treatments. It has no fixed text height, forced line break, alternate
responsive copy, decorative surface, icon, or product imagery.

The Hero and Coda now render two views of the same `DemoSessionProvider`
lifecycle and one landing navigation handler. Both expose Explore, Preparing,
and Continue from the same session/pending state and resolve through the same
destination logic. The provider now coalesces concurrent `start()` calls around
one in-flight promise, preserving the existing idempotency key and preventing
competing provisioning requests. A small page-local origin value places one
accessible failure panel beside the initiating control without producing
duplicate live announcements. The Coda error instance disables the shared
content-entrance class and uses an `h3`; existing `ErrorPanel` callers retain
their previous animation and heading defaults. Both action buttons remain
stable native nodes and become `disabled`/`aria-busy` together while the shared
operation is pending. The Hero CTA's ancestry, entrance wrappers, classes,
focus behavior, and reduced-motion eligibility were not restructured.

Quiet Coda is final-state-first and consumes no `LandingViewportReveal`, legacy
`LandingReveal`, `.hf-section-reveal`, GSAP, ScrollTrigger, observer, timer, or
new animation class. Browser inspection in dark and light themes confirmed the
section is visually quieter than Action Center and remains distinct from the
operational Footer. Responsive checks covered 1440/1280 desktop, 1024, 900,
768, 430, 390, and 320 widths. The headline uses the established responsive
display scale so 320px resolves to three balanced lines instead of an orphaned
final word. The action keeps its normal 12rem width while `max-width: 100%`
prevents escape under 200% text. The Coda-specific enlarged-text check confirms
normal reflow, semantic order, focusable/visible action, readable reassurance,
and no local overflow.

Connected Workspace geometry remained frozen. Direct production-browser
measurements were 1365.17 → 3365.17 at 1280×800 (2000px travel, one pin spacer,
full mode) and 1712.85 → 3152.85 at 900×720 (1440px travel, one pin spacer,
adapted mode). The M6 geometry matrix also passed its established source
baselines after subtracting only the downstream Coda height from total document
height. It verified unchanged section/story/stage/pin geometry, chapter mapping,
reverse traversal, pin release, and one-spacer ownership across full, adapted,
static, breakpoint, and short-height modes. Its throttled synthetic restoration
uses a reachable full-mode Interviews coordinate before pin spacing exists;
the companion adapted test restores directly into Preparation. Together with
the complete browser and M7-F1 suites, coverage traverses Connected intro,
inside-pin chapters, Action Center, reverse/rapid changes, release, Coda, and
Footer without a stale reveal, duplicate pin, late correction, or unmount
scroll mutation.

Five deterministic full-page baselines changed intentionally because the new
Coda adds approved lower-page content and displaces the Footer:
`landing-desktop-1280-win32.png`, `landing-light-desktop-1280-win32.png`,
`landing-light-tablet-768-win32.png`, `landing-light-mobile-390-win32.png`, and
`landing-light-narrow-320-win32.png`. Each diff was inspected before acceptance.
Hero, Product Benefits, Connected Workspace, and Action Center component/state
references did not change. The affected deterministic set passes again after
the update (10/10), and the complete Playwright/Axe matrix passes at lower
runner concurrency (159 passed, 96 intentional project-filtered skips).

ESLint, TypeScript, the complete single-worker Vitest suite (248 tests), the
focused accessibility suite (13 tests), hosting-header tests (3 tests), M5
Product Benefits intro coverage (11 passed, 21 intentional skips), M6 Connected
intro/geometry/restoration coverage (19 passed, 65 intentional skips), and M7-F1
Connected lifecycle coverage (11 tests) all pass. The production build emits
the main entry at 283.02 / 84.81 kB raw/gzip, the lazy landing chunk at 182.01 /
63.18 kB, and CSS at 122.13 / 19.75 kB. No dependency changed and generated
`dist` output remains untracked. Quiet Coda is feature-frozen; Hero, Product
Benefits, Connected Workspace, Action Center, Footer, Connected geometry, and
the established landing motion hierarchy remain unchanged.

## 2026-09-06 — B8R-F1 native focus preservation

Changed the Product Benefits stream's serialized-navigation state from native
`disabled` buttons to stable native button nodes carrying `aria-disabled` only
while a manual transition is active. The controller's existing synchronous
transition guard remains the interaction authority: repeated pointer or
keyboard activations are ignored rather than queued. Previous,
Pause-or-Play, and Next are never conditionally replaced, made unfocusable, or
removed from pointer hit testing, so a focused control keeps native focus on
the same DOM instance from transition start through settlement. A scoped
locked-state treatment communicates temporary unavailability without using
`pointer-events: none` or obscuring the existing focus-visible outline.

Production-browser regression coverage now stores the exact focused Next
button node, issues three rapid keyboard activations and three rapid pointer
activations, and verifies one logical move, no hidden follow-up movement,
active hit testing, native enabled/focusable state, removal of
`aria-disabled` after settlement, uninterrupted focus, and strict DOM identity.
The full ambient → Next → settle → Play → ambient → G-to-A ownership test also
remains intact. Its Play sample is captured atomically with activation so test
runner latency cannot be mistaken for a phase jump.

ESLint, TypeScript, the focused 13-test Product Benefits component suite,
three hosting-header tests, and the complete Playwright/Axe matrix pass (150
passed, 80 intentional project-filtered skips). The ownership/browser tests
also pass twice consecutively (12 passed, 8 intentional skips). The default
parallel Vitest run encountered the same two timing-sensitive failures in the
demo-session and landing-accessibility suites; the complete single-worker run
passes all 205 tests. `git diff --check` is clean, and no visual snapshot or
generated `dist` artifact changed.

Against B7R, the production main entry is 282.92 / 84.78 kB raw/gzip and the
lazy landing chunk remains 174.44 / 60.84 kB. CSS moves from 119.63 / 19.39 to
119.92 / 19.45 kB (+0.29 / +0.06) for the scoped locked-control presentation.
No dependency, stream geometry, motion timing, copy, or neighboring landing
feature changed.

## 2026-09-04 — B7R peripheral benefit-stream edge fade

Softened the Product Benefits stream's hard clipping boundary with one
responsive CSS alpha mask scoped only to the moving viewport. The fade is
10px at 320–430px, 18px from 640px, and 24px from 1024px. Those widths remain
smaller than the corresponding 16px, 24px, and 32px stream content insets, so
a manually presented signal begins in the fully opaque reading region rather
than inside the dissolve. No card width, typography, spacing, controller
state, transform, velocity, loop distance, or G → A seam geometry changed.

The mask class exists only in normal-motion rendering. The eyebrow, headline,
Previous/Pause-or-Play/Next controls, and neighboring landing content are all
outside the masked node and retain `mask-image: none`. The treatment uses no
overlay, creates no pointer interception, and derives its appearance from
alpha rather than a theme-specific background color, giving light and dark
themes the same fade geometry and strength. Reduced motion keeps its native
horizontal overflow, scrollbar, and focusable viewport with no mask, ensuring
that its inset focus ring cannot be clipped. Keyboard focus-visible coverage
also confirms the normal-motion controls' 3px outline remains fully visible.

Production-browser geometry checks cover 320, 390, 430, 768, 1024, and 1280px.
At every size, the selected `context-continuity` signal clears both fade zones
by at least 4px; mobile therefore retains one complete signal plus a restrained
continuation preview. Moving-state checks retain leftward travel, explicit
pause/manual ownership, and exact 28px/s geometry. The B6R deterministic
visual architecture remains authoritative: screenshots still use the real
production track at the fixed -384px coordinate or a fully settled manual
endpoint. Only the four benefit-stream references were intentionally
refreshed; hero, Connected Workspace, and full landing references remain
unchanged.

ESLint and TypeScript pass. All 205 Vitest tests, the focused 13-test
accessibility suite, three hosting-header tests, and the complete Playwright/
Axe matrix pass (149 passed, 76 intentional project-filtered skips).
`git diff --check` is clean.

Against B6R, the production main entry remains 282.92 / 84.79 kB raw/gzip.
The lazy landing chunk moves from 174.40 / 60.82 to 174.44 / 60.84 kB
(+0.04 / +0.02), and CSS moves from 118.50 / 19.29 to 119.63 / 19.39 kB
(+1.13 / +0.10). No dependency changed and no generated `dist` artifact is
committed.

## 2026-09-04 — B6R deterministic benefit-stream ownership

Completed the benefit stream's transition from passive B5R motion to explicit
manual navigation without turning the feature into a generic carousel. The
landing-specific `useBenefitsStream` controller now owns ambient, paused,
manual, and reduced/static modes; measured geometry; Previous/Next stepping;
transition serialization; clone normalization; resize synchronization; and
the intersection, document-visibility, and focus lifecycles. The section
component is limited to semantic composition, the one real list plus its
decorative clone, three 44px controls, and controller ref/state/action wiring.
No dependency, product copy, signal order, card geometry, or Connected
Workspace behavior changed.

The first manual action freezes the CSS loop at its current transform and
compares each signal's leading border edge with the viewport's stable leading
content inset. Distance is absolute horizontal distance. Ties within 0.25px
always choose the later rendered signal in stream direction. Focused tests
cover immediately before, exactly/near, and immediately after a midpoint, plus
20 repeated resolutions of identical midpoint geometry to the same requested
destination. Previous and Next then move exactly one logical signal in 360ms;
all three controls lock during that transition. Wraparound normalizes the
visual clone coordinate back to the matching logical phase without exposing a
second semantic list. Browser coverage also inspects the reverse clone-A → G
keyframes directly, confirming a short rightward adjacent step rather than a
full-stream traversal.

Play from manual mode derives a negative CSS-animation delay from the exact
settled transform before removing manual transform ownership. Production
browser coverage freezes the ambient stream at -384px, requests Next, settles
on `context-continuity`, and then samples Play immediately, through a live
directional interval, and through a deterministic 300ms animation-time
interval. The first resumed sample differs from the settled coordinate by less
than 3px and never moves right; the controlled interval travels exactly 8.4px,
confirming the 28px/s target without depending on runner scheduling.
The same chain then advances the animation to the phase-adjusted G → A seam;
the pre/post-reset positions remain within 0.1px. There is no opacity masking,
old animation restoration, spacing change, or whole-rail hover pause.

Ambient motion pauses passively while less than 50% of the section is visible,
while the document is hidden, or while keyboard focus is inside the section.
An explicit Play overrides focus-only blocking, but never visibility or hidden-
document blocking. Repeated 120ms slow-scroll probes around the 50% boundary
produced only alternating real state changes, no duplicate observer writes,
and no visible stutter, so hysteresis was not added. A resize during a manual
transition cancels stale coordinates and settles the selected logical signal
against newly measured geometry; a settled manual resize likewise remains
aligned before a seamless Play handoff. All observers, listeners, resize
ownership, and Web Animations are scoped and cleaned up on preference changes
and unmount. Reduced motion still renders only the seven-item static,
keyboard-scrollable list with no controls, clone, CSS animation, or observer.

The two existing frozen stream references were intentionally refreshed for
the three-control composition, and deterministic manual endpoint references
were added at dark 1280px and 390px. Desktop keeps the controls compact beside
the heading; mobile gives them a separate row. Both endpoints preserve the
stable content inset, visible stream direction, fixed signal height, and page
containment. Light/dark, 320, 390, 768, 1024, 1280, reduced-motion, focus,
hover, resize, accessibility, overflow, and authenticated lazy-route isolation
coverage remain green.

ESLint and TypeScript pass. All 205 Vitest tests, the focused 13-test
accessibility suite, three hosting-header tests, and the complete Playwright/
Axe matrix pass (144 passed, 76 intentional project-filtered skips).
`git diff --check` is clean.

Against B5R, the production main entry moves from 282.87 / 84.76 to
282.92 / 84.79 kB raw/gzip (+0.05 / +0.03). The lazy landing chunk moves from
168.54 / 58.97 to 174.40 / 60.82 kB (+5.86 / +1.85), and CSS moves from
118.15 / 19.21 to 118.50 / 19.29 kB (+0.35 / +0.08). The controller remains
inside the lazy landing dependency graph. No generated `dist` artifact is
committed.

## 2026-09-04 — B5R ambient benefit signal stream

Advanced the approved B4R value stream from a static proof to one calm,
continuous CSS loop. The seven existing benefit signals, order, copy, widths,
tones, and 126px card height remain unchanged. A measured real group and one
visual duplicate group now travel left at a constant 28px per second. The real
group remains the only semantic ordered list; the duplicate group is
`aria-hidden`, has no list semantics, and omits the real articles' IDs and
semantic signal attributes. No GSAP timeline, timer, active index, snapping,
swipe behavior, Previous/Next action, or manual navigation state was added.

The ambient viewport is now a clipped, non-scrollable motion window with no
native scrollbar and no viewport tab stop. Its single 44px Pause/Play action is
linked to the viewport and pauses the existing CSS animation in place; only an
explicit Play resumes it. Pointer hover does not alter playback because hover
behavior remains intentionally unresolved pending separate live QA. When
`prefers-reduced-motion` is active, the visual duplicate and control are not
rendered, animation is absent, and the original seven-signal horizontal region
returns to native overflow, snapping, a visible thin scrollbar, and keyboard
focusability. Runtime preference changes switch between those complete modes.

Loop geometry is derived from the rendered width of the real group. Each group
owns one trailing gap equal to its ordinary inter-signal gap, so the measured
distance from real A to clone A—not an estimated viewport translation—is the
animation distance. Representative geometry is:

```text
Viewport   Real-group width   Item gap   G→A seam   Translation   Cycle       Speed
1280px     2224px             16px       16px       2224px        79.429s     28px/s
390px      2338px             12px       12px       2338px        83.500s     28px/s
320px      1848px             12px       12px       1848px        66.000s     28px/s
```

`ResizeObserver` recalculates only that group distance and corresponding
duration when card geometry changes. Chromium coverage verifies the measured
group width, real-A-to-clone-A distance, ordinary gap, seam gap, and resulting
speed within 0.1px, then samples both the first and third loop boundaries.
The clone-A position immediately before reset and real-A position immediately
after reset differ by less than 0.1px. Repeated boundary sampling plus
dark-theme reference inspection found no blank frame, overlap, acceleration,
spacing change, or detectable G→A reset; the seam reads like every other
neighboring-signal gap.

Motion screenshots use the production track's narrowly scoped
`data-motion-test="frozen"` state with an explicit `-384px` test translation.
The attribute and CSS variable are applied directly by Playwright after the
measured track is ready. This guarantees that repeated screenshots use the
same track offset and pixels instead of depending on when Pause happened to be
activated. Added dark 1280px and 390px component references; no existing
landing or authenticated reference was refreshed.

ESLint and TypeScript pass. All 198 Vitest tests, the focused 13-test
accessibility suite, three hosting-header tests, and the complete Playwright/
Axe matrix pass (133 passed, 57 intentional project-filtered skips).
`git diff --check` is clean. Live accessibility inspection confirms one normal
Pause/Play button and only seven exposed benefit articles.

Against B4R, the production main entry remains 282.87 / 84.76 kB raw/gzip.
The lazy landing chunk moves from 166.34 / 58.27 to 168.54 / 58.97 kB
(+2.20 / +0.70), and CSS moves from 117.44 / 19.05 to 118.15 / 19.21 kB
(+0.71 / +0.16). No dependency changed and no generated `dist` artifact is
committed. Connected Workspace, the hero, authenticated routes, and the future
B6R manual-navigation contract remain unchanged.

## 2026-09-02 — L7.2 typographic grid lock

Completed the lower Connected Workspace narrative fix at the rendered-text
level. L7.1 correctly removed GSAP's 4px Y handoff transforms, but its browser
assertion recorded only `top` coordinates. The narrator's parent stack still
changed `max-width` and translated horizontally according to the active
chapter. Full mode moved Interviews 8px, Preparation 18px, and Action Center
6px from Applications; Adapted mode moved them 4px, 6px, and 2px. Those rules
also changed each text row's available width and wrapping. Separately, the
Inter Variable chapter numerals used proportional metrics: `01`, `02`, `03`,
and `04` measured 17.323, 19.656, 19.927, and 20.323px respectively.

The pre-fix settled-state browser measurements were:

```text
Viewport       Role origins (Applications / Interviews / Preparation / Action)
1280×800 Full  X 32 / 40 / 50 / 38; label Y 127.844; question 143.844;
               headline 207.844; body 327.844; progress X/Y 32 / 499.844
1024×768 Full  X 32 / 40 / 50 / 38; label Y 127.625; question 143.625;
               headline 207.625; body 327.625; progress X/Y 32 / 499.625
900×768 Adapt  X 24 / 28 / 30 / 26; label Y 103.531; question 119.531;
               headline 183.531; body 303.531; progress X/Y 24 / 475.531
```

The existing 21.5rem desktop copy envelope and fixed label/question/headline/
body grid rows were already vertically sound. L7.2 keeps them and gives every
choreographed chapter one shared 100%-width text column. It removes all
chapter-specific narrator widths, translations, and the obsolete width/
transform transition, leaving no narrator transform or `will-change` layer.
The chapter index is now isolated from its name, rendered with tabular
numerals, and paired with a consistent label grid. All four index slots now
measure 18.833px at the audited desktop sizes.

After the fix, all four chapters share the same X, Y, and width for label,
question, headline, body, and progress. At the three audit sizes the origins
remain the same as the Applications values above, and the maximum per-chapter
delta is exactly 0px. Browser regression coverage uses Applications as the
relative baseline with a 0.25px ceiling reserved for fractional browser
rounding; observed settled and transition deltas were 0px. It samples the
0/25/50/75/100% points of all three opacity crossfades, plus forward, reverse,
and rapid traversal, and also verifies zero X/Y wrapper transforms, a `none`
stack transform, equal row widths, and equal tabular-index widths.

Exact live QA covered Full 1440×900, 1280×800, 1280×720, and 1024×768;
Adapted 1280×650, 1024×700, 960×720, 900×768, and 900×680; and Static
768×1024, 430×932, 390×844, and 320×568. Every choreographed viewport reported
0px maximum row-coordinate/width drift, one pin spacer, the expected travel
mode, no stack transform, and zero horizontal overflow. Static/mobile retained
four normal-flow chapters, zero pin spacers, 0px within-chapter left-edge
drift, equal index widths, and zero overflow. Normal-speed pointer-guide QA
confirmed the first letters and chapter index remain planted through the full
arc in both directions. The browser console remained clear.

Eleven Connected Workspace proof references were intentionally refreshed so
they contain the frozen L7 copy on the new grid: Full Applications,
Interviews, Preparation, and Action endpoints; three Full handoffs; two
Adapted endpoints; and the light Applications-to-Interviews and Action
references. No hero, full-page fallback, or authenticated baseline changed.

ESLint and TypeScript pass. All 190 Vitest tests, the focused 13-test
accessibility suite, three hosting-header tests, and the complete Playwright/
Axe matrix pass (121 passed, 54 intentional project-filtered skips).
`git diff --check` is clean.

Against L7.1, the production main entry remains 282.91 / 84.78 kB raw/gzip.
The lazy landing chunk moves from 163.27 / 56.88 to 163.39 / 56.90 kB
(+0.12 / +0.02), and CSS remains 114.36 kB raw while moving from 18.47 to
18.60 kB gzip. No generated `dist` artifact is committed.

Regression boundary: L7 copy, L7.1 opacity-only timings, 24% / 46% / 76%
ownership, Full 2.5-viewport travel, Adapted 2.0-viewport travel, L3 progress/
release and 0.825–0.88 Action hold, L4 Northstar identity, L5 focus, L6 Action
rationale, E6 product geometry, E7 capability thresholds, E8 lifecycle
ownership, one master timeline, and one ScrollTrigger per choreographed mode
are unchanged. Product-side markup and motion are untouched. L7.2 ends here.

## 2026-09-02 — L7.1 narrative position lock

Removed the lower Connected Workspace narrative's residual 4px vertical
handoff motion while preserving the approved L7 copy and every existing story
boundary. The defect was not content-dependent centering: the shared 21.5rem
copy envelope and fixed label, question, headline, and body rows were already
stable. The movement came from GSAP initializing incoming chapters at `y: 4`,
moving outgoing chapters to `y: -4`, and returning the new owner to `y: 0`.
Those Y transforms are now absent. Handoffs retain their existing opacity,
duration, easing, and 24% / 46% / 76% semantic ownership boundaries.

Component coverage now rejects any `y` property on narrative-stage timeline
initialization or handoff tweens. Browser coverage freeze-frames five samples
across each ownership boundary, from 1.2% before through 1.2% after, and checks
the wrapper, label, question, headline, body, and progress coordinates. It runs
the same assertions in reverse and after rapid scrub changes. Full and Adapted
mode both report less than 0.1px permitted drift and less than 0.01px permitted
Y translation; live inspection measured exactly 0px for both values.

Exact-size live QA covered Full 1440×900, 1280×800, 1280×720, and 1024×768;
Adapted 1280×650, 1024×700, 960×720, 900×768, and 900×680; and Static
768×1024, 430×932, 390×844, and 320×568. Each choreographed size retained one
pin spacer, the correct 2.5- or 2.0-viewport travel mode, boundary-only React
chapter ownership, forward/reverse behavior, and zero narrative position
drift. Static fallbacks retained four visible chapters, zero pin spacers, and
zero horizontal overflow. Reduced-motion coverage remains green and creates no
scroll choreography.

No visual reference changed: all settled Full/Adapted chapter baselines and
the dark/light handoff references pass unchanged. ESLint and TypeScript pass,
as do all 190 Vitest tests, the focused 13-test accessibility suite, three
hosting-header tests, and the complete Playwright/Axe matrix (121 passed, 54
intentional project-filtered skips). `git diff --check` is clean.

Against L7, the production main entry remains 282.91 kB raw and moves from
84.79 to 84.78 kB gzip. The lazy landing chunk moves from 163.29 / 56.89 to
163.27 / 56.88 kB raw/gzip (-0.02 / -0.01), and CSS remains 114.36 / 18.47
kB. No generated `dist` artifact is committed.

Regression boundary: L7 copy, product visuals, horizontal narrative geometry,
progress semantics, Full/Adapted/Static thresholds, 2.5/2.0 travel, L3's
0.825–0.88 Action reading hold, CTA/release behavior, hero choreography,
reduced-motion fallback, lazy landing isolation, one master timeline, and one
ScrollTrigger per active choreographed mode are unchanged. L7.1 is strictly an
opacity-only narrative handoff correction.

## 2026-09-02 — L7 lower-story copy refinement

Refined only the public landing page's lower Connected Workspace narration
after the read-only L7 audit concluded that the four-part product story was
structurally strong but that several sentences still described visible UI
instead of explaining candidate value. The section lead-in now invites the
visitor to follow one opportunity while the broader search stays connected;
it no longer previews all four chapters before the proof begins.

Applications keeps the approved broader-search insight while replacing generic
organization language with a direct question about keeping every opportunity
in view. Its body now states the practical tension: one important role should
not take over the candidate's attention. Interviews keeps `Context follows the
opportunity.` and now explains why that continuity matters—the candidate can
focus on the interview instead of rebuilding details already captured.
Preparation deliberately owns the next narrative job: retained context becomes
useful starting material, so preparation begins from known company, role, and
interview information rather than reconstructing it. Action keeps its existing
question and history-to-priorities headline, but its shorter body lets L6's
decision, urgency, and rationale presentation prove the specific result.
`Provenance` was removed from candidate-facing chapter copy; the internal
workspace data and visual history treatment remain unchanged.

The same centralized chapter copy continues to drive Full, Adapted, Static,
and reduced-motion layouts. Exact-size live QA covered Full 1440×900,
1280×800, 1280×720, and 1024×768; Adapted 1280×650, 1024×700, 960×720,
900×768, and 900×680; and Static 768×1024, 430×932, 390×844, and 320×568.
Every viewport selected the expected capability mode, created one pin spacer
only in choreographed modes, and had zero horizontal overflow. Full and Adapted
preserve the 28px copy-stack-to-progress gap. The tightest rendered text case
was the Interviews body at 900×680, which retained 17px of actual text
clearance before the progress indicator. Static 320px wraps naturally without
clipping. Light/dark checks at 1024×768, 900×768, and 390×844 preserved the
same containment and mode behavior; the live console remained clear.

Five intentionally affected reduced-motion/full-page references were manually
reviewed and refreshed: dark desktop 1280 plus light 1280, 768, 390, and 320.
The shorter shared copy reduces page height at those sizes. Product mockups,
stage geometry, progress, chapter focus, and L6 Action rationale remain
unchanged; all choreographed chapter and handoff references remained within
their approved baselines without refresh.

ESLint and TypeScript pass. All 190 Vitest tests, the focused 13-test
accessibility suite, three hosting-header tests, and the complete Playwright/Axe
matrix pass (121 passed, 54 intentional project-filtered skips).
`git diff --check` is clean.

Against L6, the production main entry remains 282.91 kB raw and moves from
84.78 to 84.79 kB gzip. The lazy landing chunk moves from 163.38 / 56.88 to
163.29 / 56.89 kB raw/gzip (-0.09 / +0.01), and CSS remains 114.36 / 18.47
kB. No dependency, route, backend, authenticated bundle boundary, or generated
artifact policy changed.

Regression boundary: the 21.5rem L1 narrative envelope, L2 4px handoffs and
24% / 46% / 76% ownership boundaries, L3 progress/release and 0.825–0.88
Action hold, L4 Northstar identity, L5 chapter focus, L6 Action rationale,
E6 stage geometry, E7 capability thresholds, E8 lifecycle ownership, one
master timeline, and one ScrollTrigger per active choreographed mode are
unchanged. `ScrollProductStory.tsx` is untouched. L7 ends here.

## 2026-09-01 — L6 Action Center narrative payoff

Refined only the lower Connected Workspace Action Center so its featured
Northstar priority reads as the consequence of connected history rather than
another item in a task queue. The required read-only audit found that L5 had
already made `Send a thoughtful follow-up` the strongest object, but the
explanation remained split between the retained-history strip and a tiny
provenance line. `Due today` shared the same accent language as the action, so
timing and rationale read as adjacent metadata instead of distinct answers to
“when?” and “why?”. Atlas Systems and Harborline were already appropriately
secondary and needed no redesign.

The featured row now keeps the existing Do now, Northstar, and action-title
hierarchy while separating urgency into a compact warning-token badge. A
restrained divided rationale row directly beneath the recommendation groups
the already-modeled `Technical screen complete` and `Preparation retained`
signals with existing success semantics. No new label, event, status,
recommendation capability, AI language, or marketing explanation was added.
The retained-history strip remains the quiet accumulated origin above the
Action surface, while the featured row explains why this particular priority
exists. Atlas and Harborline retain their L5 waiting/review-later treatment.

The same Action rationale component is used in Full/Adapted and compact Static
endpoints. Reduced motion therefore exposes Northstar, the next action, due
state, and both causal history signals immediately, without relying on reveal
order. DOM order keeps identity and action before urgency and rationale; the
simulated workspace remains decorative and non-interactive, and textual
meaning does not depend on color. Dark and light review confirmed that the
small amber urgency badge remains distinct from the green rationale cues while
the action title keeps the highest visual weight.

No motion was added or retimed. The Preparation → Action audit sampled the
existing persistent-DOM handoff just before transition, at 25%, 50%, 75%, and
settled. Action and its rationale remain hidden through Preparation ownership,
resolve together over the existing opaque Action surface, and become fully
readable within the established Action interval. Reverse and rapid traversal
restore Preparation with the Action surface and rationale hidden. L3's
0.825–0.88 reading hold, release point, total travel, and footer ordering are
unchanged.

Exact responsive QA covered Full 1440×900, 1280×800, 1180×800, and 1024×768;
Adapted 1280×650, 1024×700, 960×720, 900×768, and 900×680; and Static
768×1024, 430×932, 390×844, and 320×568. Every size rendered the decision,
urgency, both rationale signals, and quieter Atlas/Harborline priorities in the
expected capability mode with zero horizontal overflow. The 320px endpoint
uses two compact rationale lines without clipping. Live browser inspection
reported no warnings or errors.

Focused component and browser coverage now require urgency and rationale to be
separate targets in both choreographed and reduced-motion/static Action
surfaces. Nine intentionally affected references were refreshed: the dark
desktop landing page, four light Static full-page sizes, dark and light Full
Action endpoints, the Adapted Action endpoint, and the Preparation → Action
handoff. No unrelated baseline changed.

ESLint, TypeScript, all 189 Vitest tests, the 13-test focused accessibility
suite, production build, three hosting-header tests, the exact-size responsive
audit, and the complete Playwright/Axe matrix pass (121 passed, 54 intentional
project-filtered skips). `git diff --check` is clean.

Against L5, the production main entry remains 282.91 kB raw / 84.78 kB gzip.
The lazy landing chunk moves from 162.06 / 56.62 to 163.38 / 56.88 kB
(+1.32 / +0.26), and CSS moves from 113.90 / 18.41 to 114.36 / 18.47 kB
(+0.46 / +0.06). No dependency, route, backend, or authenticated bundle
boundary changed; generated `dist` output remains uncommitted.

Regression boundary: L1 narrative geometry, L2 4px handoffs and 24% / 46% /
76% ownership boundaries, L3 progress/release and Action hold, L4 Northstar
identity, L5 focal hierarchy, E6 stage geometry, E7 capability thresholds,
E8 lifecycle ownership, one master timeline, and one ScrollTrigger per active
choreographed mode are unchanged. L6 stops here; no L7 copy or pacing work was
started.

## 2026-09-01 — L5 chapter-specific visual focus

Refined only the internal hierarchy of the lower Connected Workspace product
scenes so each chapter has one immediate focal object. The pre-edit audit found
that Applications was already closest to the target but its heading, statuses,
and rows remained similar in weight; Interviews let its dark next-preparation
card compete with the Technical Screen and retained context; Preparation gave
the checklist and candidate-question column nearly equal prominence; and
Action distributed attention too evenly among its section heading, company,
due state, action title, history strip, and supporting priorities.

L5 introduces no new visual language. Existing semantic surface, line, violet,
accent, warning, and ink tokens now establish a small primary / secondary /
tertiary model inside the existing markup. Private
`data-workspace-focus-primary` and `data-workspace-focus-supporting` targets
describe the intended hierarchy for tests without changing accessibility
semantics or making decorative product UI interactive.

Applications strengthens the selected Northstar row with a restrained violet
surface, inset edge, and clearer company/role hierarchy. Atlas Systems and
Harborline retain their icons, states, and next-step metadata at a quieter but
fully readable weight. The compact Recent Opportunities strip deliberately
uses a softer version of the same selection treatment so it supports rather
than competes with the active Interview.

Interviews gives the Northstar / Technical Screen header a light violet tone,
raises the active title and Conversation Context hierarchy, and separates the
retained application facts with an existing divider. The recent-opportunities
strip and next-preparation card remain legible but use muted surfaces and text,
so the active interview and inherited context read first in dark and light
themes.

Preparation keeps the L4 provenance header and NS markers intact while making
the checklist the clear working area. Its heading is stronger, its primary
column receives a very light violet surface, and the one unfinished candidate
question uses the existing warning surface. The candidate-question/context
column and compact retained Interview header remain visible at a supporting
weight. Static/reduced-motion cards use the same readiness bar and emphasize
the existing `One question remaining` phrase without adding or changing copy.

Action now resolves around `Send a thoughtful follow-up`: the featured row uses
the existing accent surface and edge, while the action title is larger than
the Northstar company label and due-today/provenance metadata. The section
heading, retained-history strip, and Atlas/Harborline priorities remain
credible but quieter. Compact Static Action cards preserve the same title-first
hierarchy. No CTA was added.

No motion was introduced. The GSAP timeline, ScrollTrigger, chapter transforms,
crossfades, semantic boundaries, Action hold, and release sequence are byte-for-
byte untouched. Forward, reverse, rapid traversal, and all three transition
freeze frames showed no stale emphasis or simultaneous full-strength focal
surfaces.

Exact responsive QA covered Full 1440×900, 1280×800, 1180×800, and 1024×768;
Adapted 1280×650, 1024×700, 960×720, 900×768, and 900×680; and Static
768×1024, 430×932, 390×844, and 320×568. Every size exposed the expected four
focus targets, kept its correct capability mode and pin count, and had zero
horizontal overflow. Dark and light visual review confirmed that border and
surface contrast—not opacity or hue alone—create hierarchy while all secondary
content remains readable. The browser console remained clear.

Sixteen intentionally affected references were reviewed and refreshed: four
dark settled/handoff chapter frames, three dark handoffs, both Adapted frames,
light Interview handoff and Action, the dark desktop landing page, and four
light Static full-page sizes. No unrelated product baseline changed.

ESLint, TypeScript, all 188 Vitest tests, the 13-test focused accessibility
suite, production build, three hosting-header tests, the exact-size responsive
audit, and the complete Playwright/Axe matrix pass (121 passed, 54 intentional
project-filtered skips). `git diff --check` is clean.

Against L4, the production main entry remains 282.91 kB raw / 84.78 kB gzip.
The lazy landing chunk moves from 160.30 / 56.29 to 162.06 / 56.62 kB
(+1.76 / +0.33), and CSS moves from 111.19 / 18.19 to 113.90 / 18.41 kB
(+2.71 / +0.22). No dependency, route, backend, or authenticated bundle
boundary changed; generated `dist` output remains uncommitted.

Regression boundary: L1's narrative geometry and progress placement, L2's 4px
handoffs and 24% / 46% / 76% ownership boundaries, L3's progress/release and
removed lower CTA, L4's NS identity/provenance system, E6 stage geometry, E7
capability thresholds, E8 lifecycle ownership, one master timeline, and one
ScrollTrigger per active choreographed mode are unchanged. L5 stops here; no
L6 Action-resolution work was introduced.

## 2026-09-01 — L4 Northstar opportunity continuity

Strengthened Northstar Labs as the visual protagonist of the lower Connected
Workspace story without changing the story's words, product geometry, or
motion. The pre-edit audit found that the company name survived all four
chapters, but its identity did not: Applications generated the ambiguous
initials `NO`, Interviews replaced the company cue with a generic calendar,
Preparation relied on small provenance text, and Action Center used the same
generic priority dot vocabulary as unrelated opportunities. Typography and
container placement also changed by product context, which is appropriate;
the avoidable continuity loss was the disappearing company marker.

One private `NorthstarMark` now provides a restrained violet `NS` monogram in
each scene's native identity area. Applications gives the Northstar row a
subtle selected surface while keeping Atlas Systems and Harborline fully
readable. Interviews places the compact mark beside the existing
`Northstar Labs · Interview` and `Technical screen` hierarchy. Preparation
uses a compact 28px mark on the retained Interview context and a 36px mark on
the active Preparation header, making provenance visible without competing
with the checklist. Action Center carries the 36px mark into the featured
Northstar `Do now` row while the existing cyan urgency surface, `Due today`,
retained-history text, and quieter supporting priorities keep their semantic
roles. Static/reduced-motion cards use the compact treatment so identity
survives narrow layouts without consuming task space. Existing visible text
remains the accessible source of meaning; the repeated monogram is decorative
and `aria-hidden`, so no duplicate announcement or false selection semantic
was introduced.

No continuity-specific animation was added. The identity cues inherit the
existing panel choreography, which avoided duplicate emphasis during handoffs
and kept the product task—not the marker—as the scene owner. Slow, fast,
forward, reverse, and freeze-frame checks confirmed that Northstar can be
recognized immediately in each settled chapter. At Preparation, the compact
retained cue and larger active cue communicate context → task rather than two
equal owners. At Action, Atlas and Harborline remain visible and usable while
Northstar resolves as the earned next action.

Responsive QA covered Full 1440×900, 1280×800, and 1024×768; Adapted
1280×650, 1024×700, 960×720, and 900×768; and Static 768×1024, 390×844, and
320×568. The compact marker survives Adapted and Static layouts, all tested
pages remain horizontally contained, Full/Adapted retain one pin spacer, and
Static/reduced motion retain none. Dark and light review found the existing
violet surface/ink tokens visible but restrained, with textual company and
role/provenance context preventing color-only recognition. Two intentional
references were refreshed: the dark desktop Preparation endpoint and the
light mobile-390 full landing page; all other references remained within the
approved visual threshold.

Focused component coverage now requires a marked Northstar identity in all
four static chapters. The existing desktop journey additionally asserts the
same cue at each choreographed endpoint, the smaller retained marker versus
the active Preparation marker, and preserved Atlas/Harborline context. ESLint,
TypeScript, all 187 Vitest tests, the 13-test focused accessibility suite,
production build, three hosting-header tests, the focused 1024/1280 journey,
and the complete Playwright/Axe matrix pass (121 passed, 54 intentional
project-filtered skips). `git diff --check` is clean.

Against L3, the production main entry remains 282.91 kB raw / 84.78 kB gzip.
The lazy landing chunk moves from 159.66 / 56.15 to 160.30 / 56.29 kB
(+0.64 / +0.14), and CSS moves from 110.64 / 18.15 to 111.19 / 18.19 kB
(+0.55 / +0.04). No dependency, route, backend, or authenticated bundle
boundary changed; generated `dist` output remains uncommitted.

Regression boundary: L1's 21.5rem narrative envelope and anchors, L2's 4px
crossfades and 24% / 46% / 76% ownership boundaries, L3's progress geometry,
Action hold, removed lower CTA, and release timing, E6 stage geometry, E7
Full/Adapted/Static thresholds and travel, E8 lifecycle behavior, one master
timeline, and one ScrollTrigger per active choreographed mode are unchanged.
L4 stops here; no L5 chapter-focus work was introduced.

## 2026-09-01 — L3 lower-story resolution and progress cleanup

Removed the duplicate lower-story conversion beat so Connected Workspace now
resolves directly from Applications → Interviews → Preparation → Action Center
and releases. The hero remains the single conversion surface: its Explore the
Demo / Continue Demo behavior, session handling, styling, and destination are
unchanged. The lower `Start Demo Workspace` / `Return to Workspace` button was
removed from both the pinned composition and the Static Action card, along with
its component props, LandingPage wiring, GSAP selector, hidden-state CSS, and
button-focused tests. No empty or focusable wrapper remains.

The retired CTA animated from raw timeline `0.80–0.88`; the final Action
priority settles at `0.825`. Removing that tween outright would have shortened
the master timeline from `0.88` to `0.825`, remapping normalized product and L2
narrative timing. L3 therefore preserves the exact `0.825–0.88` interval as a
property-free hold on the already-mounted Action surface. Live slow, fast,
reverse, and release QA showed that this 0.055 interval reads as a brief chance
to absorb the completed Action Center—not an empty pause—so the ScrollTrigger
distance, release point, semantic boundaries, and overall timeline duration
remain unchanged.

The four bars continue to represent Applications, Interviews, Preparation,
and Action. Their individual grid tracks were already equal and changed only
tone, but their shared container lived inside the narrator whose chapter CSS
changed max-width and horizontal offset. As a result, the whole indicator
quietly resized and shifted between chapters. Chapter-specific width/offset
styling now applies only to the fixed-height copy stack; the progress row keeps
one full-column origin, total width, four equal segments, gap pattern, baseline,
and L1 vertical position. The active segment uses the existing accent while the
other three use the existing muted line tone. The old color transition was
removed so progress ownership resolves immediately with React at the frozen
24%, 46%, and 76% L2 boundaries. The bars remain decorative and
non-interactive; Static/reduced-motion layouts continue to use the four visible
numbered chapters instead of a redundant indicator.

At 1280×800, live measurements across all four chapters recorded the same
332.32px container and the same four 77.07–77.08px segment tracks at identical
coordinates. Full QA covered 1440×900, 1280×800, and 1024×768; Adapted covered
1280×650, 1024×700, 960×720, and 900×768; Static covered 768×1024, 390×844,
and 320×568. Every viewport had zero horizontal overflow. Full and Adapted kept
one pin spacer; Static kept none. Dark and light modes retained identical
geometry with visible muted segments and one clear active segment. Release QA
confirmed Action is complete before the former CTA interval, remains the sole
final owner through the end, releases before the footer, and restores directly
to Action when reversed.

Eight intentional baselines were refreshed: the desktop landing page, dark
Full and Adapted Action endpoints, the light Action endpoint, and four
light-theme full-page references at 320, 390, 768, and 1280px. No unrelated
snapshot changed.

Against L2, the production main entry remains 282.91 kB raw / 84.78 kB gzip.
The lazy landing chunk decreases from 160.70 / 56.33 to 159.66 / 56.15 kB
(-1.04 / -0.18), and CSS decreases from 110.88 / 18.21 to 110.64 / 18.15 kB
(-0.24 / -0.06). ESLint, TypeScript, all 186 Vitest tests, the 13-test focused
accessibility suite, production build, three hosting-header tests, focused
forward/reverse/release browser checks, and the complete Playwright/Axe matrix
pass (121 passed, 54 intentional project-filtered skips).

Regression boundary: hero CTA and demo flow, product stage and choreography,
E6 geometry, E7 Full/Adapted/Static thresholds and travel, E8 lifecycle
ownership, L1 21.5rem envelope and anchors, L2 4px crossfades and semantic
boundaries, one master timeline, one ScrollTrigger per active choreographed
mode, reduced-motion priority, pin/release ordering, and footer behavior are
unchanged. L3 stops here; no L4 work was introduced.

## 2026-09-01 — L2 lower-story narrative handoff polish

Replaced the Connected Workspace narrator's three instant whole-message swaps
with short, shared ownership handoffs. The previous copy changed at raw GSAP
positions `0.226`, `0.432`, and `0.714`, before React's normalized semantic
boundaries at `0.24`, `0.46`, and `0.76`. That made the product workspace and
narrative briefly describe different chapters, and a stopped or reversed scrub
could read as an abrupt replacement rather than a causal handoff.

Each transition now uses the same bounded model: the outgoing message moves up
4px and fades over 1.2% of normalized timeline progress, beginning 1.2% before
the chapter boundary; the incoming message starts 4px below, begins 0.4% before
the boundary, and settles over 1.2%. Outgoing copy uses `power1.out`; incoming
copy uses `power2.out`. The complete message moves as one unit, with no internal
stagger, horizontal travel, blur, scale, or extra motion authority. At the
boundary the outgoing owner is gone and the incoming owner is already legible,
while the overlap window remains too short for two competing headlines.

GSAP child positions are expressed in raw timeline time, whereas the existing
chapter selector reads normalized `timeline.progress()`. The handoff positions
therefore derive from `timeline.duration()` after the frozen product
choreography is assembled. This aligns visual ownership with the semantic
boundaries without moving any product tween, label, CTA event, or release
timing. Forward, reverse, and rapid multi-boundary scrubbing remain
deterministic because the same timeline owns both directions and React still
updates only when a chapter boundary is crossed.

The L1 21.5rem narrative envelope, four fixed text rows, progress placement,
CTA placement, Full/Adapted/Static capability model, E6 stage geometry, E7
travel values, one-timeline/one-ScrollTrigger ownership, reduced-motion
fallback, and product workspace choreography are unchanged. The only refreshed
visual baseline is the Preparation-to-Action frame: its old image paired
Preparation copy with an already-settled Action Center surface, while the new
baseline correctly gives both product and narrative to Action Center. L3 CTA
removal remains unimplemented.

Live QA covered all three handoffs in dark and light Full mode at 1280×800,
including reverse traversal and the narrow ownership window. Automated browser
coverage checks the same boundaries in Full 1280×800 and Adapted 900×680,
reverse restoration, rapid jumps, chapter semantics, and horizontal
containment. Static and reduced-motion rendering remain unaffected and are
covered by the complete accessibility/browser matrix.

Against the L1 baseline, the production main entry remains 282.91 kB raw /
84.78 kB gzip, CSS remains 110.88 / 18.21, and the lazy landing chunk remains
160.70 kB raw with gzip moving from 56.28 to 56.33 kB (+0.05). ESLint,
TypeScript, all 186 Vitest tests, the 13-test focused accessibility suite,
production build, three hosting-header tests, and the L2-focused browser tests
pass. The complete Playwright/Axe matrix initially reported only the intentional
Preparation-to-Action baseline change (120 passed, 54 project-filtered skips);
that single baseline was visually reviewed, refreshed, and its focused test
passed. The clean complete rerun passed 121 tests with 54 intentional skips.

Regression boundary: hero composition, lower-story words and chapter order,
chapter endpoints, workspace panel transforms and timings, L1 anchors,
responsive capability thresholds, CTA behavior, pin duration, release buffer,
footer ordering, route cleanup, and authenticated landing-chunk isolation are
unchanged.

## 2026-09-01 — L1 lower-story narrative anchoring

Stabilized the Connected Workspace narrator without changing its copy,
product workspace, chapter transitions, CTA, release sequence, or responsive
capability model. The previous desktop narrator already kept all four visual
chapter wrappers mounted in one overlaid CSS-grid cell and anchored the group
at `top: 2rem`; it was not vertically centering each active chapter. The
movement came from changing the entire narrator's width for each chapter.
Those width changes rewrapped every overlaid copy, changed the shared grid
track's maximum natural height, and moved the progress indicator and CTA that
followed the copy stack in normal flow. GSAP's existing 7px outgoing offset
was limited to the handoff and was not the settled-position cause.

The desktop copy stack is now a fixed 21.5rem narrative envelope. Every visual
chapter uses the same internal four-row grid: a 1rem chapter-label row, a 4rem
question row, a 7.5rem headline row, and the remaining body-copy region.
Existing typography and words remain unchanged. The label, question,
headline, and body therefore begin at stable vertical anchors even when a
question, title, or paragraph wraps differently. Progress remains the next
normal-flow row, 28px after the fixed envelope, so it no longer follows the
active copy's natural height.

The Action CTA remains immediately after progress and retains its existing
markup, timing, destination, disabled state, and GSAP entrance. Because the
copy envelope and progress row now establish the core stage geometry before
the CTA, Action's extra content cannot move the label, question, headline,
body, or progress anchors. L3's planned CTA removal was intentionally not
implemented.

Bounding-box QA compared all four settled chapters at 1440×900, 1280×800,
1180×800, 1100×800, 1024×900, and 1024×768 in Full mode, plus 1280×650,
1180×650, 1024×700, 1000×720, 960×720, 900×768, and 900×680 in Adapted mode.
Within each viewport, chapter label, question, headline, body, and progress
tops were identical across Applications, Interviews, Preparation, and Action
Center. Body-to-progress clearance remained 16–28px and every measured page
had zero horizontal overflow. Forward, reverse, and rapid-scrub coverage
continued to expose exactly one visual copy. Static checks at 768×1024,
390×844, and 320×568 retained four naturally flowing chapters, the existing
CTA, zero pin spacers, and zero overflow; desktop-only slot styling does not
apply to the fallback.

The component now exposes private data targets for the five narrative slots.
Unit coverage verifies four persistent copies and the copy → progress → CTA
order. Browser coverage asserts that all six major vertical anchors stay
within 1.5px of the Applications baseline in both Full and Adapted modes.
Seven intentionally affected lower-story snapshots were refreshed after dark
Full/Adapted and light Action review; unchanged Preparation and other frames
remained pixel-identical.

Against the completed hero-simplification baseline, the production main entry
remains 282.91 kB raw / 84.78 kB gzip. The lazy landing chunk is 160.70 / 56.28
(+0.18 / +0.05), and CSS is 110.88 / 18.21 (+0.63 / +0.10). ESLint,
TypeScript, all 186 Vitest tests, the 13-test focused accessibility suite,
production build, three hosting-header tests, and the complete Playwright/Axe
matrix pass (120 passed, 50 intentional project-filtered skips). The initial
parallel Vitest run had one five-second landing accessibility timeout; that
file passed 13/13 in isolation and the complete serialized rerun passed
186/186.

Regression boundary: `ConnectedWorkspaceVisual`, product dimensions and
transforms, E6 stage geometry, E7 Full/Adapted/Static queries and travel,
chapter labels/boundaries, one master timeline, one ScrollTrigger per active
choreographed branch, CTA timing, pin duration, release buffer, route cleanup,
and reduced-motion priority are unchanged. L2 text-handoff polish and L3 CTA
removal remain deliberately unimplemented.

## 2026-09-01 — Hero narrative simplification

Reframed the public landing hero around one product promise: HireFlux keeps an
opportunity connected to what comes next. The previous hero asked visitors to
operate a second four-stage product demo while the Connected Workspace section
below already provided the detailed mechanism. That duplication made the first
screen cognitively dense and blurred the distinction between the promise and
its proof. The hero now communicates the outcome in one compact Northstar Labs
composition; the lower scroll story remains the unchanged Applications →
Interviews → Preparation → Action Center proof.

The resolved composition keeps the shared Northstar Labs identity, Product
Designer role, location/work-mode metadata, and captured status. A restrained
Flux connection carries a concise provenance statement—“Interview complete ·
Preparation retained”—into one featured “Do now” follow-up due today. This is
deliberately not a miniature interview, preparation, or Action Center screen.
The visible caption summarizes the relationship as “One opportunity, connected
from capture to action,” while a semantic figure description provides the same
meaning without placing automatic motion in a live region.

Removed the hero-only Capture / Progress / Prepare / Act milestone controls,
pause/play/replay behavior, six-scene controller, managed autoplay timer,
manual stage selection, resolve bridge, keyed intermediate surfaces, and their
tests. The obsolete controller files and eight scene-specific visual baselines
were deleted. The landing story model now retains only the data shared by the
hero and lower proof plus the frozen lower-story chapter model. This cleanup
removed 836 net lines from the tracked text diff, including 235 lines of
obsolete hero CSS, without adding a dependency or public interface.

Motion is now one scoped, one-shot GSAP timeline with four readable phases:
opportunity at 0, connection at 0.28, action at 0.70, and settled at 1.28. The
opportunity settles first, the line and provenance establish causality, and the
action resolves last. React owns the persistent semantic composition; GSAP
only adjusts transform, opacity, line-dash, and emphasis on mounted targets.
The scoped context and timeline are reverted on unmount and remain isolated to
the lazy landing route. Reduced motion creates no GSAP context or timeline and
renders the identical resolved endpoint immediately.

Responsive live QA covered dark and light presentation at 1440×900, 1280×800,
1024×768, 900×768, 768×1024, 430×932, 390×844, and 320×568. The composition
remained contained with zero horizontal overflow, a clear opportunity →
provenance → action hierarchy, and no retired stage controls or intermediate
surfaces. At 320px the visual uses stacked geometry and omits the redundant
captured-status pill while preserving the opportunity metadata and complete
causal story. Direct load, reload, route-away cleanup, route re-entry, explicit
light/dark themes, and reduced-motion endpoint behavior were also checked.

Component-level screenshots were added for the resolved dark desktop-1280 and
light mobile-390 hero. The five intentionally affected full-landing baselines
were refreshed after visual review; no Connected Workspace endpoint or
transition baseline changed. `ScrollProductStory.tsx`, `scrollStoryConfig.ts`,
the lower timeline, chapter copy, breakpoints, CTA, release behavior, and E5–E8
story snapshots remain untouched.

Against the E8 baseline, the production main entry is 282.91 kB raw / 84.78 kB
gzip (-0.04 / -0.02), the lazy landing chunk is 160.52 / 56.23 (-21.66 /
-4.66), and CSS is 110.25 / 18.11 (-12.53 / -1.16). ESLint, TypeScript, all
186 Vitest tests, the production build, three hosting-header tests, and the
complete Playwright/Axe matrix pass (120 passed, 50 intentional
project-filtered skips). One unrelated tablet interview fixture/navigation
miss occurred in the first matrix run; its focused rerun passed, followed by a
clean complete 120-test rerun.

Final narrative verdict: the hero now makes one legible promise and stops. The
Connected Workspace section earns the detailed explanation as the visitor
scrolls, so the page reveals new information instead of replaying the same
four-state product tour twice.

## 2026-09-01 — E8 adversarial landing-story QA and defect correction

Completed the requested defect-finding pass against the frozen E5 scene
ownership, E6 stage geometry, and E7 Full / Adapted / Static capability model.
The review deliberately exercised exact media-query edges, large scrubbed
jumps, reverse traversal, repeated Full / Adapted / Static crossings, route
re-entry, reload, reduced motion, theme changes, unusual aspect ratios, and
mobile/static fallbacks. It found three reproducible P2 defects; no P1 defect
or design regression was found.

The first defect occurred at the documented inclusive Adapted edges. Chromium
reported a nominal 1023×720 or 1024×719 layout viewport while evaluating exact
integer `max-width: 1023px` or `max-height: 719px` media features as false due
to fractional CSS-pixel precision. Those two capable windows therefore fell
through to Static. The JavaScript capability query and its matching CSS media
query now use `1023.99px` and `719.99px` maxima. Post-fix checks select Adapted
at 1023×720, 1024×719, 900×768, 1000×680, and 1280×640; Full at 1024×720; and
Static at 899×768, 1000×679, and 1280×639.

The second defect was a semantic/visual desynchronization during long jumps.
React chapter state and the progress indicator followed raw ScrollTrigger
progress while the rendered master timeline intentionally trailed it through
the existing `scrub: 0.35`. A fast jump could consequently expose an Action
label while the visible scene and narrative were still Preparation. The
timeline now samples its own rendered progress through one `onUpdate` event
callback; the existing ref guard still commits React state only when a chapter
boundary is crossed. ScrollTrigger remains the sole scroll authority and does
not trigger per-frame React renders. Automated alternating jumps to 92%, 10%,
55%, 30%, and 98%, plus live forward/reverse checks, keep the visible narrative
and `data-active-chapter` synchronized throughout the scrub.

The third defect was a responsive lifecycle race exposed by repeatedly cycling
Full → Adapted → Adapted-at-the-other-edge → Full → Adapted. A stale cleanup
could reset a newer same-mode instance to Static, and separately registered
match-media callbacks could briefly leave a matching Adapted query without the
correct branch. The two conditions now share one `gsap.matchMedia()` condition
map and one branch selector. Each created branch receives a private ownership
token, so only the current branch may clear the root mode during cleanup. The
timeline builder, persistent DOM, one active timeline, one active
ScrollTrigger, owned cleanup, and reduced-motion no-GSAP path remain unchanged.

Adversarial viewport coverage included 1920×1080, 1920×800, 1600×700,
1536×864, 1440×900, 1440×600, 1366×768, 1280×900, 1280×720, 1280×640/639,
1152×720, 1025×720, 1024×721/720/719/700, 1023×720, 1000×680/679, 960×720,
901×768, 900×768/680/640, 899×768, 844×390, 800×430, 768×1024, 667×375,
600×800, 430×932, 390×844, 360×800, and 320×568. Every endpoint retained the
expected capability mode, one pin spacer for Full or Adapted and none for
Static, zero horizontal overflow, and the complete four-chapter fallback where
pinning is disabled. Repeated mid-story width and height thrashing left no
duplicate wrapper, stale branch, or escaped content.

Visual and motion QA covered all four lower-story endpoints, both handoff
regions, partial stops, fast jumps, slow progression, reverse and rapid
reversal, CTA dwell, pin release, and light/dark theme changes. The E5 hero
also settled correctly after rapid mixed stage selections with no visible
overlap or overflow. A development-only `data-flux-settled` probe did not
consistently flip after a live manual selection, but the rendered endpoint was
correct, production lifecycle coverage passed, no semantic behavior depends on
that private probe, and no user-visible defect was reproduced; it was therefore
not changed. Reload in the local harness returned to a clean Applications
endpoint, and the browser console contained no warnings or errors. Existing
screenshots remained correct, so E8 refreshes no visual baseline.

Against E7, the production main entry remains 282.95 kB raw / 84.80 kB gzip
(0.00 / +0.01). The lazy landing chunk is 182.18 / 60.89 (+0.10 / +0.05), and
CSS is 122.78 / 19.27 (0.00 / +0.01). No dependency, animation chunk, route
payload, or authenticated-route landing download was added. ESLint,
TypeScript, all 197 Vitest tests, production build, three hosting-header tests,
`git diff --check`, and the complete Playwright/Axe matrix pass (120 passed,
50 intentional project-filtered skips).

Final verdict: ready to feature-freeze. E5/E6/E7 visual endpoints and story
timing remain intact; E8 changes only capability-edge precision, semantic
timeline synchronization, lifecycle ownership, and regression coverage. No E9
is justified unless a new reproducible P1 usability or accessibility defect is
found.

## 2026-08-31 — E7 responsive choreography preservation

Replaced the lower Connected Workspace story's former binary responsive rule
with an explicit Full / Adapted / Static capability model. Previously the one
ScrollTrigger branch required at least 1024×720, so a capable 900×768 landscape
viewport and short-but-wide 1180×650 or 1280×650 windows immediately received
the four-card linear fallback. Width and height were both present in the old
query, but only as one hard gate; there was no intermediate composition. The
upper E5 hero uses its own responsive visual geometry and already remained a
progressive, persistent Northstar Labs story at these sizes, so E7 makes no hero
timing, ownership, or layout change.

Full choreography remains exactly the E6 experience at 1024px or wider and
720px or taller: the same persistent 36rem stage envelope and 32rem shell, one
master timeline, one ScrollTrigger, 2.5 viewport heights of travel, approved
chapter timing, CTA dwell, and release order. Adapted choreography activates
for 900–1023px viewports with at least 680px height, or viewports at least
1024px wide with 640–719px height. It runs the same timeline builder and
semantic scene definitions with configuration rather than a parallel story:
travel contracts to 2 viewport heights, horizontal entrances reduce from
48px to 32px (and supporting translations proportionally), vertical scene
entrances reduce from 30/12px to 20/8px, and the stage uses a compact 34rem
envelope with a 6.5rem navigation rail and tighter but readable Interview
internals. Narrative/product spacing remains at least 16px and the E6 shell
stays fully contained inside its stage.

Static fallback remains authoritative below 900px, below the mode-specific
height floors, and whenever reduced motion is requested. This deliberately
classifies 1024×600 and 1440×600 as Static: their width is ample, but a 36rem
minimum pinned stage plus browser chrome, narrative, CTA, and release space
would be vertically cramped. Reduced motion is encoded into both choreography
queries and remains higher priority than responsive capability, so no GSAP
timeline, ScrollTrigger, or pin spacer is created in that mode.

Both choreographed branches are registered through the existing scoped
`gsap.matchMedia()` lifecycle. Crossing Full → Adapted → Static and back reverts
the active branch, kills only its owned trigger and timeline, removes its pin
spacer and inline transforms through the enclosing context, then creates at
most one replacement. Focused browser coverage crosses the exact 900/899px and
640/639px edges, toggles reduced motion while Adapted is active, and leaves and
re-enters the landing route; each transition resolves to the correct mode with
zero duplicate pin wrappers or stale story instances.

Live dark-theme QA selected Full at 1440×900, 1280×800, 1180×800, 1100×800,
1024×768, and 1024×900; Adapted at 900×768, 1180×650, and 1280×650; and Static
at 1440×600, 1024×600, 768×1024, 430×932, 390×844, and 320×568. Adapted
Applications, Interviews, Preparation, and Action Center were exercised
forward, in reverse, at partial stops, with fast jumps and repeated direction
changes. At 900×768 the pinned stage measured about 837×640px, its product
envelope about 588×544px, and its shell about 580×512px with a 24px layout gap.
At 1280×650 the envelope remained 544px high and the shell about 842×512px.
Both retained one readable dominant scene, Northstar continuity, one pin
spacer, complete envelope containment, a visible CTA before release, and zero
horizontal overflow. The complete linear fallback remained readable and
unpinned at every constrained and reduced-motion size.

Against E6, the production main entry remains 282.95 kB raw / 84.79 kB gzip
(0.00 / -0.01). The lazy landing chunk is 182.08 / 60.84 (+1.00 / +0.25), and
CSS is 122.78 / 19.26 (+2.25 / +0.31). No dependency, separately emitted GSAP
chunk, or authenticated-route payload was added. ESLint, TypeScript, all 196
Vitest tests, production build, three hosting-header tests, `git diff --check`,
and the complete Playwright/Axe matrix pass (119 passed, 46 intentional
project-filtered skips). Two reviewed Adapted-only visual baselines protect the
Interviews and settled Action/CTA compositions; existing E5/E6 wide-desktop
baselines remain byte-for-byte unchanged.

E5 scene ownership, E6 stable-stage geometry, persistent DOM, chapter
boundaries, wide-desktop choreography, CTA/release ordering, one-timeline /
one-ScrollTrigger ownership, and reduced-motion semantics remain unchanged.

## 2026-08-31 — E6 stable Connected Workspace stage geometry

Completed the lower Applications → Interviews → Preparation → Action Center
geometry pass from the clean E5 baseline. The implementation keeps the existing
story, chapter boundaries, internal scene choreography, 2.5-viewport travel,
CTA/release sequence, one timeline, and one ScrollTrigger. The upper E5 hero and
the E7 responsive fallback strategy remain unchanged.

The collision was caused by the workspace shell owning two incompatible jobs.
It was both the product grid cell's layout box and the chapter-specific motion
target. CSS Grid reserved its untransformed bounds, while GSAP moved and scaled
the rendered shell from `0.975 / +14px` through `1.035`, `1.065 / -60px`, and
back to `1.01`. At 1440×900 the protected narrative/product gap fell from about
50px to 2.5px during Applications → Interviews and became negative during
Preparation; the visually scaled shell reached approximately 1,022px while its
layout allocation did not change. Action could therefore interpolate through
the narrative column even though the untransformed grid itself still fit.

E6 introduces a dedicated product-stage envelope in the existing product grid
cell. The envelope is 36rem high, clips visual escape, and vertically centers a
32rem full-width workspace shell with a small internal inset. The shell now
retains `x: 0`, `y: 0`, `scale: 1`, and a centered transform origin throughout
the entire master timeline. Applications, Recent Opportunities, Technical
Screen, Preparation, retained history, and Action Center remain persistently
mounted and continue using their approved scene-local transforms, proportions,
clipping, and stacking inside that common coordinate system. The scene depth
still changes; the page-level product footprint no longer does.

Live rendered QA covered 1440×900, 1280×800, 1280×720, and 1024×768, including
settled states, handoff freeze frames, forward/reverse traversal, rapid
direction changes, and Action resolution. At the 1440 Applications → Interviews
midpoint the shell measured approximately 951.5×512px, retained an identity
matrix, stayed inside the envelope, and preserved about 50.2px of copy gap. At
1280 the shell remained approximately 836.7×512px and Action preserved about
41.9px of gap at both tested heights. At 1024 it remained approximately
625.7×512px and Action preserved about 46.8px. Every measured state had zero
horizontal overflow, one pin spacer, and complete envelope containment. The
new focused browser assertions protect a minimum 16px narrative gap, constant
shell origin and dimensions, identity outer transform, and all four envelope
edges at endpoints and high-risk handoffs. Nine lower-story dark/light visual
baselines were refreshed after direct review; no hero baseline changed.

Against E5, the production main entry remains 282.95 kB raw / 84.80 kB gzip,
the lazy landing chunk is 181.08 / 60.59 (-0.39 / -0.09), and CSS is 120.53 /
18.95 (+0.02 / 0.00). No dependency or additional animation chunk was added.
ESLint, TypeScript, the focused geometry tests, all 195 Vitest tests, production
build, three hosting-header tests, `git diff --check`, and the complete
Playwright/Axe matrix pass (118 passed, 42 intentional project-filtered skips).
A parallel Vitest run briefly exceeded the landing accessibility case's
existing five-second timeout by about 90ms; that file passed 13/13 directly and
the serialized full suite passed 195/195 without changing the timeout or test.

E5 scene ownership remains mechanically and visually intact. E7 breakpoint,
tablet, phone, short-height, and fallback choreography work was deliberately
left untouched.

## 2026-08-31 — E5 hero scene ownership and overlap cleanup

Completed a visual-state ownership pass only for the upper Capture → Context →
Progress → Prepare hero. The lower Connected Workspace sequence, E4 desktop
geometry, 2.5-viewport travel, CTA and release timing, breakpoints, and route
architecture remain unchanged.

The overlap was caused by three ownership ambiguities rather than one long
fade. The persistent Northstar container also carried capture-only metadata
indefinitely; the Context surface and Technical screen crossfaded while both
were readable; and the complete Technical screen remained at full prominence
while Preparation expanded beneath it. On dark surfaces, those technically
valid opacity ranges read as accumulated interface layers.

Northstar Labs identity and role now explicitly own the persistent opportunity
surface. Capture metadata, its Organized affordance, and Context are
scene-owned and yield over 0.22 seconds at Progress. The Applied status exits
over 0.14 seconds before the Interview status resolves. The Technical screen's
solid outer surface takes ownership 0.14 seconds into that handoff, while a
separate content target resolves over the normal 0.32-second state timing.
This retains continuity without allowing Context and the incoming interview to
compete at full strength.

During Progress → Prepare, the Technical screen becomes provenance instead of
remaining a second primary card. Its date detail exits over 0.18 seconds, its
content settles at 80% internal opacity, and the surface contracts to
`scaleX(0.96) scaleY(0.86)`, `y: -7px`, and 72% outer opacity. Preparation then
takes solid ownership after a 0.14-second handoff and opens through the existing
clip/scale choreography. The persistent Northstar identity and Interview
status remain the connective tissue; obsolete capture metadata, Context, and
full-strength interview chrome do not.

Live endpoint measurements confirmed Capture with capture metadata/status at
full strength and later surfaces hidden; Progress with metadata and Context at
zero while the Technical screen and its content are fully visible; and Prepare
with the Preparation surface at full strength while the interview is a 72%
supporting strip, its content is 80%, and its date detail is hidden. Repeated
Capture → Prepare → Progress reversals and rapid mixed selections settled to
the requested endpoint with no stale Context or Preparation UI and no
horizontal overflow. Dark desktop and light mobile Prepare frames were
reviewed and only their intentional visual baselines were refreshed.

Reduced-motion endpoint CSS now follows the same ownership model without
creating a GSAP lifecycle: later stages hide capture metadata and Context, and
Prepare/Resolve render the interview as subordinate provenance. Existing
Strict Mode cleanup, one persistent DOM composition, one hero timeline, and
target-tween cancellation remain intact.

Against E4, the production main entry remains 282.95 kB raw / 84.81 kB gzip.
The lazy landing chunk is 181.47 / 60.68 (+0.67 / +0.15), and CSS is 120.51 /
18.95 (+0.79 / +0.10). No dependency or extra animation chunk was added.
ESLint, TypeScript, all 195 Vitest tests, the production build,
hosting-header tests, `git diff --check`, and the complete Playwright / Axe
matrix pass (118 passed, 42 intentional project-filtered skips).

E6 lower-story geometry and E7 responsive choreography concerns were
deliberately left untouched.

## 2026-08-31 — E4 final transition integrity and viewport composition polish

Completed the landing page's final motion pass without changing the approved
story, hero, chapter boundaries, 2.5-viewport travel, CTA timing, release
buffer, or one-timeline / one-ScrollTrigger ownership. Timeline initialization
now excludes the initial Applications panel, narrative, and navigation state;
their explicit CSS endpoint remains authoritative until the later states begin.
Applications is therefore complete on first paint, before the pin, after
reverse scrolling above the trigger, and after rapid direction changes. The
desktop thesis-to-story gap is 48px, with no added entrance animation.

Applications now compresses spatially from raw timeline `0.08–0.21` while its
opacity stays strong until `0.17–0.21`. Recent opportunities begins at `0.095`,
the connector and node at `0.12` / `0.13`, and the Technical screen's solid
outer surface at `0.15`. A new private interview-content target resolves from
40% to full opacity through `0.33`, keeping the product canvas opaque while the
internal hierarchy forms. At normalized progress `0.25`, live measurements
showed shell opacity `1`, Recent opportunities `1`, Technical screen surface
opacity `1`, and interview-content opacity approximately `0.92` at 1280×900
dark, `0.92` in light mode, and `0.88` at 1024×768. Northstar remains traceable
through the selected context row and connector, without two full-strength
screens.

The Preparation → Action handoff now uses the same solid-surface principle.
Preparation contraction and retained history establish from `0.655`, the
Action surface becomes opaque at `0.67` and expands through transform and
clipping, its content resolves from 45% over `0.68–0.79`, and priorities retain
their approved `0.70` / `0.735` entrances. Live continuous-scroll inspection
initially found approximately 18% residual Preparation opacity in the open
space at the true `0.81` midpoint; tightening only the handoff reduced it to
approximately `0.02%`, while retained history measured `95%` and Action content
`87%`. Forward, reverse, and rapid-reversal passes keep one readable surface
and preserve the E3 endpoint, CTA entrance at `0.80–0.88`, and final dwell.

Only the Connected Workspace proof uses the wider composition. Its container
now caps at 90rem and the `xl` grid uses `0.48fr / 1.22fr` with a 24px gap;
1024px retains the prior grid and internal density. The initial shell measured
approximately 823px at 1280×900 and 935px at 1440×900, expanding to about
1022px at the 1440px Preparation peak without horizontal overflow. The
1024×768 shell remains approximately 618px wide. This uses the available
desktop canvas more fully while keeping the product bounded and the narrative
legible.

Live dark-theme QA covered first arrival, continuous slow/normal traversal,
partial stops, forward, reverse, and rapid reversals at 1440×900, 1280×900,
and 1024×768; light-mode QA covered the Applications → Interviews handoff at
1280×900. CTA dwell and release remain ordered: the CTA is settled while the
stage is fixed, the stage returns to relative positioning immediately after
the owned trigger end, and the footer first appears only after release. At
1024×700, 768, 390, and 320, all four chapters remain in normal flow with zero
pin spacers and no horizontal overflow. Reduced motion retains the tested
complete linear fallback. The hero was rechecked at its existing progression
points and needs no E4 adjustment.

Against E3, the production main entry remains 282.95 kB raw / 84.80 kB gzip.
The lazy landing chunk is 180.80 / 60.53 (+0.38 / +0.10), and CSS is 119.72 /
18.85 (+0.29 / +0.05). No dependency or separately emitted GSAP chunk was
added. ESLint, TypeScript, all 193 Vitest tests, the production build,
hosting-header tests, `git diff --check`, and the complete Playwright / Axe
matrix pass (118 passed, 42 intentional project-filtered skips).

The landing experience is now feature-frozen. No E5 or further landing motion
phase should be proposed unless live use reveals a genuine P1 usability or
accessibility defect.

## 2026-08-30 — E3 Action Center pullback, CTA resolution, and pin release

Completed only the Preparation → Action Center portion of the Connected
Workspace arc. E1 and E2 retain their approved geometry and timing, with
Preparation remaining the spatial peak at `scale: 1.065`, `y: -6px`, and
approximately `x: -51px` at 1024px / `x: -60px` at 1440px. E3 now relaxes the
same persistent shell to `scale: 1.01`, `y: 2px`, and
`x: -clamp(16px, 1.5vw, 22px)`, producing the intended broad → focused →
deepest-focus → broad arc without returning to the initial Applications
geometry.

Preparation now resolves causally instead of disappearing in a 45ms fade. Its
checklist and supporting modules demote first, the focused surface contracts
toward its provenance, and a retained “Technical screen complete · Preparation
retained” history strip forms before the broader priorities take over. Live
midpoint inspection exposed and corrected the former empty-shell/ghosting frame:
at the final transition midpoint the history strip is approximately 99%
established, Action Center is approximately 93% established, Preparation is
below 1% opacity, and exactly one narrative copy is readable. Reverse and rapid
direction changes restore the focused Preparation surface without stale Atlas
or Harborline content.

The desktop Action Center now uses a differentiated hierarchy. Northstar Labs
is the featured “Do now” / “Due today” row and keeps its interview and
preparation provenance; Atlas Systems and Harborline are quieter “Waiting” and
“Review later” rows. The CTA remains below the narrative progress indicator,
enters after Action Center establishes its hierarchy, reaches approximately 99%
opacity before release, and reads as the consequence of the resolved journey
rather than a separate product-mockup control.

The ScrollTrigger distance remains exactly 2.5 viewport heights. The desktop
release buffer is now `max(10rem, calc(100svh - 48rem))`, still bounded to this
section and containing no visual content. Live measurements at 1440×900 and
1280×900 put the footer's first visible pixel about 44px after the trigger end;
at 1024×768 the margin is about 177px. Immediately before the trigger end the
stage is fixed and the footer is outside the viewport; immediately after it the
stage is relative, and it remains unpinned when the footer first appears.

Live dark-theme QA covered the Preparation endpoint, E3 midpoint, settled
Action endpoint, slow/normal/fast movement, partial stops, reverse and rapid
reversal, CTA dwell, and release at 1440×900, 1280×900, and 1024×768. Light-mode
Action coverage and the new midpoint baseline were reviewed visually. At 768,
390, 320, and 1024×700, all four chapters remain in normal flow with zero pin
spacers and no horizontal overflow. Reduced motion continues to use the tested
complete linear fallback, and the hero remains unchanged.

Against the approved E2 build, the production main entry remains 282.95 kB raw /
84.80 kB gzip. The lazy landing chunk is 180.42 / 60.43 (+2.71 / +0.24), and CSS
is 119.43 / 18.80 (+0.27 / +0.02). GSAP and ScrollTrigger remain inside the lazy
landing chunk; no dependency or separate GSAP chunk was added. ESLint,
TypeScript, all 193 Vitest tests, the production build, hosting-header tests,
`git diff --check`, and the complete Playwright/accessibility matrix pass (118
passed, 42 intentional project-filtered skips).

## 2026-08-30 — E2 Interviews to Preparation spatial peak

Extended the approved E1 body-story language only through Interviews →
Preparation. The settled Interviews endpoint remains `scale: 1.035` with its
Recent opportunities context and Northstar handoff intact. Preparation now
moves the same persistent shell an additional 10–14px inward, reaching roughly
`x: -51px` at 1024px and `x: -60px` at 1440px, `y: -6px`, and `scale: 1.065`.
Together with a narrative width reduction from 92% in Interviews to 78% in
Preparation, this gives the product approximately three quarters of the
meaningful desktop story area without turning it into a viewport-filling zoom.

The full interview surface now compresses and fully demotes while a compact
Northstar Labs / Technical screen / date header settles as provenance. The
Preparation surface opens beneath it through bounded translation, vertical
expansion, clipping, and opacity. Its former equal-column card treatment was
reorganized into a clear hierarchy: readiness state, a dominant focused
checklist, candidate question, and supporting inherited context. The expanded
surface uses the added space for working content instead of filler, and receives
only a modest shadow increase for foreground separation.

Live midpoint QA initially found a dark, nearly empty shell: the provenance
header was only partly established while Preparation had not meaningfully
opened. The structural handoff and internal content entrance were moved earlier
within the same timeline. At the corrected midpoint the full interview is
non-readable, the compact interview header is approximately 95% established,
and the Preparation surface is approximately 73% established, so the frame
reads as one workspace transforming rather than two opaque screens or an empty
crossfade. Reverse scrolling restores the full interview, Recent opportunities,
and the E1 shell endpoint; rapid direction changes settle without stale
Preparation modules.

Live dark-theme QA covered slow, normal, fast, partial-stop, reverse, and rapid
reversal behavior at 1440×900, 1280×900, and 1024×768. The 1024 endpoint has no
internal vertical clipping, all three desktop sizes have no horizontal overflow,
and the refreshed visual coverage adds the Interviews → Preparation midpoint.
Short desktop height, 768px tablet, 390px, and 320px continue to render the four
normal-flow static chapters with no pin wrapper or overflow. Reduced motion
continues to create no GSAP lifecycle through the existing tested fallback.
Applications → Interviews, Preparation → Action Center, Action Center, CTA,
hero behavior, chapter boundaries, 2.5-viewport travel, and the one-timeline /
one-ScrollTrigger lifecycle remain unchanged.

Against the approved E1 build, the production main entry remains 282.95 kB raw /
84.80 kB gzip. The lazy landing chunk is 177.71 / 60.19 (+1.46 / +0.30), and CSS
is 119.16 / 18.78 (+0.84 / +0.10). No dependency or separate GSAP chunk was
added. ESLint, TypeScript, all 193 Vitest tests, production build,
hosting-header tests, `git diff --check`, and the complete Playwright /
accessibility matrix pass (117 passed, 38 intentional project-filtered skips).

## 2026-08-30 — E1 Applications to Interviews spatial proof (redone)

Rebuilt only the desktop Applications → Interviews handoff after reviewing the
first E1 attempt as provisional. Applications remains a broad, right-weighted
three-opportunity surface at `x: 14`, `y: 8`, `scale: 0.975`. As focus narrows,
the shell travels inward by 44–60px overall and grows to `scale: 1.035`; the
visual change is carried primarily by panel compression and expansion rather
than a full-surface crossfade.

The Applications panel now compresses and becomes non-readable while the Recent
opportunities strip settles into its supporting column. A short, restrained
Northstar handoff line connects the selected Northstar row to the expanding
Technical screen. The interview surface enters from the released right region
with bounded translation and horizontal expansion, reaching full prominence
only near the settled Interviews endpoint. Atlas and Harborline remain visible
as context but no longer compete with the active interview.

Live slow-scroll QA exposed and corrected three midpoint defects: a faint
compressed Applications ghost, double-exposed narrative copy, and a brief blank
narrative caused by the timeline's normalized `0.94` endpoint. Applications is
now hidden before it can ghost behind Recent context; exactly one chapter copy
is readable; and the decorative copy switches atomically at the existing 24%
semantic boundary while product transforms continue smoothly. Reverse and rapid
direction changes restore authoritative endpoint visibility without stale
surfaces.

Preparation, Action Center, the hero, chapter boundaries, 2.5-viewport travel,
one-timeline/one-ScrollTrigger ownership, release behavior, lazy-route isolation,
and mobile/tablet/short-viewport/reduced-motion fallbacks remain unchanged. The
visual baselines now include the broad Applications endpoint, a true partial
handoff, and the settled Interviews endpoint. Browser assertions verify outer
prominence change, hidden outgoing UI, retained context, one readable narrative,
reverse restoration, overflow, and fallback behavior.

Against the pre-E1 spatial-pass baseline, the production main entry remains
282.95 kB raw / 84.80 kB gzip. The lazy landing chunk is 176.25 / 59.89
(+0.97 / +0.24), and CSS is 118.32 / 18.68 (+0.21 / +0.05). The connector uses
existing color/opacity utilities; no dependency or separate GSAP chunk was
added. ESLint, TypeScript, all 193 Vitest tests, hosting-header tests, focused
desktop proof coverage, and the complete browser/accessibility matrix pass.

## 2026-08-30 — Connected Workspace spatial choreography refinement

Refined only the desktop Connected Workspace body story so its persistent
HireFlux shell now reallocates attention across Applications, Interviews,
Preparation, and Action Center. The chapter model, candidate data, one scoped
GSAP timeline, one timeline-owned ScrollTrigger, responsive and reduced-motion
fallbacks, lazy landing boundary, and hero choreography remain unchanged.

Applications is now a compact broad-search surface with a restrained Northstar
selection treatment rather than a tall mostly empty card. The shell begins
slightly right-weighted, shifts inward for Interviews, reaches its largest and
most central state for Preparation, then relaxes outward for Action Center.
The bounded desktop transform range is 40px horizontally with a 3.5% peak
scale increase. Supporting opportunity context narrows for Interviews,
preparation gains the largest work surface, and Action Center restores the
three-priority view with its CTA as the resolution of that movement.

The narrative column now uses a flow stack: layered visual copy, the four-step
indicator 28px below it, and the final CTA below the indicator. Chapter-specific
width/offset changes bring the text closer to the product as focus narrows.
Panel handoffs now fully demote outgoing surfaces before incoming surfaces use
the same region, with explicit visual stacking to prevent readable double
exposure at partial scroll stops.

Desktop pin travel is now 2.5 viewport heights. A viewport-derived release
buffer after the pinned stage gives the final Action Center and CTA enough
document headroom to settle and unpin before the footer enters; it adds no
content and is not rendered in the mobile, tablet, short-viewport, or
reduced-motion fallback.

The clean pre-change production baseline was main 282.95 kB raw / 84.80 kB
gzip, lazy landing 173.99 / 59.34, and CSS 117.27 / 18.47. After this pass the
main entry remains 282.95 / 84.80, the lazy landing chunk is 175.28 / 59.65,
and CSS is 118.11 / 18.63. No dependency or separate GSAP-related chunk was
added. The full 193-test Vitest suite and the full Playwright/accessibility
matrix (117 passed, 38 intentionally project-filtered skips), plus ESLint,
TypeScript, the production build, and hosting-header tests pass. Refreshed
baselines cover Applications, Interviews, Preparation, Action Center, and
light-mode Action Center.

## 2026-08-29 — Connected Workspace body-story redesign

Replaced the rejected body-level Northstar progression with a broader product
story: Applications → Interviews → Preparation → Action Center. The hero remains
the detailed one-opportunity narrative. In the body, Northstar is one compact
row beside Atlas Systems and Harborline, and the persistent HireFlux shell now
reallocates its navigation, primary workspace, and supporting context as the
visitor moves through the candidate's wider search.

The redesign preserves the lazy landing boundary, exact GSAP dependency,
`gsap.matchMedia()` lifecycle, one scoped timeline, one timeline-owned
ScrollTrigger, React boundary-only semantic state, and the existing desktop,
short-viewport, tablet, mobile, and reduced-motion split. The full body Flux
Rail, hero-sized application shell, static single-opportunity endpoints, and
3.4-viewport scroll assumption were retired. Desktop starts at 2.75 viewport
heights with chapter ranges at 0%, 24%, 46%, and 76%. The strongest handoff
compresses interview details into a contextual header while the preparation
workspace opens beneath it. Preparation then becomes retained history as three
differentiated Action Center priorities bring the whole search back into view.

The former late standalone CTA was removed. `Start Demo Workspace` now appears
inside the final story composition as Action Center settles and remains in the
normal document flow after pin release; the same action follows the final
normal-flow chapter on non-pinned layouts. The hero's incoming referral cue was
moved into a reserved strip above application identity, preventing transient
Capture copy from sharing the company-information region without changing the
rest of the hero choreography.

Implementation review deliberately reused authenticated product language—row
hierarchy, restrained statuses, contextual interview detail, readiness, and
Action Center provenance—without importing authenticated components or backend
policy into the marketing feature. Focused tests cover the four workspace
endpoints, three-opportunity model, differentiated priorities, CTA wiring,
semantic forward/reverse boundaries, reduced-motion fallback, and owned GSAP
cleanup. Live QA corrected two transition issues discovered between endpoints:
chapter copy briefly disappeared before Interviews became dominant, and an
early clipping transition could crop interview or preparation content. The
final choreography overlaps copy handoffs and uses bounded transform/opacity
reallocation so every intermediate stop remains legible.

The final production build keeps the main entry effectively unchanged at
282.95 kB raw / 84.80 kB gzip (baseline 282.87 / 84.76). The lazy landing chunk
is 173.99 / 59.34 kB (baseline 167.64 / 58.24), while deleting the retired body
rail/static endpoint CSS reduces the global stylesheet from 124.65 / 18.92 kB
to 117.27 / 18.47. ESLint, TypeScript, all 193 Vitest tests, the production
build, hosting-header tests, and `git diff --check` pass. The complete 155-case
Playwright/accessibility matrix produced 116 passes and 38 intentional viewport
skips; one unrelated desktop-1024 long-content fixture timed out once and passed
immediately in isolated rerun. Browser review covered dark/light 1280, 1024,
768, 390, and 320 layouts, pinned progression, reverse/fast traversal, release,
CTA timing, breakpoint recreation, reduced motion, overflow, and Axe contrast.

## 2026-08-29 — Final landing-page polish

Completed the final refinement pass after the Phase D experience audit without
adding or retiming motion. The hero, six-scene GSAP choreography, single pinned
body timeline, 3.4-viewport scroll distance, Flux Rail geometry, CTA, and all
reduced-motion and responsive fallbacks remain architecturally unchanged.

The body story now explains why continuity matters instead of repeating the
hero's overview. Its framing changed from generic product proof to a connected
workflow, and the four chapters now focus on decision-ready source context,
attached application history, informed interview preparation, and a next action
grounded in saved preparation. Northstar Labs remains the single continuous
example. The body composition's closing caption now reinforces retained context
rather than repeating the hero's “connected from capture to action” language.

Light-mode hierarchy was refined only inside the body story. The desktop and
static artboards now have clearer tonal separation from the page, persistent
product panels have more deliberate border contrast, Context, Interview,
Preparation, and Action surfaces receive restrained semantic tints, and the
inactive rail base and neutral stage nodes remain visible without increasing
stroke weight or accent saturation. Dark-mode styling is unchanged. Mobile copy
was shortened while preserving all four candidate questions, Northstar identity,
chapter endpoints, and static product visuals; the 320-pixel layout remains free
of horizontal overflow and retains 44-pixel hero controls.

Live browser review covered dark and light desktop at 1280 pixels, the complete
pinned progression and release, 768-pixel tablet, 390-pixel mobile, and
320-pixel narrow mobile. Intentional landing and body-story snapshots were
refreshed. ESLint, TypeScript, all 192 Vitest tests across 27 files, the
production build, all three hosting-header tests, and the complete 155-case
Playwright/accessibility matrix passed (117 passed and 38 intentional viewport
skips). The browser matrix reconfirmed reduced-motion completeness, Axe results,
responsive containment, theme persistence, and authenticated-route isolation.

Compared with the Phase D baseline, the main entry remains 282.87 kB raw /
84.76 kB gzip. The lazy landing chunk changes from 167.34 kB / 58.21 kB gzip to
167.64 kB / 58.24 kB gzip. CSS changes from 120.18 kB / 18.59 kB gzip to
124.65 kB / 18.92 kB gzip. The increase is confined to copy and scoped
light-mode story styling; no dependency or runtime animation architecture was
added, and direct authenticated entry still downloads no landing, GSAP, or
ScrollTrigger assets.

## 2026-08-29 — Phase D ScrollTrigger product story

Replaced the landing page's three-card proof selector with one continuous body
story for Capture → Progress → Prepare → Act. The Northstar Labs application,
Flux Rail, interview, preparation workspace, history proof, and Action Center
remain part of one persistent composition. Context is the first part of the
Progress range and Resolve completes the Prepare range before Act becomes
dominant. The independently controlled Phase C hero was not redesigned or
retimed.

The body story owns one `gsap.matchMedia()` lifecycle, one scoped GSAP context,
one master timeline, and one timeline-owned ScrollTrigger. It activates only at
1024 pixels and wider, 720 pixels and taller, and no motion reduction. The
stage pins at the viewport top for 3.4 viewport heights with a 0.35-second scrub,
uses labeled Capture, Context, Progress, Prepare, Resolve, Act, and settled
positions, and updates React chapter state only when the four semantic ranges
change. Native scrolling, pin spacing, and normal document release remain in
control; no snapping, observers, scroll listeners, smooth-scroll library, Flip,
MotionPath, or additional animation dependency was added.

Tablet, mobile, short-height, and reduced-motion presentations use a complete
normal-flow four-chapter layout with static endpoint visuals and no ScrollTrigger
or pin wrapper. Copy remains available in semantic order without live-region
scroll narration. The CTA and footer remain outside the pin, while the settled
Act composition stays visible as the pin releases.

Live browser QA found and corrected four implementation issues: the existing
section-reveal transform initially offset the fixed pin, the rail crossed the
Context shelf at 1024 pixels, the incoming Capture cue remained faintly visible
behind the organized record, and partial application opacity lowered transient
light-mode contrast. The proof wrapper now avoids the transformed reveal,
scroll-specific rail geometry has more separation, Capture resolves earlier,
and persistent application text stays fully opaque. Dark/light desktop, 1024,
768, 390, and 320-pixel states were reviewed, including reverse traversal,
release, and breakpoint changes.

Final validation passed ESLint, TypeScript, all 192 Vitest tests across 27
files, the production build, all three hosting-header tests, and the complete
155-case Playwright matrix (117 passed and 38 intentional viewport skips).
Browser coverage includes Axe, reduced motion, light/dark rendering, pin start
and release, fast/slow/reverse progression, 1280 → 768 → 1280 cleanup, overflow,
CTA/footer access, focused visual baselines, and authenticated-route network
proof. `git diff --check` passed with only Windows line-ending notices.

Compared with Phase C, the main entry remains unchanged at 282.87 kB raw /
84.76 kB gzip. The lazy landing chunk grows from 112.93 kB / 38.04 kB gzip to
167.34 kB / 58.21 kB gzip, and CSS grows from 114.44 kB / 18.03 kB gzip to
120.18 kB / 18.59 kB gzip. ScrollTrigger is folded into the lazy landing chunk;
there is no separate animation chunk, and direct authenticated entry still
requests neither the landing code nor GSAP/ScrollTrigger.

## 2026-08-29 — Phase C complete Flux Rail hero journey

Extended the landing-only Flux Rail proof into the complete finite hero story:
Capture → Context → Progress → Prepare → Resolve → Act. React remains the
semantic authority, the four accessible user controls remain Capture, Progress,
Prepare, and Act, and the existing scoped GSAP timeline now owns all six
internal choreography endpoints. The story autoplays once to Act and stops;
manual selection, pause, play, replay, reverse retargeting, Strict Mode cleanup,
and reduced-motion static endpoints remain deterministic.

Capture now begins as compact incoming referral data, forms the persistent
Northstar Labs application shell, attaches metadata and Applied status, and
activates the rail origin. The previous detached confirmation card was removed;
organization resolves inside the application record. Context expands from that
same record with location, compensation, follow-up timing, and decision context.
Progress and the protected Progress → Prepare handoff retain the Phase B
application-to-interview-to-preparation continuity.

Resolve completes readiness without celebration, changes two-of-three to
three-of-three, and preserves a preparation-history proof. Resolve → Act draws
the final rejoin segment, compacts the completed interview/preparation evidence,
and settles a credible Action Center instruction: send a thoughtful follow-up.
The rail gained restrained diamond junctions, a branch/rejoin endpoint, and
Capture-stage journey labels. Light surfaces received clearer separation and
controlled depth, while 320-pixel layouts drop redundant status chrome before
truncating the role or action meaning.

Live browser QA at desktop, 390, and 320 pixels caught and corrected a Context
shelf collision, an overlapping Act history layer, and narrow role compression.
Stable Capture, Progress, Prepare, and Act baselines now cover dark desktop 1280
and light mobile 390. Existing landing baselines changed only for the completed
hero composition. ScrollTrigger, pinned scrolling, body-story choreography,
path morphing, and additional animation systems remain out of scope.

Final validation passed ESLint, TypeScript, 188 Vitest tests across 26 files,
the production build, three hosting-header tests, and all 135 Playwright cases
(112 passed and 23 intentional viewport skips). Browser coverage includes Axe,
reduced motion, light/dark rendering, 320/390/768/1024/1280 layouts, overflow,
route cleanup, keyboard controls, and proof that authenticated entry does not
request the lazy landing/GSAP dependency graph. `git diff --check` passed with
only Windows line-ending notices.

Compared with Phase B, main JS remains effectively isolated at 282.87 kB raw /
84.76 kB gzip. The lazy landing chunk grew from 105.75 kB / 36.77 kB gzip to
112.93 kB / 38.04 kB gzip, and CSS grew from 105.38 kB / 17.31 kB gzip to
114.44 kB / 18.03 kB gzip. No new dependency or separate animation chunk was
introduced.

## 2026-08-29 — Phase B Flux Rail visual proof

Implemented the approved Phase B landing-page proof as commit `e36350d`
(`Implemented flux Rail, React and GSAP confined to lazy landing`). This was a
landing-only presentation change: the authenticated workspace, backend/API
contracts, demo identity behavior, persistence, and body proof section were
left unchanged.

### Process and implementation

Started from the Phase A landing architecture and kept React as the semantic
state authority. The landing story now has a centralized seven-stage narrative
model, a four-control visible milestone sequence, and a deterministic controller
whose normal autoplay runs Capture → Progress → Prepare once and settles. Act
remains manually selectable as the static Phase A presentation; reduced-motion
users start at Act, can explore the static stages, and never receive autoplay.

Added the exact `gsap@3.15.0` dependency only to the lazy landing dependency
graph. `FluxStoryVisual` owns one paused, labeled GSAP timeline inside a scoped
context, while `FluxRail` supplies stable responsive SVG geometry and testable
animation targets. The persistent Northstar Labs opportunity, application
identity, interview node, branch, marker, and preparation tray now make the
causal sequence legible: Capture → application progress → interview →
preparation. Retargeting kills only the prior targeting tween, and unmount or
reduced-motion cleanup kills the timeline and reverts scoped inline styles.

The implementation deliberately uses bounded transforms, opacity, SVG dash
offsets, clipping, and progress width. It does not add ScrollTrigger, pinned
scrolling, path morphing, MotionPath, observers, a second animation authority,
or continuous chart/page motion. Act remains the explicit stopping point for
the static fallback until a later phase is approved.

Live in-app-browser QA was used to inspect Capture, Progress, Prepare, reduced
motion, and narrow layouts. The first mobile pass exposed clipping in the
Prepare tray; the bounded artboard height and continuity-panel offsets were
adjusted, then rechecked at the supported 320, 390, 768, 1024, and 1280 pixel
widths. Six focused Flux Rail baselines were added for dark desktop 1280 and
light mobile 390; existing landing baselines were refreshed only for the
intentional hero change.

### Validation and bundle evidence

The focused landing unit suite passed 21 tests, including story-model ordering,
controller boundaries, persistent semantic nodes, tween retargeting, reduced
motion, Strict Mode cleanup, and static Act fallback. The full frontend suite
passed 187 tests. ESLint, TypeScript checking, the production build, the full
Playwright/accessibility matrix (135 cases: 112 passed and 23 intentional
skips), hosting-header tests, and `git diff --check` also passed. Browser checks
covered keyboard/ARIA controls, overflow, themes, reduced motion, route-away
cleanup, and authenticated chunk isolation.

The recorded Phase A baseline was main JS 282.83 kB raw / 84.74 kB gzip,
landing JS 23.12 kB / 6.84 kB gzip, and CSS 99.75 kB / 16.56 kB gzip. Phase B
measured main JS at 282.83 kB / 84.74 kB gzip, the lazy `LandingPage` chunk at
105.75 kB / 36.77 kB gzip, and CSS at 105.38 kB / 17.31 kB gzip.

Phase A had no dedicated landing chunk before the split; Phase B emits the
lazy `LandingPage` chunk and no separate GSAP chunk because GSAP is folded into
that lazy feature chunk. Production-browser network assertions confirmed the
authenticated dashboard does not request either landing or GSAP assets, while
the public root requests the landing chunk.

### Review outcome

The rail is materially stronger than the prior keyed card swap because the
application remains spatially present while the marker, branch, interview, and
preparation tray establish a readable chain of causality. The Progress →
Prepare handoff is strong enough to continue the concept, subject to product
review before adding the later Context, Resolve, Act choreography, or any
scroll-driven/pinned behavior. The deliberate open limitation is that Act is
still static and the proof section remains manually driven.

## 2026-08-29 — Applied-to-Draft correction

Added one controlled backward correction to the server-owned application
workflow: an `APPLIED` opportunity can now return to `DRAFT` when it was marked
applied by mistake. The correction clears the current `applied_date`, preserves
the immutable submission and milestone history, resets the current stage clock,
increments the version, and records correction-aware activity metadata.

Pipeline drag-and-drop, keyboard/touch `Move…`, and application-detail status
controls all consume the same backend-provided transition. The confirmation UI
explains the correction and does not request a replacement applied date. Other
backward moves remain forbidden, and re-applying still requires a new valid
applied date.

## 2026-08-27 — Applications opportunity workspace

Replaced the unfiltered Active Applications card collection with three exclusive,
server-classified groups: Needs your attention, Moving forward, and Waiting. Search,
filters, All, Archived, and explicit sorting now use one compact flat-row retrieval
presentation. Removed the collection-level Search button, attention shortcut,
Card/List preference, universal Manage action, generic Updated prominence, local New
application CTA, desktop table duplication, and the retired `ApplicationCard`.

Added pure deterministic opportunity classification, signed group pagination, and a
bounded `WORKSPACE_CONTEXT` next-interview projection. Workspace reads use four GSI2
status queries plus one GSI1 context query with no Scan, activity query, or interview
N+1. Interview transactions maintain the projection with independent optimistic
concurrency, and explicit local reconciliation rebuilds it for existing demo data.
Centralized frontend reason/action copy and kept all mutations in the authoritative
Application or Interviews workspace. Legacy layout URLs now normalize safely while
preserving other parameters and post-create return context.

Final validation passed Ruff lint and formatting, Mypy across 58 backend source
files, all 259 backend tests, ESLint, TypeScript type checking, all 145 frontend
tests, the production build, and `git diff --check`. The complete Playwright matrix
finished with 84 passes and 12 intentional viewport-specific skips, including Axe,
keyboard, direct-route, search, pagination, overflow, and visual-regression checks.
Live browser QA covered 320, 390, 768, 1024, and 1280 pixels. Pure 500-record
classification measured 1.21 ms p95 and the bounded response stayed near 13 KiB;
the Moto-backed 500-record endpoint measured 950 ms p95, so AWS staging must repeat
the latency measurement against real DynamoDB before maximum-bound performance is
qualified.

This log records the engineering work, decisions, problems, and validation completed for HireFlux. It is written so the project can be discussed clearly in portfolio reviews and technical interviews.

## 2026-08-27 - Interviews stabilization and hardening

Hardened interview scheduling around the saved workspace time zone. Create and edit flows now interpret browser `datetime-local` values as wall time in the validated IANA zone, submit UTC instants, reject daylight-saving gaps, and resolve repeated fall-back times deterministically. The application chooser now uses the existing server-side active-application search and pagination path, so records beyond an arbitrary first page remain schedulable without adding a scan or index.

Made URL-backed interview selection authoritative across pagination and refetch races. Deep links continue loading until the requested interview is found or the result set is exhausted, invalid IDs receive a deliberate not-found state, and newly scheduled selections survive query invalidation. Terminal applications reject candidate scheduling and no longer create preparation or follow-up pressure; the deterministic demo retains one trusted historical canceled fixture without exposing a route-level bypass.

Separated Essentials, Additional preparation, and Personal preparation in active and historical views, and limited custom-task deletion rebasing to persisted checklist state so unrelated unsaved notes and questions remain dirty. Centralized candidate-facing lifecycle copy, standardized Reflection terminology, corrected count pluralization, removed a redundant selected status badge, and strengthened the focused workspace's discard alert dialog, focus containment, Escape behavior, and return focus.

Final validation passed Ruff lint and formatting, Mypy across 57 backend source files, all 236 backend tests, ESLint, TypeScript type checking, all 145 frontend tests, the production build, and `git diff --check`. The complete 96-case Playwright matrix finished with 84 passes and 12 intentional viewport-specific skips across 1280, 768, 390, and 320 pixels, including axe WCAG A/AA scans, keyboard flows, deep-link refresh, overflow checks, and visual regression. Only the intentional dark and light Interviews baselines changed.

## 2026-08-27 - Coherent interview journey and application-owned next steps

Replaced card-count readiness with server-owned preparation outcomes: opportunity understanding, relevant evidence, conversation planning, and conditional interview requirements. Essential completion now drives the interview lifecycle independently from optional role depth and candidate-created tasks, so doing more preparation cannot make a candidate appear less prepared. Legacy completion IDs normalize conservatively, the retired logistics checkbox no longer counts, and missing access details become an exception that opens the canonical editor. Candidate-facing UI reports essentials remaining without a score or prediction.

Separated who owns the next move from when an opportunity should return to attention. Applications now store optional candidate/employer/none responsibility and bounded context through one optimistic, active-only next-step command, while `follow_up_date` remains a date-only check-back. Dashboard actions, application cards/list, Pipeline, Search Health, Interviews, filtering, exports, and Analytics now distinguish candidate work, employer waiting, scheduled check-backs, explicit no-action, and unresolved legacy records. Analytics preserves date-based follow-up coverage and adds a separate next-step summary. Completion behavior is responsibility-aware, activity is atomic, GSI3 remains date-owned and active-only, and no scan, migration, or new index was introduced.

Reframed post-interview debriefs as minimum-useful private Reflection. One substantive takeaway can complete a reflection; optional deeper prompts and explicit carry-forward remain interview-scoped. Operational next steps are handed off explicitly to the Application after reflection saves, with conflict refresh/retry that never rolls back the stored reflection or discards entered intent. Completed reflections open read-only, deliberate edits preserve the original timestamp, and later rounds show only the latest explicit carry-forward and primary takeaway without AI or synthetic relabeling.

Introduced one responsive Focused Workspace primitive for sustained preparation, reflection, historical review, and scheduling. It provides dialog semantics, focus containment/restoration, dirty-close confirmation, one scroll region, a stable footer, mobile safe areas, and reduced-motion-safe transitions. Interviews and Application detail now reuse one scheduling form and the existing nested endpoint, while the state-first queue and selected journey retain one dominant server-recommended action.

Final validation passed Ruff lint/format, Mypy across 57 backend source files, 235 backend tests, ESLint, TypeScript type checking, 134 frontend tests, the production build, and `git diff --check`. Live QA covered 1280, 768, 390, and 320 pixels, caught and corrected focused-workspace return focus, and confirmed URL-backed refresh, role-neutral guidance, responsive navigation, full-screen mobile workspaces, and no horizontal overflow. The complete 96-case Playwright matrix finished with 84 passes and 12 intentional viewport skips, including axe WCAG A/AA scans; only the intentional dark and light Interviews baselines changed.

## 2026-08-26 - Add Application quick capture and verification hardening

Replaced the database-style creation form with a dedicated single-screen quick-capture flow centered on Company, Role, Current stage, relevant optional context, and one Add application action. Saved, Applied, and Interviewing map to the existing `DRAFT`, `APPLIED`, and `INTERVIEW` lifecycle states. Applied dates adapt to the selected stage using the saved workspace time zone, remain available while switching stages in-session, and are omitted for Saved. Follow-up and role-family enrichment remain in the canonical application workspace rather than creation.

Added advisory duplicate candidates through an owner-scoped, quota-bounded GSI2 query with deterministic Unicode, company, title, location, URL, tracking-parameter, and requisition normalization. Exact posting or same-company requisition evidence is high confidence; recent exact company/title evidence is deliberately conservative. Advice is debounced, cancel-safe through query keys, limited to three minimal candidates, and never blocks creation or exposes another workspace. No scan, index, scraping integration, or persisted requisition field was added.

Creation now truthfully initializes an opportunity first learned about at Interview stage in one operation, including submitted, response, and interview milestones and one creation activity without synthetic transition history. Origin-aware route state returns Dashboard and Applications callers to their prior query context, while direct Add resets for another capture and retains a View application confirmation. The verification pass corrected hidden-error focus, stale duplicate presentation, cache invalidation, safe return-path validation, settings-load failure handling, and post-create confirmation/highlighting behavior, then added focused lifecycle, isolation, duplicate-contract, stage/date, failure, focus, and route-state coverage.

The final cross-stack quality gate passed Ruff lint and formatting, Mypy across 57 source files, 229 backend tests, ESLint, TypeScript type checking, 132 frontend tests, the production build, and 80 Playwright browser checks with 12 intentional viewport-specific skips. Browser coverage includes light and dark creation screenshots, axe scans, overflow checks, duplicate-service failure, responsive widths from 320 to 1280 pixels, and the quick-capture disclosure flow. `git diff --check` also passed; its only output was Git's existing LF-to-CRLF normalization warning on Windows.

## 2026-08-26 - Journey-first Interviews and reusable reflections

Reorganized Interviews around the candidate lifecycle—Prepare, Interview, Reflect, Follow up, and Next round. The left queue is now state-first: imminent conversations, uncaptured reflections, follow-up work, missed interviews, and unfinished preparation appear under Needs attention; ready conversations appear under Upcoming; completed and canceled records remain in a quiet disclosure. Each record appears once, the URL-backed selection remains intact, and the selected workspace now presents one server-recommended action beside a semantic lifecycle indicator.

Completed debriefs now produce the server-owned `REVIEW_DEBRIEF` action when no immediate application follow-up is required. Missing, due-today, and overdue follow-up work is generated only for active application statuses, so rejected, withdrawn, accepted, and archived opportunities do not acquire false warnings. Interview follow-up links focus the existing application `follow_up_date` field rather than introducing a duplicate mutation path.

Saved debriefs now surface a bounded reflection preview, open in a read-only Review mode, and enter editing only through an explicit action. Revisions preserve the original completion timestamp through the existing optimistic-concurrency endpoint. A scheduled later round can surface at most two forward-looking signals from the latest useful completed round in the same application; it never copies or summarizes reflection data into the current record. Completed preparation remains available as read-only history. The deterministic demo now includes a reflected recruiter screen followed by an upcoming technical round while preserving a separate Capture example.

## 2026-08-25 - Role-neutral layered Interview Preparation

Replaced the interview-type-only preparation catalog that made every technical screen read like a software-engineering interview. The backend now combines a universal foundation, role-neutral interview-type guidance, and a conservative application role family. Explicit candidate choices win; unambiguous titles may supply a clearly labeled suggestion; uncertain titles fall back to universal guidance. Technical architecture, debugging, and tradeoff content now enters only through the Software / IT profile.

The drawer presents transparent readiness, the next visible step, role-focus control, phase-grouped tasks, contextual prompts and tips, optional evidence-story structure, and balanced questions for evaluating the employer. Candidates can add two server-ID interview tasks and reorder up to eight saved questions. More tips and suggestions remain behind accessible disclosures, completed interviews remain debrief-first, and private preparation text is not copied into Analytics or activity summaries.

Application role context projects to interview records through the existing transactional synchronization path. Legacy items safely default to automatic/universal behavior; custom tasks remain embedded in the interview, versioned, owner-isolated, and TTL-covered. No table migration, scan, index, AI dependency, or external integration was introduced. The deterministic demo now includes technical, service, hospitality, sales, marketing, operations, manufacturing, education, and executive examples while preserving its application count and analytical distributions.

## 2026-08-25 - Interview journey workspace redesign

Rebuilt Interviews around the candidate's interview lifecycle instead of cards and summary counters. The page now uses a URL-backed chronological schedule and one selected workspace: desktop receives a schedule/detail composition, while tablet and phone keep the selected interview first and preserve a deliberate focus/scroll transition when another round is chosen. Each interview appears once in chronology, completed and canceled records move into Past interviews, and the selected workspace connects preparation, access details, application context, and all loaded rounds into a single journey.

Extended the existing server-owned workflow context with `IMMINENT` for interviews starting within four hours and `CAPTURE` for completed interviews whose debrief has not been completed. Their recommended actions are `JOIN_MEETING`/preparation as supported by the record and `CAPTURE_NOTES`; no reminder delivery, calendar sync, score, probability, employer feedback, or new persistence field was invented. Completed interview drawers now put the private debrief first while retaining the original preparation record. The `ALL` owner-index query returns newest interviews first so long histories cannot push the current journey off the initial page; upcoming-only ordering remains earliest first and no scan or index was added.

Focused integration and component coverage now exercises imminent, missed, capture, follow-up, terminal history, timezone rendering, deep-link selection, keyboard selection, pagination, safe cancellation, preparation drawers, and multiple-round timelines. Deterministic browser fixtures include the enriched global context for responsive visual and interaction QA, while the component fixture covers the two-round application journey directly.

## 2026-08-24 - Interviews workflow workspace

Interviews is now a dedicated candidate workflow surface rather than an upcoming-events-only list. The global interview API retains its backward-compatible `UPCOMING` view and adds an `ALL` view through the existing owner interview GSI, with view-bound cursors and server-owned application/workflow context. Context classifies preparation, upcoming, missed, follow-up, history, and canceled interviews using the saved workspace time zone and recommends the next action without moving policy into React.

The page now foregrounds the next interview, separates preparation and follow-up work into a Needs attention section, groups future conversations by Today/Tomorrow/This week/Later, and keeps completed or canceled rounds in a compact application-grouped history disclosure. Existing schedule, edit, completion, cancellation, preparation, debrief, optimistic-concurrency, meeting-link, and application-focus flows remain canonical; the global page reuses those service endpoints and links to the application Interviews tab for full round history. Calendar export and external calendar/notification integrations remain deferred.

## 2026-08-24 - P2/P3 release-hardening pass

Verified and remediated the six P2 and three P3 findings from the latest full-stack security audit. CSV exports now neutralize spreadsheet formula prefixes in user-controlled text while retaining standards-compliant CSV quoting. Hosted CSP generation accepts one exact HTTPS API origin, rejects wildcards, and keeps the committed policy fail closed. Application label edits transactionally synchronize every denormalized interview projection with optimistic interview-version checks, and the frontend invalidates nested and global interview caches.

Demo start/reset keys now belong to a logical operation: ambiguous network loss and an in-progress reservation retain the key, while success, explicit abandonment, and server-confirmed terminal failure dispose of it. Successful resets clear the prior workspace's manual-time-zone marker and let browser detection configure the replacement; failed resets restore both the prior session and its timezone semantics. The reviewed Applications redesign and Pipeline light-mode rendering now have deliberate Windows baselines, and the complete 76-case Playwright matrix is green with 64 passes and 12 intentional viewport skips.

FastAPI documentation exposure is now environment-controlled, with local/test enabled by default and staging/production disabled unless explicitly opted in; CI still emits an OpenAPI artifact. The new quality workflow uses Python 3.13, `uv.lock`, hash-verified `pip-audit`, Ruff, Mypy, pytest, npm audit, and CycloneDX SBOM artifacts. Local validation also completed on supported Python 3.14.7. Landing copy no longer hardcodes demo seed cardinality. Public demo abuse and AWS cost controls remain the separately tracked P1 and were intentionally not changed here.

## 2026-08-23 - Demo analytics dataset expanded to 30 applications

The deterministic demo workspace now seeds 30 fictional applications instead of 16. Four initial active records and ten additional active examples add richer Applied, Screening, Interview, and Offer coverage, while repeated sources provide enough sample depth for source-performance and Search Health comparisons. Existing notes, interviews, status coverage, follow-up scenarios, and workspace isolation remain intact.

## 2026-08-23 - Analytics timezone and filter hardening

Stage-aging analytics and its application-list drill-down now use the saved workspace IANA time zone for calendar boundaries. New browser workspaces automatically detect and persist the browser's time zone, while a manual Settings choice prevents later automatic replacement. Invalid `stage_age` combinations in shared application URLs are normalized in the frontend instead of reaching an API error state. The reconciliation fixture now includes the current interview workspace fields, keeping the full backend suite aligned with the domain model.

## 2026-08-10 - Milestone 1 local vertical slice

### Objective

Build the first complete local workflow:

```text
React + TypeScript -> FastAPI -> DynamoDB Local
```

The milestone had to work without an AWS account, real AWS credentials, infrastructure deployment, or billable services.

### Starting point

The repository contained a short vision README and eight UML/DFD PDFs. It did not yet contain application code. The diagrams were reviewed as design input and preserved unchanged.

Important conflicts were resolved in favor of the current architecture requirements:

- The initial target assumed Cognito would own passwords and sessions; the later public-demo decision replaced that requirement with temporary signed workspaces while preserving the rule that HireFlux never stores password hashes.
- UUIDs and Cognito `sub` replace integer user/application identifiers.
- The logical DFD data stores become item types in one DynamoDB table.
- `company_name` remains on the application instead of introducing a relational Company table.
- Reversible `ARCHIVED` behavior replaces permanent deletion.

### Architecture and documentation

Added living documentation for:

- local and target AWS architecture;
- authoritative domain fields and enums;
- access-pattern-first DynamoDB keys and indexes;
- application status-transition policy;
- milestone roadmap and acceptance criteria;
- architecture decisions for DynamoDB, local auth/Cognito, archiving, and optimistic concurrency;
- exact Windows setup, run, test, and shutdown commands.

The backend dependency direction is:

```text
routes -> application services -> repository protocols -> DynamoDB adapter
```

### Backend implementation

Implemented a FastAPI service with:

- `GET /health` and `GET /api/v1/me`;
- application create, list, get, edit, archive, restore, and status-transition operations;
- cursor-based list pagination and status filtering;
- an activity endpoint for creation and status history;
- local identity injection with fail-closed configuration checks;
- request IDs, explicit CORS, OpenAPI, and a stable error envelope;
- owner-qualified DynamoDB keys so another user's UUID cannot address a resource;
- HMAC-signed cursors bound to the current owner and filter;
- optimistic integer versions for stale-write protection;
- DynamoDB transactions for application/activity atomicity;
- Moto-backed tests that do not require Docker.

The status policy is centralized. Notable rules include:

- `REJECTED -> INTERVIEW` is forbidden;
- `INTERVIEW -> OFFER` is allowed;
- archive stores the prior status;
- restore is allowed only to that exact prior status;
- repeated same-status requests are idempotent no-ops;
- post-draft active statuses require `applied_date`.

### Frontend implementation

Implemented a responsive React application with:

- application list and status filtering;
- cursor pagination with cross-page ID deduplication;
- create and edit forms using React Hook Form and Zod;
- detail view and activity timeline;
- server-provided allowed status transitions;
- archive and exact-prior-status restore controls;
- loading, empty, validation, conflict, API-error, success, and not-found states;
- semantic HTML, keyboard focus styles, labeled inputs, and error summaries;
- centralized native-fetch API access with Zod response validation;
- Vitest, Testing Library, and MSW coverage for critical flows.

The visual direction uses an off-white workspace, white bordered surfaces, slate typography, one restrained blue accent, and status labels that communicate through text as well as color.

### DynamoDB Local

Added Docker Compose for the official DynamoDB Local image with:

- a host binding limited to `127.0.0.1:8001`;
- a named persistent Docker volume;
- an explicit, idempotent initialization script;
- schema validation for the table and both GSIs;
- startup retries so initialization can follow `docker compose up -d` safely;
- refusal to initialize a non-loopback or non-local target.

Normal FastAPI startup never creates a table.

### Problems found and resolved

- No system Python 3.13 was installed. The package was configured to require Python 3.13, while validation used the available bundled Python 3.12.13 runtime. Exact Python 3.13 validation remains an environment follow-up.
- Docker Desktop was installed but its engine was initially stopped. It was started for local validation.
- A new named Docker volume was not writable by the image's default user on Windows. The loopback-only local container now runs as root so SQLite can initialize that volume.
- Underscores in the original fake access key were rejected by DynamoDB Local 3.3.0. The example now uses alphanumeric, visibly local-only fake values.
- TypeScript 6 conflicted with the installed `typescript-eslint` peer range. TypeScript was pinned to compatible `5.9.3` rather than bypassing dependency checks.
- `react-router-dom` 7.18.0 was covered by a high-severity advisory. It was upgraded to the fixed 7.18.2 release and the dependency tree was audited again.
- Opening the site as `127.0.0.1` did not match the configured CORS origin. Local instructions now consistently use `http://localhost:5173`.

### Validation results

Backend validation:

- Ruff lint passed.
- Ruff formatting check passed.
- Strict mypy passed across 28 source files.
- Pytest passed: 59 tests.
- One upstream FastAPI/Starlette TestClient deprecation warning remained non-blocking.

Frontend validation:

- Clean `npm ci` succeeded from the lockfile.
- ESLint passed with zero warnings.
- TypeScript checking passed.
- Vitest passed: 10 tests across 5 files.
- The Vite production build passed.
- npm audit reported zero vulnerabilities for production and full dependency trees.

Local integration validation:

- Docker Compose started DynamoDB Local successfully.
- The table initializer succeeded repeatedly and confirmed schema compatibility.
- Health, profile, empty-list, CORS preflight, create, edit, transition, archive, restore, filtering, activity, and direct-route refresh behavior worked against the real local services.
- The browser console contained no warnings or errors during the smoke flow.
- Five synthetic smoke-test items were removed from their exact application partition afterward; the local application list was returned to empty.
- The HireFlux container was stopped with its persistent volume preserved.

### Security and scope confirmation

- No AWS resources were created.
- No real AWS credentials were used or committed.
- No application was deployed or published.
- No passwords or password hashes are stored.
- No DynamoDB `Scan` exists in a normal request path.
- No generated build output, virtual environment, `node_modules`, real `.env`, or coverage output is pending in Git.
- No Git commit was created.

## 2026-08-11 - Local developer handoff

Clarified the local run workflow for Windows Command Prompt users. The application intentionally uses Docker only for DynamoDB Local; FastAPI and Vite run directly on Windows for reload speed.

The reproducible commands remain in the repository [README](../README.md). The local site is `http://localhost:5173`, API documentation is `http://localhost:8000/docs`, and DynamoDB Local is visible in Docker Desktop under the HireFlux Compose project.

## 2026-08-11 - Isolated demo workspace

### Objective

Turn the fixed-user local application into a candidate-focused experience that still feels like a one-click public demo while giving every visitor a private, temporary owner identity. Two visitors entering at the same time must never see or modify one another's records.

### Backend session implementation

Added `POST /api/v1/demo-sessions` as the only public workspace-creation endpoint. A successful launch:

1. generates a random workspace UUID;
2. creates the temporary user profile;
3. seeds five fictional applications through the existing application service;
4. creates realistic transition activity for Interview, Offer, and Rejected examples;
5. returns an HMAC-SHA256-signed bearer token and its expiration time.

The token contains a version, token kind, workspace subject, issued time, and expiry. Verification uses constant-time signature comparison and rejects malformed, oversized, tampered, unsupported, or expired tokens. API errors distinguish `DEMO_SESSION_REQUIRED` from `DEMO_SESSION_EXPIRED` without exposing signing or persistence details.

`AUTH_MODE=demo` is separate from fixed `local` auth and future `cognito` auth. Demo signing keys must contain at least 32 bytes, and deployed environments reject the visibly local-only example key. Existing safeguards still reject local auth in staging, production, or a Lambda runtime.

### Seeded workspace and cost bounds

Every new workspace starts with fictional applications across:

- Draft;
- Applied;
- Interview;
- Offer;
- Rejected.

The seed path deliberately uses ordinary application creation and transition services instead of bypassing domain rules. The examples therefore produce the same transactionally written activity history, versions, allowed transitions, and ownership behavior as candidate-created records.

Application creation now transactionally increments a workspace quota item. The configured lifetime limit defaults to 100 applications, and the same DynamoDB transaction rolls the increment back if the application/activity write fails. This bounds database growth within one temporary identity without using `Scan` or trusting a browser-side count.

### Temporary-data lifecycle

Temporary profile, quota, application, and activity items carry the numeric DynamoDB `expires_at` attribute. The explicit table initializer enables TTL on that attribute and remains idempotent.

DynamoDB TTL deletion is asynchronous, so it is not treated as authorization. Access ends when the signed token expires. Reset creates a different owner identity and replaces the browser token immediately; old records become unreachable from that browser before DynamoDB physically removes them.

Archived applications were also removed from the active GSI projection. They remain queryable through the `ARCHIVED` status index, which keeps default active pages full without a filter expression.

### Frontend experience

Replaced the root redirect with a public, responsive candidate-focused landing page. **Explore the Demo** requests a workspace, stores the validated token in tab-scoped session storage, clears identity-specific TanStack Query data, and redirects to `/applications`.

Application list, create, detail, and edit routes now require an active demo session. Opening one directly without a token returns to the landing page with an explanation. The centralized API client attaches `Authorization: Bearer ...` and clears the token/cache when the API reports a missing or expired session.

The application header now provides:

- remaining workspace lifetime;
- a visible warning near expiration;
- a confirmed **Reset demo** flow;
- an **Exit demo** action;
- a success notice after reset.

Create and edit forms now block client-side navigation when fields are dirty and register a browser unload warning. Successful submissions bypass that guard so normal post-save navigation is not interrupted.

The interface retains semantic headings, labels, keyboard-visible focus, explicit loading/error states, reduced-motion support, and responsive layouts. A branded Open Graph image and matching social metadata were added for link previews.

### Security and ownership checks

- Request bodies still cannot set `owner_user_id`, IDs, timestamps, roles, or status through the general edit route.
- Every protected request derives its owner from the verified token.
- A valid token from a second workspace receives the same `404` for another workspace's application as it would for a missing record.
- Token tampering and invalid bearer formats return `401`.
- Reset and expiration clear user-specific query data so one identity's cached records cannot appear in another workspace.
- No passwords, password hashes, real AWS credentials, or session tokens are written to Git or logs.

### Environment and deployment preparation

Updated the default local configuration to use demo auth and documented separate local, staging, and production values. Staging and production must use different APIs, DynamoDB tables, signing keys, CORS origins, logs, alarms, and throttles.

The deployment guide now records the required Amplify single-page application rewrite, direct-route refresh tests, missing-asset `404` check, staging-to-production promotion sequence, and release gates for API throttling, Lambda concurrency, monitoring, log retention, and budget alerts. No AWS resources were provisioned during this work.

### Tests and validation

Added coverage for:

- token round-trip, malformed input, tampering, and expiration;
- deployed demo-key configuration failures;
- unauthenticated protected requests;
- five-record seed contents and activity history;
- separate-workspace ownership isolation;
- TTL metadata and initializer behavior;
- atomic workspace application limits;
- archive removal from the active index and archived-status discovery;
- protected frontend route redirects;
- bearer attachment, reset, expiry cleanup, and unsaved-form warnings.

Completion results:

- Ruff lint and formatting passed across 40 backend files.
- Strict mypy passed across 31 backend source files.
- Pytest passed: 67 tests. One upstream FastAPI/Starlette TestClient deprecation warning remains non-blocking.
- Frontend ESLint and TypeScript checks passed.
- Vitest passed: 15 tests across 6 files.
- The Vite production build passed.
- Live DynamoDB Local smoke testing returned five seeded statuses and a cross-workspace `404`.
- The local root page, direct application-route fallback, and social image returned `200`.

## Post-implementation QA and Python 3.14 support - August 12, 2026

Completed responsive browser QA at 1440 x 900 desktop, 768 x 1024 tablet, and
390 x 844 mobile viewports. The landing page, application list, detail page,
create form, reset dialog, and direct-route refresh behavior rendered without
horizontal overflow or browser console errors.

Keyboard QA identified two modal focus gaps: the unsaved-changes dialog did not
move focus inside when opened, and the reset dialog did not restore focus to its
trigger when closed. Both dialogs now share focus management that:

- moves focus to a safe initial action;
- traps Tab and Shift+Tab within the open dialog;
- supports Escape-to-close;
- restores focus to the invoking control when the dialog closes.

Python support now covers 3.13 and 3.14 through the declared range
`>=3.13,<3.15`, with both versions listed in package metadata. A fresh isolated
Python 3.14.7 environment successfully installed every pinned runtime and
development dependency.

Validation results:

- Ruff lint and format checks passed across 40 backend files on Python 3.14.7.
- Strict mypy passed across 31 backend source files on Python 3.14.7.
- Pytest passed: 67 tests on Python 3.14.7; the existing upstream
  FastAPI/Starlette TestClient deprecation warning remains non-blocking.
- Frontend ESLint and TypeScript checks passed.
- Vitest passed: 19 tests across 7 files, including modal focus containment,
  Escape handling, and focus restoration regressions.
- The Vite production build passed.

## Release-readiness audit and staging decision - August 12, 2026

Completed a broader release-readiness audit after adding Python 3.14 support.
The local application baseline is healthy and ready for the staging
infrastructure milestone; no AWS resources were created during this audit.

### Full validation

- Python 3.14.7 passed Ruff lint and formatting, strict mypy, all 67 backend
  tests, and `pip check`. A separate dependency audit reported no known
  vulnerabilities in the published packages; the local HireFlux package was
  skipped because it is not published on PyPI.
- Frontend ESLint, TypeScript, all 19 Vitest tests across 7 files, and the Vite
  production build passed. `npm audit` reported zero vulnerabilities.
- DynamoDB Local was validated against `amazon/dynamodb-local:3.3.0`. Running
  the initializer twice returned `already_valid`; the table remained active
  with on-demand billing, the expected primary key and two GSIs, and enabled
  TTL on `expires_at`.
- A 23-check live API flow passed, covering demo-session creation,
  authentication, pagination, cursor ownership, application creation and
  editing, stale-version conflicts, status transitions, activity history,
  archive and exact restore behavior, ownership isolation, request validation,
  CORS, and request IDs.
- The FastAPI service also launched successfully under Python 3.14.7 and passed
  health, session, profile, and seeded-application checks before shutting down
  cleanly.
- Browser QA passed at 1440 x 900 desktop, 768 x 1024 tablet, and 390 x 844
  mobile sizes. Create, edit, archive, restore, and `INTERVIEW -> OFFER` flows
  worked through the real UI without overflow or browser console errors.
- Keyboard-only modal focus, Escape handling, focus restoration, theme
  persistence, protected-route redirects, detail-page refresh, and unknown-route
  refresh all passed.
- Staging configuration correctly rejected local authentication, loopback
  DynamoDB endpoints, and wildcard CORS. The repository scan found no normal
  request-path DynamoDB scans, tracked private `.env` files, or likely committed
  secrets.

### Remaining staging prerequisites and outliers

- Commit the current application and QA baseline before beginning
  infrastructure work.
- Recreate the main `backend/.venv`, which still uses Python 3.12, with the
  installed Python 3.14 runtime. The isolated Python 3.14 validation environment
  proves compatibility but does not replace the main development environment.
- Add a reproducible Python transitive dependency lock file.
- Replace raw exception traceback logging in the API error handler with safe,
  structured logging before enabling centralized production logs.
- Add the Lambda/Mangum entry point and infrastructure code; neither exists yet.
- Configure an asset-aware Amplify SPA rewrite so application routes fall back
  to `index.html` while missing static assets remain `404`, and add deployment
  security headers.
- Add staging observability and safeguards: structured CloudWatch logs, finite
  retention, alarms, API throttling, modest Lambda reserved concurrency, a
  readiness check or synthetic canary, and budget alerts.
- The remaining FastAPI/Starlette TestClient deprecation warning is
  non-blocking. Major ESLint 10 and TypeScript 7 upgrades should be handled as
  separate compatibility work rather than folded into deployment.

### Milestone sequencing decision

The local functional baseline now satisfies the prerequisite for AWS work. For
a publicly accessible candidate demo, the next milestone is a cost-bounded staging stack,
implemented as TypeScript CDK: Python 3.14 Lambda and Mangum, HTTP API, DynamoDB,
Secrets Manager, CloudWatch, and an Amplify staging branch with explicit CORS,
SPA routing, security headers, and budget controls. Staging should be deployed
and manually smoke-tested before adding automated OIDC-based CI/CD. Cognito,
private attachments, email, and reminders remain out of scope for this staging
foundation.

## Application card and status workflow UX - August 12, 2026

Improved the application-list workflow by adding a visible `Edit` action to
each application card. The action opens that application's detail page rather
than bypassing the overview and navigating directly into the details form. From
the detail page, a visitor can review the full record, use the existing status
control, or choose `Edit details`.

Expanded the centralized status policy with an explicit `REJECTED -> OFFER`
correction path for applications marked rejected by mistake or later resulting
in an offer. The API remains authoritative for allowed transitions, status
changes continue through the dedicated version-checked endpoint, and each
successful correction is recorded in the activity timeline. The binding
`REJECTED -> INTERVIEW` prohibition remains enforced.

Validation results:

- Frontend ESLint and TypeScript checks passed.
- Vitest passed: 21 tests across 7 files, including card navigation and the
  rejected-to-offer interaction.
- The Vite production build passed.
- Backend Ruff lint and formatting passed across 40 files.
- Strict mypy passed across 31 backend source files.
- Pytest passed: 68 tests, including the complete transition matrix and the
  explicit rejected-to-offer correction. The existing upstream
  FastAPI/Starlette TestClient deprecation warning remains non-blocking.

## Milestone 2 local workspace home and richer workflow - August 12, 2026

### Objective and route flow

Completed the local product milestone before beginning any AWS architecture or
deployment work. The public `/` route remains a candidate-focused landing page,
while a newly created or reset 24-hour demo workspace now enters the protected
`/dashboard` Home. Valid direct links to applications, interviews, analytics,
and settings remain intact instead of being forced through Home.

Home is organized around the four questions established during product
planning:

1. How many jobs am I pursuing?
2. What needs my attention today?
3. How successful has my search been?
4. What should I do next?

The resulting dashboard presents whole-workspace and active-pursuit counts, a
prioritized action center, outcome rates with visible denominators, an
eight-week submission trend, current-status context, upcoming interviews, and
recent application movement. Follow-ups can be completed or rescheduled from
the action itself, with version checks and activity history preserved.

### Application workflow and server-owned list views

Expanded the workflow to all nine current statuses: `DRAFT`, `APPLIED`,
`SCREENING`, `INTERVIEW`, `OFFER`, `ACCEPTED`, `REJECTED`, `WITHDRAWN`, and
`ARCHIVED`. The centralized transition policy remains authoritative, including
the required `INTERVIEW -> OFFER` path, the forbidden `REJECTED -> INTERVIEW`
path, exact-prior-status archive restoration, and the explicit
`REJECTED -> OFFER` correction path.

The application page now supports server-owned search, source and work-mode
filters, current-status filtering, ascending or descending update order, and
three explicit views:

- `ACTIVE`: Applied, Screening, Interview, and Offer;
- `ALL`: every status, including Archived;
- `ARCHIVED`: archived records only.

The API queries only authenticated-owner index partitions. Multi-status views
fan out across the required GSI2 status partitions, merge within the bounded
workspace quota, and paginate with a signed logical cursor bound to owner,
view, explicit status, search, filters, and sort. This prevents the former
client-side active filtering problem, where a page could appear empty while a
matching record existed later. The React query cache includes the same filter
scope and still deduplicates IDs across best-effort cursor pages.

### Notes, interviews, and action history

Added owner-scoped application notes with create, edit, and delete operations,
and owner-scoped interviews with schedule, edit, complete, and cancel flows.
Child resource IDs, ownership, versions, and timestamps remain server-owned.
Application ownership is checked before child access, so another workspace sees
the same `404` as it would for a missing parent.

Scheduled interviews project into both the owner interview list and GSI3
schedule. Completing or canceling one removes it from the scheduled projection
transactionally. Follow-up completion, follow-up rescheduling, note mutations,
and interview mutations append ordinary activity items instead of rewriting
history. Upcoming interviews and due follow-ups are therefore actionable views
over canonical owned records rather than browser-invented state.

### Dashboard and analytics semantics

Added server-owned historical milestones for submission, first response,
screening, interview, offer, acceptance, and current-stage entry. Current status
does not erase a previously reached milestone. Response, interview, offer, and
acceptance rates use submitted applications as the denominator, expose both
counts and rates, and return zero rather than dividing by an empty population.

Analytics supports `30d`, `90d`, and `all` ranges plus current status, normalized
source, and work-mode filters. Rates, trends, funnels, source performance, and
work-mode comparisons use the submitted population inside the selected range.
For finite ranges, summary, current-status distribution, and stage aging use
in-range submitted records plus current drafts; all-time includes every current
record. Source comparisons are visibly marked as small samples until at least
three submitted applications are present. The page also reports average time to
first response and submitted applications still awaiting a response, with an
explicit statement that demo analytics are descriptive rather than predictive.

### Saved workspace preferences and calendar behavior

Added versioned, owner-scoped settings for a validated IANA time zone, default
follow-up interval, default application view, default dashboard range, and
theme. Settings carry the demo TTL and survive navigation within the isolated
workspace. Header theme changes and the Settings page persist through the same
authenticated API instead of relying only on browser-local state.

Follow-ups are stored as ISO date-only calendar values. “Overdue” and “today”
are evaluated against the current calendar date in the saved workspace time
zone; rendering does not convert the date through UTC or shift it to an adjacent
day. New-application defaults add the saved follow-up interval to the current
date in that same zone. Interviews remain timezone-aware instants stored in UTC
and are displayed in the selected workspace zone.

### DynamoDB projections and local operations

The table now has three sparse indexes. GSI1 carries non-archived applications
and a separate owner-interview partition, GSI2 partitions applications by
status, and GSI3 carries outstanding follow-ups plus scheduled interviews.
Application/status transactions maintain nine status counters and one
historical funnel counter alongside canonical metadata and activity. Dashboard
counter reads use a strongly consistent owner-partition `Query` over the
`COUNTER#` sort-key prefix; request paths still contain no `Scan`.

Added a guarded, idempotent local reconciliation command. It refuses non-local
targets and requires an exact table-name confirmation before its controlled
maintenance scans. Rewriting applications and interviews through current
serializers repairs their sparse index attributes, restores missing scheduled
interview projections, removes stale schedule keys from completed/canceled
interviews, and rebuilds status and funnel counters. A separate guarded local
reset command supports intentional clean-room testing without making table
creation or destructive maintenance an application-startup behavior.

### Candidate dataset, TTL, and security boundaries

Expanded each new demo from five examples to 16 deterministic fictional
applications covering every status, varied sources and work modes,
overdue/today/upcoming follow-ups, notes, scheduled/completed/canceled
interviews, historical milestones, and enough activity to demonstrate the
dashboard and analytics honestly. Seeding continues through ordinary services
and transactions instead of bypassing domain rules.

Every temporary item type now carries the workspace's numeric `expires_at`,
including settings, notes, interviews, counters, quota, applications,
activities, and profile. Signed-token expiry remains the immediate authorization
boundary because DynamoDB TTL cleanup is eventual. Ownership always comes from
the verified identity; request bodies cannot choose owners, roles, IDs,
timestamps, milestone fields, or general-edit status. CORS remains an explicit
allowlist, deployed clients omit local endpoints and explicit credentials, and
no passwords, uploads, real credentials, or private user data were introduced.

### Frontend quality and validation handoff

Implemented the protected Home, Analytics, Interviews, and Settings routes with
centralized API calls and Zod validation. New and changed views include labeled
controls, semantic sections and tables, visible keyboard focus, loading/empty/
error states, retry paths, responsive layouts, screen-reader equivalents for
visual trends, and text labels in addition to color. Mutations invalidate the
relevant application, activity, schedule, dashboard, and analytics queries.

At this documentation handoff, the suite collects 129 isolated backend tests
and contains 31 frontend tests across eight files. Ruff lint/format, strict
mypy, backend API/integration tests, frontend ESLint/TypeScript/Vitest, and the
production build were exercised throughout the milestone, including ownership,
TTL, cursor scope, view completeness, analytics denominators, projection
reconciliation, optimistic conflicts, route flow, settings persistence, and
accessible interactions. The final real-browser pass covered saved-time-zone
timestamp rendering, date-only follow-ups, session-boundary cache isolation,
responsive layouts, direct-route refreshes, and keyboard focus behavior. No
AWS resources were created during Milestone 2.

## Final Milestone 2 browser QA and session-isolation hardening - August 12, 2026

Completed the final local release gate against the running Vite, FastAPI, and
DynamoDB Local services. The browser pass covered 1440 x 900 desktop,
768 x 1024 tablet, 390 x 844 mobile, and a 320-pixel narrow fallback. The
dashboard, application list, application detail, analytics, interviews, and
settings views remained contained without page-level horizontal overflow.
Mobile navigation now uses five compact, accessible columns at supported phone
widths and wraps below 360 pixels, so every primary destination remains visible
without a horizontally scrolling menu. The compact `Apps` label retains the
accessible name `Applications`, and tablet and desktop labels remain unchanged.

The browser workflow exercised demo launch, all-status and archived views,
direct protected-route refresh, unauthenticated deep-link redirection, notes,
follow-up completion, status transitions, settings and theme persistence,
analytics filters, application creation, and reset. Modal QA confirmed an
`alertdialog` with an explicit label and description, safe initial focus, and
focus restoration to the reset trigger. Automated keyboard tests additionally
cover Tab and Shift+Tab containment, Escape dismissal, unsaved-change dialogs,
and focus restoration. The final dashboard refresh produced no browser console
warnings or errors.

The pass found and resolved three release-significant issues:

- Timestamp formatting outside Home had used the browser time zone instead of
  the saved workspace time zone. Global interviews, application cards, detail
  headers, activity, notes, nested interviews, and workspace expiry now all
  require and use the selected zone. Date-only follow-ups remain calendar-safe.
- The mobile primary navigation exposed a horizontal scrollbar and initially
  left `Settings` off-canvas. Its responsive grid now fits all destinations at
  390 pixels and wraps cleanly at 320 pixels while preserving 44-pixel targets.
- Replacing a demo identity could briefly render TanStack Query data from the
  prior workspace. Launch, reset, and exit now synchronously clear the query
  cache at the identity boundary. Protected routes unmount behind a neutral
  preparation state while a replacement session is issued, and only remount
  after the new token is active. A live 17-record-to-reset reproduction proved
  that the old total disappears during the transition and the new isolated
  workspace returns with exactly 16 applications and two drafts.

Final validation used Python 3.14.7. Ruff lint and format checks passed across
59 backend files, strict mypy passed across 43 source files, and Pytest passed
129 tests. Frontend ESLint and TypeScript checks passed, Vitest passed 31 tests
across eight files, and the production Vite build passed with route-level code
splitting. `pip check` and `git diff --check` passed. The Python dependency
audit reported no known vulnerabilities, and the npm production audit reported
zero vulnerabilities. The only remaining warning is the existing upstream
FastAPI/Starlette TestClient deprecation notice. DynamoDB Local, the backend,
and the frontend remained healthy, and the handoff browser was left on a clean
16-record dashboard at `http://localhost:5173/dashboard`.

## Full frontend visual redesign - August 13, 2026

### Purpose

Redesign the local demo workspace from a functional CRUD workspace into a
polished portfolio product experience. The goal was to make HireFlux feel like
a focused job-search command center: dark-first, easier to scan, more
comfortable for repeated use, stronger on mobile, and clearer about what a
candidate or visitor should try during a short demo session.

The redesign deliberately stayed inside the frontend boundary. Backend routes,
payloads, authentication/session behavior, ownership rules, application status
transition rules, and DynamoDB access patterns were not changed.

### Changes delivered

Completed the dark-first HireFlux workspace redesign without changing backend
routes, payloads, ownership rules, or status-transition policy. The visual
foundation now uses semantic canvas, surface, border, text, accent, success,
warning, and danger tokens; self-hosted variable Inter and Space Grotesk fonts;
and one Lucide outline-icon system. Dark remains the first-run default, while
explicit Light, Dark, and System preferences persist consistently. Shared
surface, page-header, field, tab, drawer, dialog, menu, icon-button, skeleton,
toast, and feedback primitives now provide consistent motion, focus, Escape,
and focus-restoration behavior.

The authenticated shell now provides a persistent collapsible desktop sidebar,
contextual utility bar, mobile top bar, safe-area-aware bottom navigation, and a
focused More sheet. Route changes restore scroll, announce the destination,
focus the new page heading, and update the document title. Reset and exit retain
their confirmation/session protections and also clear the session-only
search tour. The landing experience keeps the direct demo entry while
adding a stronger product-proof narrative and an explicitly decorative,
screen-reader-described workspace preview.

Applications now use URL-backed Active, All, and Archived views plus a
medium-screen card/list preference. Search remains submit-driven; status,
source, work mode, and sort changes are staged in a responsive filter drawer
until Apply, with result counts and removable filter chips after submission.
Cards and the semantic desktop table expose location, work mode, urgency,
timestamps, and a visible Manage route to the application overview. Narrow
screens intentionally fall back to cards rather than squeezing the table.

Application detail now exposes URL-backed Overview, Notes, Interviews, and
Activity tabs, lazily requesting each resource only when selected and retaining
React Query cache when revisited. The server-provided status policy remains the
only source of allowed transitions; it is presented in a sticky desktop rail
and a focused mobile/tablet sheet. Notes reveal their composer deliberately,
interview editing uses a drawer/sheet with explicit cancellation confirmation,
and create/edit forms keep essential fields open while optional fields collapse
until requested, pre-populated, or invalid. Required fields are semantic,
validation summaries link to invalid controls, and form actions remain visible
in a sticky footer.

Home now leads with a dismissible three-action search tour, a linked metric
strip, and a dominant action center grouped into Overdue, Today, and Upcoming.
Successful status, note, and interview actions alone advance session-only guide
progress. Analytics is divided into URL-backed Overview, Pipeline, and Sources
sections with staged secondary filters, accessible week labels, responsive
source cards, and a labeled desktop table. Interviews is organized around the
saved workspace calendar, and Settings presents profile, workspace lifecycle,
preferences, and account controls together while replacing unavailable
production controls with explanatory capability content.
Dashboard, analytics, and application filters retain previous data during
refetches and reserve layout-matched skeletons for initial loading.

### Validation and acceptance

The acceptance layer now includes JSX accessibility linting, twelve route and
open-overlay axe component checks, and deterministic Playwright coverage against
a production preview. Browser checks run at 320 x 720, 390 x 844, 768 x 1024,
and 1280 x 900 with reduced motion. They exercise computed dark and light
contrast, persisted theme choice, keyboard tabs, staged filters, drawer and
status-sheet focus restoration, card/list fallback, lazy query caching,
progressive form validation, route containment, and a desktop 200-percent zoom
equivalent. Ten stable desktop visual baselines cover the landing page, Home
shell, Applications, every application-detail tab, Interviews, Analytics, and
Settings.

Final validation passed ESLint, TypeScript, 58 Vitest tests across 11 files
(including all twelve axe scenarios), the production Vite build, and 47
Playwright checks with nine expected non-desktop skips for the desktop-only
theme, tab-snapshot, and zoom duplicates. Every principal browser route had
zero detected WCAG A/AA axe violations and no unintended page-level horizontal
overflow at the four tested widths. Dedicated browser scenarios also verified
layout-matched loading, explicit empty and failed-request/retry feedback, and
containment of extreme long application content. A final live pass launched a
fresh 16-record isolated workspace and verified the redesigned Home and
Applications flows against the running local API. `git diff --check` and the
npm production dependency audit also passed.

## Light-mode visual refinement - August 22, 2026

### Purpose

Refined the explicit light theme so it feels calmer and more legible across
different displays without changing the existing dark-first product identity.
The work stayed within presentation: no API contracts, routes, theme
persistence behavior, authentication, or backend architecture changed.

### Changes delivered

The light palette now uses a cool blue-gray canvas, near-white raised
surfaces, stronger semantic borders, darker readable muted text, and softer
cyan/violet lighting. Primary actions remain cyan/teal with white text, while
amber is reserved for warning and expiry states using a contained cream panel
and narrow warning rule rather than a bright yellow outline.

The landing page now uses semantic canvas and surface tokens, a quieter hero
gradient, clearer workspace-preview boundaries, gray-blue preview layers, and
consistent feature/proof-card separation. Status badges and remaining
legacy-palette feature screens use the same semantic light-mode compatibility
mapping, while the dark token values and layout remain unchanged.

### Validation

Added deterministic light-mode screenshots for the landing page at 320, 390,
768, and 1280 pixels, plus desktop light baselines for Dashboard,
Applications, Application Detail, Interviews, Analytics, and Settings. Light
routes are checked for WCAG A/AA axe violations, horizontal overflow, and
stable layout after the theme transition.

Final validation passed frontend ESLint, TypeScript, 68 Vitest tests across 12
files, the production Vite build, and 60 Playwright checks (51 passed with
nine expected desktop-only skips). Existing dark-route coverage also passed;
the Settings desktop baseline was refreshed to match the current Settings
page structure already present in the working tree. `git diff --check` passed.

## Analytics, resource bounds, and workflow-integrity hardening - August 22, 2026

### Purpose

Completed a correctness and resilience pass based on candidate-workflow review.
The work focused on preventing date-only values from becoming invalid
timestamps, keeping analytics consistent across equivalent workflows, making
bounded resources complete and affordable to read, and preserving recoverable
UI state when a demo reset fails.

### Analytics and date semantics

Established the separation between the user-entered `applied_date` calendar
value and server-owned UTC milestones. `applied_date` is validated against the
workspace's current calendar date and is never converted through UTC. The
analytics reporting window and submission trend use that canonical business
date, while elapsed-time metrics use ordered server timestamps such as
`submitted_at` and `first_response_at`.

Direct `APPLIED` creation and `DRAFT` to `APPLIED` transitions now resolve to
the same applied-date reporting window. Invalid legacy milestone ordering is
excluded from duration averages rather than producing negative response times.
The API, service, schema, and frontend form changes keep these rules
server-owned and display validation errors at the user input boundary.

### Archived workflow integrity

Archived applications continue to satisfy the required fields of their
remembered prior status. In particular, an archived later-stage application
cannot clear the `applied_date` that would be required when restored. Restore
requests can repair a legacy archived record that is missing this field before
the status transition is applied; the exact `archived_from_status` rule remains
authoritative.

### Resource quotas and bounded reads

Added per-application server-owned quotas with transactional counters: 100
notes, 25 interviews, and 500 append-only activity entries by default. Quota
updates happen atomically with child-resource creation or activity writes, and
deleting a note releases its slot. The local demo's existing 100-application
lifetime quota remains in place.

Notes, interviews, activity, and global upcoming-interview reads now return
bounded pages with signed, scope-bound cursors and continuation metadata. The
cursor contract hides DynamoDB keys and rejects tampering, cross-owner reuse,
and application/filter mismatches. Frontend panels accumulate pages safely,
deduplicate items, and expose load-more behavior so records beyond the first
page remain discoverable.

### Reset failure recovery

Demo reset no longer clears the active workspace or unmounts the protected
layout while the replacement session is being created. The current workspace
and reset dialog remain available until reset succeeds. If creation fails, the
dialog stays open with the explicit message that the existing workspace is
still available, a `Try again` action, and an assertive alert that receives
focus for screen readers and keyboard users. Query data is cleared only after
the replacement session exists, preserving the old identity on failure while
still enforcing cache isolation at the successful identity boundary.

### Validation

Added regression coverage for date validation, milestone consistency, archived
workflow repair, quota limits and rollback, signed cursor scope, complete
interview pagination, and failed-reset focus/retry behavior. The current
frontend validation passes 62 Vitest tests, ESLint, TypeScript checking, and
the production Vite build. Backend Ruff lint/format, strict mypy, and the full
backend suite also pass at 138 tests. `git diff --check` passes; existing
Git line-ending normalization warnings are non-blocking.

The durable contracts were updated in the dashboard/analytics, domain-model,
DynamoDB access-pattern, and isolated-demo-session ADR documents. No AWS
resources were created during this work.

## Browser security headers - August 22, 2026

### Hosted policy

Added the repository-root `customHttp.yml` monorepo configuration for Amplify
Hosting. Hosted responses now receive a deployable Content Security Policy,
HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
`Permissions-Policy`, and cross-origin isolation headers. The policy permits
same-origin scripts only, blocks object/plugin content and inline event-handler
scripts, prevents framing, disables unused browser capabilities, and scopes API
connections to the planned us-east-1 API Gateway origin. Deployments using a
custom API domain or another AWS region must update `connect-src` before release.

The pre-React theme setup moved from an inline script in `frontend/index.html`
to `frontend/public/theme-bootstrap.js`, keeping first-paint theme selection
while allowing `script-src 'self'`. Vite development and preview servers now
send the same header family with an explicit local API allowlist and without
HSTS on HTTP. The development-only Vite React-refresh bootstrap is the sole
reason the local server allows inline scripts; the production preview and
hosted policy keep them blocked. The security-header helper has focused tests
covering inline script blocking, framing protection, local HTTP behavior, and
MIME sniffing protection.

This is defense in depth for the current temporary demo token in
`sessionStorage`; it does not make a bearer token unreadable to already-running
same-origin JavaScript. Production identity/session hardening remains a separate
deployment milestone.

## Python dependency lock and SBOM baseline - August 22, 2026

### Reproducible dependency graph

Generated and committed `backend/uv.lock` from the existing pinned
`backend/pyproject.toml`. The lock covers the runtime and development extra
across the supported Python 3.13 and 3.14 range, records transitive versions,
registry sources, and SHA-256 hashes for source and wheel artifacts. The
recommended environment setup is now `uv sync --project backend --extra dev
--locked`, and `uv lock --check` is the drift gate before validation.

The frontend already has a committed npm lockfile; the documented setup keeps
using `npm ci` so its package integrity metadata remains authoritative.

### Software inventory

Added `backend/scripts/generate_sbom.py`, a standard-library CycloneDX 1.5
generator that reads the Python lockfile and emits package URLs, dependency
edges, artifact hashes, and the lockfile digest. The supply-chain guide also
documents npm's CycloneDX SBOM command for the frontend. Generated SBOM files
are ignored local/CI artifacts rather than source files, so a future staging
workflow can upload the exact inventories alongside each build.

## Demo provisioning reliability - August 22, 2026

### Lifecycle state and failure cleanup

Demo creation now reserves a workspace lifecycle item as `PROVISIONING` before
writing the profile and seeded applications, activities, notes, interviews,
settings, quotas, and counters. The item becomes `READY` only after the full
seed completes. If any step fails, the service returns a safe persistence error,
marks the lifecycle `FAILED` with a 15-minute default TTL, and removes partial
owner/application records best-effort through bounded owner-scoped queries and
batch deletes. The failed marker and its optional idempotency record remain
briefly so an incomplete seed is distinguishable from a successful workspace;
they do not grant authorization.

### Retry safety

`POST /api/v1/demo-sessions` accepts an optional `Idempotency-Key`. The backend
stores only a SHA-256 hash of that key with the generated workspace reference.
Once provisioning is `READY`, replaying the same key returns the same
deterministic signed token and workspace expiry rather than creating a second
seed. Requests that collide with `PROVISIONING` or `FAILED` receive a conflict,
so callers can retry an incomplete operation with a new key after the failure
has been surfaced. The frontend generates a UUID key for each launch/reset
attempt, making transport-level replay safe without exposing internal
DynamoDB keys.

### Validation

Added Moto-backed integration coverage for the `READY` lifecycle marker,
idempotent replay, partial-seed cleanup, short failure TTL, and failed-key
conflict behavior. Added frontend coverage proving demo launch sends the
idempotency header. The local architecture and access-pattern documents now
describe the lifecycle and bounded cleanup path. No AWS resources were created.

## Settings draft refresh safety - August 22, 2026

Settings preferences now track dirty fields independently from the server
snapshot. When another control, such as the header theme toggle, refreshes the
shared settings query, untouched fields accept the latest server values while
locally edited fields remain in the draft. Saving replaces the draft with the
server-confirmed response and clears the dirty-field set.

Added a frontend regression test covering an unsaved dashboard-range change
surviving a header theme refresh while the refreshed theme is accepted.

## P1 audit remediation - August 22, 2026

### Browser Notes contract

The Playwright Notes-tab regression was caused by stale browser fixtures that
omitted `next_cursor` from paginated notes and activity responses. The real API
and frontend Zod schemas require the cursor field, so the fixture now matches
the production contract without weakening validation or suppressing parser
errors.

### Demo reset isolation

Demo reset now cancels active queries, clears React Query data, and removes the
stored demo token as soon as identity replacement begins. The protected app
stays mounted only to show a reset/provisioning state and the existing reset
dialog; old workspace records are not rendered behind it. If provisioning
fails, the previous valid session is restored explicitly, caches remain cleared,
and the dialog focuses the existing accessible error with retry/recovery
actions.

### Bounded synchronous export

`GET /api/v1/me/export` now sets `Cache-Control: no-store` and `Pragma:
no-cache` on successful responses. Synchronous export is capped by
`MAX_SYNC_EXPORT_RECORDS`, defaulting to 5,000 exported application, activity,
note, and interview records. Larger workspaces receive
`WORKSPACE_EXPORT_TOO_LARGE` instead of a partial download. The current default
resource quotas allow up to 100 applications, 10,000 notes, 2,500 interviews,
and 50,000 activity records, so a maximum workspace must move to a future async
S3 export path before AWS staging relies on production-scale data export.

## Unified Settings & profile controls - August 22, 2026

Settings & profile is now a single page: profile editing, workspace lifecycle,
preferences, and account controls render together without the former
Preferences/Demo workspace/Account preview section navigation. The page keeps
a useful candidate-facing export action for demo visitors:
`GET /api/v1/me/applications/export` produces a spreadsheet-friendly CSV of
the signed-in workspace's applications. The full versioned JSON export at
`GET /api/v1/me/export` remains reserved for future persistent accounts and is
rejected for demo identities. Both paths are owner-scoped, use bounded
Query-based access rather than a DynamoDB Scan, and never accept an owner
identifier from the client.

The frontend downloads the server-produced CSV with its attachment filename.
The unified page also presents a
production-readiness checklist for identity recovery, MFA/session controls,
notifications, retention, and portability. These remain clearly labeled
production concepts: the demo does not pretend to provide passwords, MFA,
email notification delivery, role switching, persistent login, or permanent
deletion. Application CSV export is the active account-control action in this
milestone. The profile name field is an explicit local simulation; email remains
read-only because there is no profile-write or delivery service in the local
demo.

Added API coverage proving application CSV export remains owner-scoped and
properly escaped, the full JSON export remains isolated for persistent
identities, and demo identities cannot bypass the UI boundary. Frontend lint,
typecheck, tests, and production build were rerun for the account-preview
change. This is still local demo functionality; no AWS identity, storage, or
notification resources were created.

### Candidate account and workflow preview

The unified page includes candidate-focused, deliberately non-authoritative
account previews. A candidate workflow guide connects Applications,
Interviews and notes, and Analytics without implying an ATS or organization
role model. It never changes the signed-in authorization or server identity.
Email notification controls remain visibly blocked: the reminder checkboxes
are disabled and explain that no delivery system exists in the demo.

The page distinguishes the active application CSV export
from production concepts such as recovery, MFA, session controls, retention,
and permanent deletion. Added frontend coverage for the candidate workflow,
the local-only profile simulation, disabled email notifications, and the
explicit authorization/message-delivery boundary. This keeps the demo useful
for public product review while preserving the server-owned security and business
rules.

## Localhost development reliability - August 22, 2026

The Vite development and preview servers now bind explicitly to IPv4
`127.0.0.1`. This keeps the documented `http://127.0.0.1:5173/` browser URL
working on Windows systems where `localhost` may resolve first to IPv6 `::1`.
The local FastAPI process remains a separate service on port 8000, with
DynamoDB Local on port 8001.

## Candidate-first product framing - August 23, 2026

Removed the Settings role-and-access simulation for Candidate, Recruiter,
Hiring manager, and Administrator because those organization personas implied
an applicant-tracking system that HireFlux does not provide. Settings now
describes a private personal account, labels the demo's focus as a candidate
job search, and links Applications, Interviews and notes, and Analytics as one
candidate workflow.

The dashboard's three-step walkthrough is now the Search tour. Its internal
event, types, and storage use candidate-neutral names while still reading the
legacy `hireflux-recruiter-guide` session value once so an existing visitor's
dismissed or completed state is not lost. Reset and exit clear both storage
keys. The public landing and current architecture/product documentation now
describe a candidate-focused demo available to any visitor.

Recruiter and hiring-manager vocabulary remains only where it represents real
candidate-side application data, such as an application source, recruiter call,
or interview participant. Server-side role fields remain authoritative and
reserved for future separately guarded capabilities; no role switcher, ATS
workflow, backend authorization change, or data migration was introduced.

## Interactive personal account control center - August 23, 2026

Enhanced the existing Personal account preview without removing its Data &
privacy, Personal account foundations, candidate workflow, notification, or
demo-boundary panels. Security, account protection, and notification capability
cards now identify whether behavior is available, simulated, or requires a
future production service. Each card opens an accessible product-preview drawer
that explains identity recovery, MFA enrollment, active sessions, or the
notification-delivery path. The simulations use the existing drawer focus trap,
Escape handling, backdrop close, and trigger-focus restoration.

Notification choices are now safe interactive previews rather than disabled
checkboxes. They persist in `sessionStorage` under a non-secret fingerprint of
the current demo token, so refreshes preserve the preview but another workspace
starts from the defaults. No preference is sent to the API and no message is
delivered. A new account-continuity panel shows which applications, stages,
notes, interviews, follow-ups, analytics, preferences, and export-ready data a
future conversion service could preserve, alongside an explicit lifecycle from
temporary demo to candidate-owned account.

The demo boundary remains explicit: no password, authenticator secret, recovery
challenge, persistent session, account conversion, email, deletion request, or
AWS identity resource is created. Application CSV export remains the only live
account-control action in this section. Added frontend coverage for preview
drawers, simulated completion, notification preference persistence and workspace
isolation, lifecycle content, Escape close, and focus restoration. No backend,
API, DynamoDB, authorization, or data-model change was required.

Follow-up UI polish improved the notification-delivery drawer's informational
callout contrast and constrained both the preview status text and production
implementation note to their available width. This keeps the copy readable and
contained at narrow drawer sizes without changing the simulation behavior.

The Personal account preview container now uses the same theme-aware surfaces,
ink colors, borders, accents, success states, warning treatment, spacing, and
card hierarchy as the rest of Settings. The parent grouping and nested panels
were softened into a cohesive raised-surface system, and the preview drawers
inherit the same visual language. This was a presentation-only change; all
existing preview actions, workspace-scoped persistence, and demo boundaries are
unchanged.

## Applications workspace UX refinement - August 27, 2026

Refined the existing server-classified Applications workspace without changing its
classifier, API, lifecycle rules, or DynamoDB model. The first server-ordered
attention item is now the single featured opportunity, while the remaining preview
items use compact divided rows. Desktop and tablet retain four preview items and
phones retain three. The zero-attention state is now a calm inline message.

Centralized reason-specific action labels and supporting context across featured,
compact, and flat rows. Candidate actions now use `Review next action` or
`Plan next action`; timing copy distinguishes interviews, planned check-backs,
candidate-owned dates, employer waiting, drafts, and applied dates without creating
new client-side urgency or grouping policy.

Removed the search/filter toolbar's heavy card chrome and added lightweight Active
retrieval orientation with a direct return to the grouped opportunity workspace.
Search debounce, URL state, staged filters, cursor pagination, sorting, live-region
updates, and existing API contracts remain intact.

Added a validated Applications-origin router-state contract. Collection role links
preserve the exact search/filter/scope URL without running actions. Contextual links
can carry a one-shot primary-action or interview-preparation intent, which detail and
Interviews consume with route replacement. Back links restore the exact Applications
URL, unsafe/external paths fall back locally, and drawer focus restoration begins at
the corresponding What’s next action. The detail identity header now keeps only More;
primary and secondary lifecycle actions share the What’s next panel.

Focused coverage verifies origin validation, one-shot consumption, focus restoration,
action de-duplication, featured attention hierarchy, reason-specific copy,
supporting-value precedence, and retrieval return behavior. This remains a
frontend/router-only refinement with no backend or persistence change.

Final validation passed Ruff check and format check, Mypy across 58 backend source
files, all 259 backend tests, frontend lint and typecheck, all 155 frontend tests,
and the production build. Playwright passed 84 tests across 320px, 390px, 768px,
and 1280px projects with 12 fixture-dependent skips; its route checks included Axe,
keyboard flows, overflow checks, deep-link refresh, and the existing 200% zoom
equivalent. Four intentional Applications/detail light/dark visual baselines were
reviewed and updated for the new hierarchy.

## Next recommended work

Phase 1, Phase 2A/2B/2C and Phase 3A/3B/3C/3D/3E/3F/3G are complete locally.
Phase 3G concludes PASS WITH EXPLICIT PHASE 4 CONDITIONS: zero open local defects
before staging, twenty pending live qualifications and six production finding
groups. Continue with separately authorized, supervised Phase 4 staging work;
do not implement or deploy later slices implicitly. Phase 3F adds operational
guards to the complete staging/production browser-to-backend topology, with 25
declared resources (22 with blank email, 25 with email) and zero outputs per stack,
but nothing is deployed. The public
browser remains demo-only; its durable adapter remains development-only.

Use the accepted [phase roadmap](roadmap.md#current-execution-order) for subsequent
work. CDK synth precedes AWS staging of the existing demo; real Cognito accounts
follow in staging. Private attachments, email, reminder delivery, and production
deployment remain future work. Phase 2C's local strong manifest, guarded writes,
bounded export and resumable erasure do not establish provider-account deletion,
backup erasure, deployed cost controls or production personal-account readiness.
Recheck the open CDK dependency advisory during subsequent qualification.

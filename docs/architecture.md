# Architecture documentation

The canonical end-to-end architecture overview is
[ARCHITECTURE.md](../ARCHITECTURE.md). It covers the deployed production topology,
staging isolation, local development, API boundaries, identity and the DynamoDB
data model.

For deployment/recovery status, use the dated checkpoint linked below. Earlier
operational summaries in architecture and readiness documents are historical
snapshots, not fresh AWS inventory or permission to repeat operations.

Detailed supporting contracts remain in this directory:

- [Production opening evidence, maintenance and recovery](operations.md)
- [Security, privacy and data lifecycle](security-and-privacy.md)
- [Engineering case study](portfolio/case-study.md) and [visitor walkthrough](portfolio/walkthrough.md)

- [Assignment 3 protected-production preparation — November 18; deployment blocked](production-account-readiness.md#assignment-3-production-preparation--november-18-2026)

- [Shared production infrastructure, headers and offline release qualification — Phase 7B Batch 3](phase7b-batch3-local-handoff.md)

- [Atomic Demo admission and guarded failure cleanup — Phase 7B Batch 2, local only](phase7b-batch2-local-handoff.md)

- [Shared production trust and fail-closed configuration — Phase 7B Batch 1, local only](phase7b-batch1-local-handoff.md)

- [CDK security remediation and unchanged release — Phase 5D.1 addendum](phase5d1-cdk-security-remediation.md)
- [Locally qualified account lifecycle and Cognito CDK — Phase 5D](phase5d-account-lifecycle-handoff.md)
- [Operator reconciliation after uncertain identity finalization](account-finalization-operations.md)
- [Locally implemented backend Cognito foundation — Phase 5B](phase5b-backend-cognito-handoff.md)
- [Locally qualified frontend Cognito sessions — Phase 5C](phase5c-frontend-cognito-handoff.md)
- [Accepted Phase 5A implementation contract](phase5a-cognito-implementation-contract.md)

- [DynamoDB access patterns](dynamodb-access-patterns.md)
- [Domain model](domain-model.md)
- [Application status transitions](status-transitions.md)
- [Dashboard and analytics](dashboard-and-analytics.md)
- [Home implementation contract](home-implementation-contract.md) — current semantics and links through the earlier design/research chain.
- [Deployment environments](deployment-environments.md)
- [Final staging acceptance — October 20, with explicit qualifications](phase4h-staging-acceptance.md)
- [Sanitized staging evidence index and local preservation limits](phase4h-evidence-index.json)
- [Roadmap](roadmap.md)
- [Production account readiness and Phase 2/3A–3G handoffs](production-account-readiness.md)
- [Final combined AWS review and Phase 4 conditions](production-account-readiness.md#46-phase-3g-final-synthesized-review-and-handoff)
- [Phase 4A source checkpoint and remote CI qualification](production-account-readiness.md#47-phase-4a-source-control-and-remote-ci-qualification)
- [Phase 4B read-only AWS preflight and blocked bootstrap](production-account-readiness.md#48-phase-4b-read-only-aws-preflight-and-blocked-bootstrap)
- [Local CDK environment foundation](../infra/README.md)
- [CDK environment decision](adr/0008-aws-cdk-environment-foundation.md)
- [Backend Lambda packaging and runtime contract](../backend/README.md)
- [Lambda runtime and packaging decision](adr/0009-lambda-runtime-and-deterministic-packaging.md)
- [DynamoDB cloud schema and lifecycle decision](adr/0010-dynamodb-cloud-lifecycle.md)
- [Lambda, IAM, secrets and HTTP API boundary](adr/0011-lambda-http-api-security-boundary.md)
- [Static Amplify hosting and origin wiring](adr/0012-amplify-hosting-origin-wiring.md)
- [Operational logs, alarms, scaling and cost guardrails](adr/0013-operational-guardrails.md)
- [Frontend hosting/build validation](../frontend/README.md)
- [Durable local workspace bootstrap decision](adr/0005-durable-local-workspace-bootstrap.md)
- [Frontend workspace session boundary](adr/0006-frontend-workspace-session-boundary.md)
- [Durable manifest, write guards, and erasure](adr/0007-durable-workspace-manifest-and-erasure.md)
- [Architecture decision records](adr/)

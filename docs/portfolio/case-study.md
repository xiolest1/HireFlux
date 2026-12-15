# HireFlux engineering case study

[Try the public Demo](https://main.d2hpzyxyrru919.amplifyapp.com) · [Browse the repository](https://github.com/xiolest1/HireFlux) · [Read the walkthrough](walkthrough.md)

## Making the next step visible

A job search produces a stream of job links, messages, interviews and reminders. The candidate needs to know which opportunity is still moving, what they already committed to and what might deserve a follow-up. HireFlux is a candidate-owned workspace that connects those records from first draft to final outcome.

Home makes recorded commitments visible and uses stage age as a separate review signal. Applications brings together status, notes and history, while interviews attach preparation and debrief context to the same record. Analytics presents pipeline and outcome summaries with explicit denominators and small-sample guidance. That separation lets users act on their commitments while interpreting suggestions on their own terms. [Home implementation](../home-implementation-contract.md) · [Analytics definitions](../dashboard-and-analytics.md)

## Domain and data decisions

One FastAPI modular monolith keeps workflow policy and its transactions together. Routes translate validated HTTP input into service calls. The application services own status transitions, history and metrics. Repository protocols insulate those rules from DynamoDB storage details. React and TypeScript consume Zod-validated API responses and display server-derived state. [Architecture](../../ARCHITECTURE.md)

The DynamoDB model starts with the verified owner and known access patterns. Canonical records and required activity or projection updates share transactions. A mutable request supplies its expected version, so a stale edit cannot overwrite a newer change. Ordinary operations use key and index reads, and archive and restore preserve history. Milestones record what happened even when the current status changes. [Access patterns](../dynamodb-access-patterns.md) · [Status policy](../status-transitions.md)

## Workspace identity and concurrency

The public Demo issues a signed 24-hour session after seeding a fictional workspace. The deployed admission transaction guards policy version and counts reservations per lease, UTC day and minute. Replaying the same creation key recovers a ready workspace after a lost response while preserving its original expiry. Existing Personal Accounts authenticate through Cognito. Both paths derive ownership on the API, and the browser clears query state during identity changes. Public signup is governed by provider-side admission controls. The live landing page shows current availability. [Demo ADR](../adr/0004-isolated-recruiter-demo-sessions.md) · [Security and privacy](../security-and-privacy.md)

## From protected source to production

CDK defines the separate staging and production stacks. Amplify serves the React site, API Gateway and Lambda run the API on demand, and DynamoDB provides key-based persistence. This topology fits intermittent portfolio use and avoids a continuously staffed or provisioned application tier. It introduces real trade-offs around cold starts, transaction limits, eventual cleanup, provider configuration and billing attribution.

Protected CI checks the backend, frontend, dependencies, API contract, Lambda package and infrastructure. A repeatable Linux ZIP and environment-specific hosting checks qualify artifacts before release. Production publication is deliberate. The accepted release passed a real hosted smoke through workspace creation, grouped Applications, detail, Analytics and refresh. [Protected release](https://github.com/xiolest1/HireFlux/pull/7) · [Merged-main checks](https://github.com/xiolest1/HireFlux/actions/runs/49241863891)

## Lessons from operating the project

A failed production Demo issuance exposed an IAM gap for the lease-counter key family. Focused provider and transaction evidence drove a narrow correction that preserved the other key boundaries. The opening also showed why smoke tests should follow the UI’s actual grouped Applications endpoint. The final test verified the same browser identity across views and used server counters to establish that navigation and refresh did not consume another reservation.

An isolated synthetic restore and confirmed CloudWatch-to-SNS delivery established two operator procedures. Public Demo operation uses finite admission leases, armed autonomous renewal and operational and billing checks. The measured evidence supports a successful technical opening. Sustained demand, production failover and user outcome improvements require their own evidence. The owner accepted hosted Personal Account signup and email confirmation on December 15. Maintenance tracks the first scheduled automatic Demo renewal and other operating evidence separately. [Operations and recovery](../operations.md) · [Roadmap](../roadmap.md)

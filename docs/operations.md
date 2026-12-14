# Production operations and recovery

The Dec 14, 2026 technical opening qualified [application revision `e902895`](https://github.com/xiolest1/HireFlux/commit/e902895a46e966e43471a3028d0e068b1bc7ae53) through [protected PR #7](https://github.com/xiolest1/HireFlux/pull/7) and [merged-main CI](https://github.com/xiolest1/HireFlux/actions/runs/49241863891). Amplify published production job 5 and staging job 23. A browser issued one temporary workspace in production, opened Home, grouped Applications, Application Detail and Analytics, and restored the same workspace after refresh. Navigation and refresh used no additional reservations. This is a dated production check. Ongoing availability depends on the active admission policy.

## Routine maintenance

During the initial pilot, keep the existing operational email route and review admission status, aggregate and UTC-day capacity, time to expiry, recent API and Lambda signals, alarm history and available costs once daily. A reservation indicates allocation. It does not identify the visitor or establish demand from recruiters. Missing telemetry needs to be reported separately from sampled zero errors.

Review these signals and confirm operator coverage before a manual renewal. Keep renewals finite and review real demand before widening limits. During an incident, the authorized operator can conditionally close admission and strongly read back explicit OFF. Closure preserves accounting and valid signed sessions. The owner’s private runbook maintains the authenticated commands, exact policy checks and emergency fallback. [Admission control contract](production-admission-readiness.md)

CloudWatch monitors API server errors, Lambda errors and throttles, and DynamoDB errors and throttling. The production alarm-to-SNS email path was tested and the recipient confirmed delivery. A later check verified the subscription remained present. This provides an event-driven review path with provider and email delivery dependencies. Production and staging use separate cost budgets. Cost data can lag and admission controls only bound new workspace reservations. [AWS Budgets timing](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)

## Recovery evidence

An isolated AWS exercise created a small DynamoDB source populated with four fictional records, backed it up, restored the backup to a separate target and verified the records and relevant configuration. Live app functions kept their original table bindings and live roles were denied access to the target in policy simulations. The exercise resources were cleaned up. The scope establishes small synthetic DynamoDB restore and verification. Production failover, end-to-end recovery objectives and Cognito restoration remain unmeasured.

In a real recovery, choose a separately authorized restore point and target, verify schema, protections and data, and reconcile deletions later than the restore point before approving any cutover. Production retention and PITR protect against data loss while extending the period during which old copies can exist. [DynamoDB restore behavior](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/CreateBackup.html) · [Security and data lifecycle](security-and-privacy.md)

## Release identity

Application release evidence refers to the specific protected revision, hosted publication and backend artifact qualified together. Later documentation changes have their own revision. Application publication requires independent artifact and environment checks. Staging remains available for separately authorized qualification, with Demo and registration closed in the accepted baseline. [Deployment environments](deployment-environments.md) · [ERA IV roadmap](roadmap.md)

# Production operations and recovery

The Dec 14, 2026 technical opening qualified [application revision `e902895`](https://github.com/xiolest1/HireFlux/commit/e902895a46e966e43471a3028d0e068b1bc7ae53) through [protected PR #7](https://github.com/xiolest1/HireFlux/pull/7) and [merged-main CI](https://github.com/xiolest1/HireFlux/actions/runs/49241863891). Amplify published production job 5 and staging job 23. A browser issued one temporary workspace in production, opened Home, grouped Applications, Application Detail and Analytics, and restored the same workspace after refresh. Navigation and refresh used no additional reservations. This is a dated production check. Ongoing availability depends on the active admission policy.

## Routine maintenance

The December 15 owner-accepted operating baseline keeps the public application
hosted, Personal Account registration open, and autonomous Demo renewal armed.
Staging registration is closed and staging Demo is off. Production Demo leases
last at most seven days and allow 15 total reservations, five per UTC day and one
per minute. An issued signed Demo session lasts 24 hours independently of the
admission lease. Signup, confirmation, resend, recovery, isolation and data
lifecycle safeguards remain in force. Do not manually renew while automation is
armed. [Renewal contract](demo-renewal.md) · [Registration safeguards](personal-account-registration.md)

The next scheduled review is **December 17, 2026 at 3:30 p.m. EST (20:30 UTC)**.
The recorded lease expires at **3:58:34 p.m. EST (20:58:34 UTC)**. The first
eligible scheduled renewal is expected around **3:59 p.m. EST (20:59 UTC)**,
subject to eligibility and execution. Record a successful conditional replacement
and preserved accounting only after observing them. Treat a failure as a specific
operational investigation and preserve the existing safety controls. The review
at 3:30 cannot establish a later execution. Record the outcome when evidence is
available in a maintenance session.

> Perform the routine HireFlux maintenance review. Check application health, autonomous Demo renewal, admission capacity, Personal Account registration pressure, Cognito email headroom, operational alerts and available AWS costs. Preserve existing safeguards. Report material concerns and only request my intervention when necessary.

During a review, confirm the current policy and renewal enrollment, inspect the
replacement outcome and reservation accounting if executed, and check alarm
history and notification availability. Distinguish missing telemetry from sampled
zero errors. Reservations record allocations. An authorized incident closure
can disable renewal and set explicit OFF atomically. It preserves reservation
accounting and valid signed sessions. The private runbook holds operator
commands and closure procedures. Keep owner involvement focused on private
support, material incidents, financial review, dependency or security updates
and authentication when required.

Production and staging monthly budgets are **US$30** and **US$10**, respectively.
The combined additional fixed cost of renewal automation and registration
safeguards is estimated at **US$0.45/month**, excluding existing infrastructure and
usage-dependent charges. Billing data and budget notifications can lag.
[Monitoring and recovery evidence](#recovery-evidence) · [AWS Budgets timing](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)

CloudWatch monitors API server errors, Lambda errors and throttles, and DynamoDB
errors and throttling. The production alarm-to-SNS email path was tested and the
recipient confirmed delivery. A later check verified the subscription remained
present. Ongoing notification delivery depends on the provider and email path.

## Recovery evidence

An isolated AWS exercise created a small DynamoDB source populated with four fictional records, backed it up, restored the backup to a separate target and verified the records and relevant configuration. Live app functions kept their original table bindings and live roles were denied access to the target in policy simulations. The exercise resources were cleaned up. The scope establishes small synthetic DynamoDB restore and verification. Production failover, end-to-end recovery objectives and Cognito restoration remain unmeasured.

In a real recovery, choose a separately authorized restore point and target, verify schema, protections and data, and reconcile deletions later than the restore point before approving any cutover. Production retention and PITR protect against data loss while extending the period during which old copies can exist. [DynamoDB restore behavior](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/CreateBackup.html) · [Security and data lifecycle](security-and-privacy.md)

## Release identity

Application release evidence refers to the specific protected revision, hosted publication and backend artifact qualified together. Later documentation changes have their own revision. Application publication requires independent artifact and environment checks. Staging remains available for separately authorized qualification, with Demo and registration closed in the accepted baseline. [Deployment environments](deployment-environments.md) · [ERA IV roadmap](roadmap.md)

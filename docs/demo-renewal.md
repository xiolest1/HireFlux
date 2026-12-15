# Operating bounded public Demo renewal

An independent production stack uses an EventBridge scheduled rule every 15 minutes, a small Python Lambda and two CloudWatch alarms. The alarms invoke an independent relay Lambda that sends failure or missing-run notices to the existing operational SNS topic. The application, admission schema and signed 24-hour session behavior keep their existing deployment and release path.

| Option | Trade-off |
| --- | --- |
| Owner renews each finite lease | Keeps the existing boundary and adds no resources. Admission pauses whenever owner availability or sign-in delays renewal. |
| Continuous admission with daily and minute limits | Avoids the scheduler but removes the finite failure boundary and independent 15-reservation cap. It would need application and data-contract changes. |
| Scheduled finite renewal | Reuses the deployed policy and preserves an independent expiry. It adds a small scoped stack and keeps renewal subject to a separate owner-controlled record and live operational signals. |

The last option supports the desired public availability with limited change. One lease permits 15 allocations, five per UTC day and one per minute. Each replacement expires at most seven days after its write is prepared. Later renewals are eligible at most 30 minutes early, so an exhausted quota never triggers a refill and the normal minimum interval is 6 days 23 hours 30 minutes. The initial owner authorization can enforce a later cutoff. A missed deadline may recover for two hours when every check passes. After that, the owner decides whether to reopen and rearm.

## Signals and failure behavior

The renewal requires an exact match between the bounded admission policy and the owner's enrolled version, lease and deadline. It validates the current lease and UTC counters, current production alarm states and recent alarm history, a real API liveness response, the confirmed alert route and the existing monthly production budget status and spend. The liveness response establishes process availability. Database readiness, undetected privacy issues and deferred or untagged charges require separate evidence. An idle interval can have sparse application metrics.

The existing internal US$5 attributed-spend review trigger is an automation hold, including a provider forecast when available. The current estimate must be healthy and updated within 36 hours. Billing and forecasts can lag. The production and staging budgets are separate operational signals and do not cap charges. [AWS Budgets timing](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html)

Material missing or unacceptable evidence can latch the owner record in BLOCKED while the current lease expires independently. The alarm relay sends a transition notice. It has no access to admission or visitor data. An operator may disable renewal without closing the active lease, or atomically disable renewal and set explicit OFF. The automated transaction conditions both records, so stale deliveries and concurrent writes cannot overwrite an owner stop. An ambiguous write is reconciled with a strongly consistent transaction read.

## Owner commands

Ask Codex **“Check HireFlux Demo admission, current capacity, and renewal health.”** With the approved local profile, the equivalent read-back command is shown below. Supply the known owner account ID.

```powershell
& backend/.venv/Scripts/python.exe infra/automation/demo_operator.py status --account <approved-account-id>
```

Use `disable` to stop automatic renewal and leave the finite lease in force. Use `close` to also explicitly pause new issuance. Already signed sessions keep their normal expiry. Resolve the incident before deliberately reopening with an authorized bounded lease and running `arm`. The command requires a live preflight under the actual renewal role and will enroll only the exact existing bounded lease. Use `--not-before` with a UTC epoch second when the approval has an initial cutoff. Never run a competing manual renewal while the gate is ARMED.

For rollback, disable the authorization first, then disable the scheduled rule if the stack needs isolation. Prefer a scoped change to this separate stack. Leave the production application and table protections in place.

## Costs and deployment

Budget approximately **US$0.25 per month** for normal automation usage without credits. Two standard-resolution alarms account for about US$0.20. Roughly 3,000 short invocations per month, strongly consistent reads of small admission records, a few renewal-time checks and the existing SNS route account for the remainder. The additional cost depends on invocation time and volume. Existing hosting and workspace usage are separate. [CloudWatch pricing](https://aws.amazon.com/cloudwatch/pricing/) · [Lambda pricing](https://aws.amazon.com/lambda/pricing/) · [EventBridge pricing](https://aws.amazon.com/eventbridge/pricing/)

The stack can be synthesized with `npm run build` and `node build/bin/demo-renewal.js` from `infra`. Review the resulting isolated change set before executing. Bind only the independently verified production table and API. Existing operational AWS resources are referenced by name and are outside the stack's write path. The scheduling rule may run while disarmed. The first real renewal is separate operating evidence and can occur only when the authorized cutoff and live checks permit it.

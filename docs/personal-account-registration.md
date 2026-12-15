# Operating Personal Account registration

HireFlux uses the existing Amazon Cognito managed login and authorization-code
flow with PKCE. Cognito owns passwords, confirmation and recovery. The API
continues to derive the owner from verified identity. A new account starts
with an empty persistent workspace. Export and account deletion use the
existing protected workflows.

## Public entry controls

The landing page shows the Personal Account privacy disclosure and the
private support address before users leave for managed signup. The Cognito
provider setting and the application's verified configuration both control
the public entry. Direct clients can reach Cognito without using the landing
page. Provider-side triggers serve those requests too.

Two separately deployed, environment-bound functions use Cognito's Pre
sign-up trigger to meter creation and Custom message to reserve mail
capacity before Cognito sends. They return the existing provider event
unchanged when allowed. A failed or ambiguous counter transaction stops that
request. Sign-in with a valid existing credential does not use these triggers.

| Request category | Production/day | Staging/day |
| --- | ---: | ---: |
| Self-service signup attempts admitted by Pre sign-up | 8 | 2 |
| Initial confirmation | 8 | 2 |
| Confirmation resend | 6 | 2 |
| Password recovery | 12 | 4 |
| Other messages, including attribute verification | 4 | 2 |

The categories for messages reserve at most 40 across both pools, with ten
messages of headroom against the documented account-wide 50 default-email
limit. Buckets align to the provider's documented 09:00 UTC reset. Each
message category also permits at most two reservations per available opaque
Cognito subject. Aggregate limits still apply if Cognito does not supply an
opaque subject. Reservations are conservative and remain charged when later
provider delivery fails. The counters carry expiry. They contain no email
address, password, verification code or workspace contents.

Staging signup additionally requires the designated synthetic fixture
address, represented by its digest outside source control. The two execution
roles can only update their own table's admission-counter key family, using
DynamoDB transactions. They cannot access candidate records or change
provider settings. [Cognito quotas](https://docs.aws.amazon.com/cognito/latest/developerguide/quotas.html) · [Cognito triggers](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pools-working-with-lambda-triggers.html)

## Residual risks and cost

The provider limits email pressure across direct signup, resend and recovery.
An attacker can still consume the daily public signup allowance with different
addresses or target an existing recovery address. Separate recovery and
confirmation buckets preserve headroom across operations, while the
per-subject limit reduces repeated sends to one account. The system does not
identify a single actor across aliases or guarantee email delivery. Other
account users or pools using default email can consume the remaining AWS
headroom. Revisit the allocation before adding another pool.

AWS WAF could add network-level controls, but a single protected pool exceeds
the US$1 fixed-cost target. Dedicated SES would require a verified identity
and production access, and more sending capacity would still need abuse
controls. This approach keeps the current Cognito email mode and scope.

The two-series production pressure alarm is approximately US$0.20/month in
fixed alarm charges at standard resolution. The triggers and admission
counters add Lambda, DynamoDB and log usage. Existing Cognito usage remains
usage-based. At Essentials list price, 100 billable directly authenticated
monthly active users would cost approximately US$1.50 for Cognito before
hosting, storage and mail. Provider quotas, request counters and budget alerts
bound parts of the workload. Actual charges still depend on usage and
billing attribution. Existing US$30 production and US$10 staging budgets
remain in place. [CloudWatch pricing](https://aws.amazon.com/cloudwatch/pricing/) · [Cognito pricing](https://aws.amazon.com/cognito/pricing/) · [WAF pricing](https://aws.amazon.com/waf/pricing/)

## Owner support and incident response

Recheck Cognito email delivery and the production pressure alarm if users
report delayed messages or a burst of rejects. Record time, affected action
and a safe request reference. Ask users to contact
[private account and security support](mailto:hireflux.support@proton.me).
Keep passwords, codes, exports and visitor records out of support messages
and the public issue tracker. Support is best-effort.

For a material issue, ask Codex **“Close new HireFlux Personal Account
registration in production and verify existing access remains available.”**
Apply the targeted Cognito administrator-only setting before switching the
application advertisement to CLOSED. Verify each control independently and
keep the provider rate guards installed so direct resend and recovery remain
bounded. Existing sessions, workspace records, export and deletion stay in
their current lifecycle. A consumed verification code does not substitute for
observing successful hosted confirmation. Existing unconfirmed accounts may
still be confirmed under the provider's supported flow after closure.

## Deployment scope

Synthesize each separate stack with `npm run build` and
`node build/bin/account-admission.js` from `infra`, setting
`HIREFLUX_ACCOUNT_ADMISSION_STAGE` to the target environment. Bind the exact
existing pool, public app client and workspace table. Wire only
`LambdaConfig.PreSignUp` and `LambdaConfig.CustomMessage` on that pool.
The main stack can synthesize the exact binding with the
`accountAdmissionTriggerArn` context for the selected account and environment.

Publish the frontend privacy disclosure with registration closed. For
verification or opening, inspect the scoped change set for the provider
creation flag and application advertisement. Keep all other resource
properties and effective security settings in place. [Registration closure contract](production-admission-readiness.md)

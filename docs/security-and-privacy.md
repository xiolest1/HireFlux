# Security, privacy and data lifecycle

## Temporary Demo

Demo entry creates a fictional workspace and returns a signed bearer token valid for 24 hours. The browser keeps the session in tab session storage so a refresh can restore it. The API derives workspace ownership from verified identity. Use fictional information and treat any exported CSV as a file under your own control.

New workspaces depend on a finite admission lease and shared lease, UTC-day and minute allowances. The reservation transaction checks the current policy while allocating capacity. A same-key retry can recover a ready workspace without consuming a second reservation. Expiration, exhausted capacity and explicit closure pause new entry. Issued sessions retain their own expiration.

The server rejects an expired Demo token independently of storage cleanup. Temporary records carry DynamoDB TTL, which deletes eligible records asynchronously. Backup and operational-log retention follow separate policies. [Demo session architecture](adr/0004-isolated-recruiter-demo-sessions.md) · [AWS TTL behavior](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TTL.html)

## Persistent Personal Accounts

Personal Accounts use Cognito managed login with authorization code and PKCE. FastAPI verifies the access token and provider binding and derives the application owner. Persistent workspace records have a separate lifecycle. Provider-side controls bound public signup and account emails. See the [registration safeguards](personal-account-registration.md) and [accepted operating baseline](operations.md#routine-maintenance).

An authorized returning user can export application data as CSV. Full bounded JSON export and account deletion require recent authentication. Erasure checks ownership and the workspace manifest, guards concurrent writes, verifies live removal, then finalizes the exact Cognito identity. If the provider outcome is uncertain, the operation preserves minimal progress for reconciliation. Backup retention, operational logs and copies of exports have independent lifetimes. [Export contract](data-export.md) · [Erasure design](adr/0007-durable-workspace-manifest-and-erasure.md) · [Finalization procedure](account-finalization-operations.md)

## Request and infrastructure safeguards

- Repository access is scoped to the verified owner. Foreign and missing records share a 404 response. Status transitions and metrics are server-owned, and edits use optimistic version checks.
- Lambda uses an execution role with resource and key-family constraints. Normal request paths use key or index lookups and transactional writes. CORS allows the designated frontend origins.
- Production static hosting uses a content security policy, HSTS, framing restrictions and a no-referrer policy. Cognito handles passwords. Application logs use bounded operational metadata and safe error responses.
- Production DynamoDB uses deletion protection, retention and point-in-time recovery. Any restored copy requires a deletion-aware review and its own authorization before application cutover. [Operations and recovery](operations.md)

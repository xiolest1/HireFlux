# HireFlux résumé options

**General description.** Built and deployed HireFlux, a full-stack job-search workspace for managing applications, follow-ups, interview preparation and descriptive analytics, with an isolated public Demo on AWS.

- **Full-stack.** Built React and TypeScript workflows for applications, interviews and analytics, backed by a FastAPI service with server-owned state transitions and validated responses.
- **Backend.** Modeled owner-scoped DynamoDB access patterns and used transactions, optimistic concurrency and idempotent Demo issuance to preserve workspace and application integrity.
- **AWS cloud.** Defined separate staging and production environments with AWS CDK, and deployed Amplify Hosting, API Gateway, Lambda, DynamoDB, Cognito and CloudWatch/SNS with scoped execution permissions.
- **DevOps and platform.** Qualified deterministic Lambda packaging, infrastructure synthesis, schema parity and dependency checks in protected GitHub CI. Verified a hosted production Demo session through navigation, refresh and reservation reconciliation.
- **Operations.** Exercised an isolated fictional DynamoDB backup and restore and verified alarm email delivery. Implemented and deployed owner-gated automatic renewal for bounded production Demo admission.

[Engineering case study](case-study.md) · [Release and operations evidence](../operations.md)

# HireFlux

HireFlux gives job seekers one workspace for applications, follow-ups and interviews. It brings together details that otherwise live in inboxes, spreadsheets and calendars, and shows what needs attention next.

[Open the live Demo](https://main.d2hpzyxyrru919.amplifyapp.com) · [Product walkthrough](docs/portfolio/walkthrough.md) · [Engineering case study](docs/portfolio/case-study.md) · [Architecture](ARCHITECTURE.md)

Demo entry is available while a public admission lease has capacity. No signup is required. A successful entry starts an isolated workspace preloaded with fictional data and a signed 24-hour session. Use fictional information and save any CSV export you want to keep. The walkthrough is available whenever Demo entry is paused. Personal Accounts use a separate persistent workspace and managed sign-in. Check the live landing page for registration availability. [Security and data lifecycle](docs/security-and-privacy.md)

## What you can do

- See scheduled interviews, overdue follow-ups and opportunities that may need a review in Home.
- Track roles from draft through outcomes. Search, filter, take notes, archive and restore, or review a record’s activity history.
- Prepare for interviews with checklists, questions and debrief notes tied to the application.
- Review pipeline and outcome metrics. Analytics exposes the relevant sample and denominators and labels Demo data.

## Architecture

The React, TypeScript and Vite frontend is hosted on AWS Amplify. Amazon API Gateway sends API requests to a FastAPI modular monolith on Lambda. DynamoDB stores owner-scoped workspaces, and Cognito handles existing Personal Account sign-in. CloudWatch and SNS provide operational visibility. AWS CDK defines separate staging and production environments, and protected GitHub checks qualify changes before deliberate publication. Local development uses DynamoDB Local. [Deployed topology and design trade-offs](ARCHITECTURE.md) · [Production evidence and maintenance](docs/operations.md)

## Run locally

Use Node.js 22.12+, Python 3.13 or 3.14, uv 0.12.5+, Git and Docker Desktop with Linux containers. Run from the repository root in Windows Command Prompt.

```bat
uv sync --project backend --extra dev --locked
npm --prefix frontend ci
docker compose up -d dynamodb-local
backend\.venv\Scripts\python.exe backend\scripts\init_local_table.py
```

Start the API and frontend in separate terminals.

```bat
backend\.venv\Scripts\python.exe -m uvicorn hireflux_backend.main:app --app-dir backend\src --reload --port 8000
npm --prefix frontend run dev
```

Open the [local frontend](http://localhost:5173). Use the [backend guide](backend/README.md) for environment configuration and package verification, the [frontend guide](frontend/README.md) for Vite and hosting configuration, and the [infrastructure guide](infra/README.md) for CDK.

## Tests and CI

```bat
backend\.venv\Scripts\python.exe -m ruff check backend
backend\.venv\Scripts\python.exe -m ruff format --check backend
backend\.venv\Scripts\python.exe -m mypy backend\src
backend\.venv\Scripts\python.exe -m pytest backend
npm --prefix frontend run lint
npm --prefix frontend run typecheck
npm --prefix frontend run test
npm --prefix frontend run build
```

Backend integration tests use Moto and frontend tests mock the HTTP boundary. The protected quality workflow also checks the Lambda ZIP, isolated runtime behavior, infrastructure synth and table-schema parity, hosted artifact policy, dependency audits and SBOMs. [Quality workflow](.github/workflows/quality.yml) · [Supply chain](docs/supply-chain.md)

[Documentation index](docs/architecture.md) · [DevLog](docs/devlog.md) · [Maintenance roadmap](docs/roadmap.md)

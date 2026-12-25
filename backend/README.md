# InfiPaths backend

This is the independent Express + TypeScript backend. The existing React/Vite app is preserved under ../frontend.

## First run

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and fill in local values.
3. Provision PostgreSQL with the pgvector extension available.
4. Run `npm run db:generate`, then `npm run db:migrate`.
5. Start the API with `npm run dev`.

The API is deliberately limited to a health endpoint in this foundation commit. Do not expose learner, school, billing or AI routes until authentication and object-level authorisation are implemented and tested.

## Security status

- No API credentials are committed.
- No learner data is accepted by the health endpoint.
- AI provider code is isolated behind a provider interface.
- Authentication, billing webhooks and learner-facing AI routes are not yet enabled.
- The frontend's existing local/demo authentication is not production authentication.

See docs/IMPLEMENTATION_STATUS.md at the repository root for the staged integration plan.
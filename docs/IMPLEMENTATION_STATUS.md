# Implementation status

## Frontend hosting configuration\n- The Vercel project `infipaths-next` has been configured with `rootDirectory=frontend` so Vite builds from the preserved frontend folder. Backend remains a separate deployment target and is not deployed to Vercel by this project.\n\n## Completed in this foundation branch
- Preserved the existing Vite/React application under `frontend/`.
- Added an independent Express + TypeScript backend under `backend/`.
- Added environment validation, Helmet, CORS allow-listing, JSON size limits and API rate limiting.
- Added a non-sensitive health endpoint.
- Added a first-pass relational Prisma schema for identity, learner profiles, school memberships, seat allocation, subscriptions, entitlements, academic results, AI conversations, learner memory, knowledge documents, consent and audit events.
- Added an isolated Gemini provider adapter. It reads the model name and API key from backend environment variables; no credentials are committed.
- Added a Grade 8–12 tutor instruction baseline.

## Deliberately not enabled yet
- Production authentication and password/session flows.
- Protected learner, school and admin APIs.
- Payment provider integration and verified webhooks.
- Public AI chat endpoints or learner-specific memory retrieval.
- pgvector migration and curriculum ingestion pipeline.
- Production backend deployment.

These are intentionally gated. Exposing learner APIs or an AI endpoint before authentication and object-level authorisation would risk cross-learner disclosure.

## Next engineering sequence
1. Configure and test the frontend Vercel project with `rootDirectory=frontend`.
2. Install backend dependencies and validate the Prisma schema against a local PostgreSQL instance.
3. Finalise Better Auth + Prisma compatibility and implement account/session flows.
4. Add resource-level permissions and tests for learner/school/admin boundaries.
5. Implement persistence for existing frontend features, then connect the UI through a typed API client.
6. Add payment and entitlement lifecycle.
7. Enable AI chat only after authenticated context assembly, CAPS RAG, output safety and privacy tests exist.

# Implementation status

## Completed in this foundation branch
- Preserved the existing React + TypeScript + Vite application under `frontend/`.
- Added an independent Express + TypeScript backend under `backend/`.
- Configured the Vercel frontend project root to `frontend` and selected Node.js 22.x.
- Added backend environment validation, Helmet, CORS allow-listing, JSON size limits and API rate limiting.
- Added a non-sensitive backend health endpoint.
- Added a first-pass Prisma relational schema for identity, learner profiles, schools, memberships, seat allocations, subscriptions, entitlements, academic results, AI conversations/memory, knowledge documents, consent and audit events.
- Added an isolated Gemini provider adapter and a Level 1 tutor prompt baseline. No provider credentials are committed.
- Added a shared frontend API client, typed API errors, global toast notifications and an infinity-inspired loading indicator.

## Deliberately not enabled yet
- Production authentication and password/session flows.
- Protected learner, school and admin APIs.
- Payment provider integration and verified webhooks.
- Public AI chat routes or learner-specific memory retrieval.
- pgvector extension migration, embedding column and CAPS ingestion pipeline.
- Migration of localStorage-backed features to authenticated backend persistence.
- Production backend deployment.

These are intentionally gated. Exposing learner APIs or AI chat before authentication and object-level authorisation would risk cross-learner disclosure.

## Next engineering sequence
1. Install backend dependencies and validate the Prisma schema against PostgreSQL.
2. Finalise Better Auth + Prisma compatibility and implement account/session flows.
3. Add object-level permissions and automated learner/school/admin isolation tests.
4. Connect frontend registration/login and remove demo-only authentication after backend flows pass.
5. Persist learner profile, academic results, discovery, missions, roadmaps, portfolio, saved opportunities and mentor history.
6. Implement school subscription seats, individual plans, billing and entitlements.
7. Add pgvector migrations, verified CAPS ingestion and retrieval evaluation.
8. Enable AI chat only after authenticated context assembly, tool allow-lists, output safety and privacy tests exist.
9. Run mobile/tablet/desktop, accessibility, performance and security regression checks before production release.

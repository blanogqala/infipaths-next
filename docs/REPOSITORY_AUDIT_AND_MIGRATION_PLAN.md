# InfiPaths Repository Audit & Migration Plan

**Baseline:** `main` at `a242de192a00e75aea6f67fbdafe853a6f51dfa6`  
**Planning sources:**  
- *Backend Architecture, Database Design & Business Model* (6 pages; 20 December 2026)
- *Partner Briefing: Backend, AI & Data Architecture* (5 pages; 20 December 2026)

This document records the repository audit and the implementation sequence derived from the planning sources. It is deliberately a migration plan, not a claim that the target system is already implemented.

## 1. Non-negotiable product and architecture rules

1. One learner identity persists across Level 1 (Grades 8–12), Level 2 (tertiary) and Level 3 (graduate life).
2. The learner owns the account and permitted learning history. A school is a sponsor/payer, not the account owner.
3. Identity, school membership, subscription/payment and entitlement are separate domain concepts.
4. School departure or matric completion must not delete the learner account, academic history, achievements or permitted personal learning records.
5. A school portal is an organisation subscription, seat-allocation, invitation/removal, invoice and authorised aggregate-reporting portal. It is not a teacher/tutor workspace.
6. Frontend clients communicate with a versioned REST API. They never connect directly to PostgreSQL or call AI providers with secret keys.
7. Start with one modular Express backend. Preserve domain boundaries; do not introduce microservices without measured operational need.
8. PostgreSQL is the transactional source of truth; Prisma manages typed access and migrations; pgvector supports approved knowledge retrieval alongside keyword search.
9. AI is a backend capability, not a privileged administrator. Every request is authenticated, authorised, minimised, routed, validated and logged under policy.
10. Only verified payment-provider state may activate paid access. Webhooks must be authenticated, idempotent and auditable.
11. Private learner data is isolated. School reporting is purpose-limited and separated from private AI conversations/reflections.
12. The existing product must be mapped and migrated without silent feature omissions.

## 2. Current repository baseline

The PR that established the first frontend/backend split (#3) is **merged** into `main`. The merge commit is `a242de1`. This audit branch is based on that commit.

The repository contains 117 tracked paths. The current frontend is a React + TypeScript + Vite application under `frontend/`; a small Express backend exists under `backend/`.

### 2.1 Existing frontend product surfaces

| Existing screen / area | Current source | Migration destination |
|---|---|---|
| Landing and entry | `frontend/src/pages/LandingPage.tsx` | Keep in frontend; connect registration and public reference APIs where needed |
| Sign-in / onboarding | `AuthPage.tsx`, `OnboardingPage.tsx`, `features/auth/session.ts` | `identity` API + mature PostgreSQL-backed auth; remove demo session as authority |
| Learner dashboard / profile | `LearnerDashboard.tsx`, `ProfilePage.tsx` | `learners` module and persistent learner profile/preferences |
| Academics | `AcademicsPage.tsx` | `learning/academics`: subjects, curriculum, results, assessments, attempts, progress |
| Discovery | `DiscoverHub.tsx`, `DiscoverPage.tsx` | `learning/discovery`: assessment inputs, interests, strengths and match results |
| Careers | `CareersPage.tsx` | `learning/careers`: approved career reference data, search, detail and comparison |
| Missions / innovation | `MissionHub.tsx`, `MissionsPage.tsx`, `InnovationStudio.tsx` | `learning/missions` and project/innovation records |
| Roadmap | `RoadmapPage.tsx` | `learning/roadmaps` with persistent milestones and progress |
| Opportunities | `OpportunitiesPage.tsx` | `learning/opportunities`: verified directory, eligibility filters, saved items and application tracking |
| Portfolio / Talent Passport | `PortfolioPage.tsx`, `utils/talentBadges.ts` | `learning/portfolio` and passport entries/evidence |
| Mentor / AI | `MentorPage.tsx`, `FloatingMentorBubble.tsx` | `ai` orchestration, conversation persistence, safety and authorised learner context |
| Notifications | `NotificationsPage.tsx`, `features/notifications/NotificationsContext.tsx` | `learning/notifications` plus background delivery jobs |
| School dashboard | `SchoolDashboardPage.tsx` | `schools`, `billing`, `entitlements`; replace learner-facing demo summaries/resources with scoped organisation data |
| Shared application state | `context/AppContext.tsx` | Typed API queries/mutations and frontend state/cache; server is authoritative |
| Curriculum/career data | `data/saCurriculumAndCareers.ts` | Split reusable public reference data from learner-specific state; curate/version/import into backend-owned reference tables or approved knowledge documents |

The frontend currently includes a large demonstration dataset and persists workspace state in browser `localStorage`. This is useful for prototyping, but it is not a durable or secure source of learner, school, billing or academic records.

## 3. Legacy server and Firebase migration matrix

| Existing artifact / behaviour | What it currently does | Target destination | Removal gate |
|---|---|---|---|
| `frontend/server.ts` | Hosts the old Express server, Vite middleware/static frontend and legacy API routes | Replace with backend route modules and a separate frontend Vite dev server | All routes migrated, frontend callers updated, route tests passing, no remaining imports/scripts |
| `/api/careers`, `/api/careers/:id`, `/api/careers/compare` | Searches, fetches and compares static career profiles | `backend/src/modules/learning/careers` (public read endpoints; pagination and validation) | Contract tests and frontend integration complete |
| `/api/discovery/evaluate` | Validates bounded discovery inputs and runs deterministic matching | `backend/src/modules/learning/discovery` | Unit tests for matching and input validation; learner ownership/consent checks for persistence |
| `/api/opportunities` | Filters a static opportunity directory by grade, province, type, category and text | `backend/src/modules/learning/opportunities` | Directory data provenance/freshness policy, filters and tests complete |
| `/api/mentor/chat` | Sends message/history and client-provided learner context to legacy Gemini service | `backend/src/ai` orchestration and a protected learner conversation route | Auth, ownership, minimisation, prompt safety, provider abstraction, evaluation and API tests complete |
| `/api/academic/extract-report` | Accepts base64 PDF/JPG/PNG and extracts marks through Gemini | `backend/src/modules/learning/academics` + private upload/document-processing job + AI extraction tool | MIME/content verification, size limits, private storage, consent, deletion, validation and extraction tests complete |
| `frontend/server/services/geminiService.ts` | Legacy mentor prompt, retry/fallback behaviour and academic report extraction | Migrate useful prompt/task behaviour into versioned prompts and provider adapters under `backend/src/ai` | No frontend/server import remains; equivalent behaviour covered by tests |
| `frontend/firebase-applet-config.json` | Firebase app configuration | No direct replacement; backend owns application data and identity after migration | Firebase client/admin usage removed and deployment configuration checked |
| `frontend/firebase-blueprint.json` | Firebase-generated project blueprint/config | Archive only if it contains useful product requirements; otherwise remove | Requirements extracted and no build/runtime reference remains |
| `frontend/firestore.rules` | Firestore security policy for learner, school summary and school resource paths | Translate invariants into Express authorization policies, service-layer ownership checks, DB constraints and (where suitable) PostgreSQL RLS | Every invariant has an automated backend security test; do not delete before this gate |
| `frontend/firestore.rules.test.ts` | 12 adversarial security test cases | Rebuild as backend integration/security tests (the same threat cases, adapted to API/database semantics) | All 12 cases pass against real test infrastructure |
| `frontend/security_spec.md` | Documents ownership, verified identity, immutable fields, consent and school resource rules | Preserve as a source security specification under `docs/security`, then expand with the new model | Requirements migrated and linked to tests |
| Firebase dependencies in `frontend/package.json` | Includes Firebase client/admin and Firebase security plugin packages | Remove from frontend after import/build audit; do not move Firebase Admin into browser bundle | No imports, scripts, build plugins or deployment references remain |
| Legacy Express/security packages in frontend dependencies | Express, Helmet, rate limiter, dotenv and server-only tooling remain in frontend package | Keep server dependencies in backend only; frontend package contains browser/build dependencies | Frontend dev/build/lint and lockfile checks pass after cleanup |

### 3.1 Security invariants to preserve

The existing Firestore policy and its 12-case adversarial test specification identify these threats. They must become backend tests, not be discarded with Firebase:

1. User identity spoofing on account creation.
2. Privilege/role escalation and shadow-field injection.
3. Writes by unverified accounts where verification is required.
4. Cross-learner private-data reads.
5. Client-forged timestamps and mutation of immutable ownership fields.
6. Learner self-assertion of educator/teacher verification.
7. Oversized fields/payload resource exhaustion.
8. Invalid or poisoned resource identifiers.
9. Consent-gated school-summary disclosure.
10. Learner creation/modification of educator-only school resources.
11. Strict ownership checks on academic results, improvement plans, quiz attempts, discovery assessments, mission attempts, roadmaps, saved opportunities/careers, portfolio projects and mentor conversations.
12. School data access restricted to the relevant organisation and authorised purpose.

The old rules are a security requirements source, not the target authorization implementation. The new API must independently authenticate the actor and authorise the requested object; it must never trust a browser-supplied learner ID.

## 4. Backend foundation audit

### 4.1 What exists

- Express application/server entry points.
- Environment parsing with Zod.
- Helmet, CORS, JSON size limit and API rate limiting.
- Health route.
- Initial Prisma models for User, LearnerProfile, School, SchoolMembership, SchoolSubscription, SeatAllocation, IndividualSubscription, Entitlement, AcademicResult, AIConversation, AIMessage, LearnerMemory, KnowledgeDocument, KnowledgeChunk, ConsentRecord and AuditLog.
- A first AI provider interface, Gemini adapter and tutor prompt/service baseline.
- Frontend API client and typed API error.

### 4.2 Gaps against the two planning documents

| Required area | Current state | Required work |
|---|---|---|
| Identity | User and role enum exist; no integrated mature auth flow or protected routes | Evaluate Better Auth compatibility; implement verification, sessions, recovery, MFA policy, account lifecycle and migration/rollback plan |
| Roles and permissions | No complete role/permission middleware | Explicit role and resource policies; server-derived actor identity; object-level authorization |
| Learner lifecycle | Basic LearnerProfile only | Preferences, education history, level transitions and account continuity |
| Schools | Basic School, membership, subscription and seat allocation models | School administrators, invitations, allocation/release transactions, capacity enforcement, audit and organisation-scoped reporting |
| Billing | Subscription stubs only | Configurable plans, invoices, payments, refunds, provider references, reconciliation and lifecycle |
| Webhooks | Not implemented | Signed/authenticated webhook verification, event persistence, idempotency keys and replay protection |
| Entitlements | Basic Entitlement model only | Entitlement sources, feature access, validity windows and duplicate-coverage reconciliation |
| Academics | AcademicResult only | Subject, curriculum/version, topic, learning objective, assessment, quiz attempt and learning progress |
| Development | Not implemented as persistent domains | Discovery assessment, interests, strengths, careers, missions, projects, roadmaps, opportunities and passport entries |
| AI | Basic Gemini provider and tutor service | Provider registry/routing, orchestration, prompt versions, RAG, embeddings, memory lifecycle, tool allowlist, safety and evaluation |
| Knowledge | Document/chunk tables; no vector field or migration | pgvector extension, vector column/index, metadata filters, hybrid retrieval and ingestion/review pipeline |
| Governance | ConsentRecord and AuditLog only | Data retention, deletion requests, access policies and auditable consent purposes |
| Jobs | No background job system | Document extraction, embedding generation, notifications and other slow/bulk work |
| Testing | No complete backend test suite visible in the current tree | Unit, integration, security, webhook, AI evaluation and end-to-end tests |
| Operations | No completed backup/restore or monitoring controls documented in code | Health/readiness, structured logs, metrics, backup/restore runbook and incident procedures |

The current schema is a useful first draft, not the complete data model specified in the planning document. In particular, the planning model explicitly names Plan, Invoice, Payment, Refund, WebhookEvent, EntitlementSource, FeatureAccess, Subject, Curriculum, Topic, LearningObjective, Assessment, QuizAttempt, LearningProgress, DiscoveryAssessment, Interest, Strength, Career, Mission, Project, Roadmap, Opportunity, PassportEntry, PromptVersion, EvaluationResult, DataRetentionRecord, DeletionRequest and AccessPolicy.

The schema also needs reviewed constraints, relation semantics, deletion rules, indexes, enum/state modelling and a safe migration history. The pgvector extension and vector column/index are not present in the current Prisma schema.

## 5. Target project boundaries

Use the following as logical boundaries. Create a folder only when it contains implemented code and tests; do not create placeholder directories.

- `backend/src/modules/identity`
- `backend/src/modules/learners`
- `backend/src/modules/schools`
- `backend/src/modules/billing`
- `backend/src/modules/entitlements`
- `backend/src/modules/learning/academics`
- `backend/src/modules/learning/discovery`
- `backend/src/modules/learning/careers`
- `backend/src/modules/learning/missions`
- `backend/src/modules/learning/roadmaps`
- `backend/src/modules/learning/opportunities`
- `backend/src/modules/learning/portfolio`
- `backend/src/modules/learning/notifications`
- `backend/src/ai/providers`
- `backend/src/ai/orchestration`
- `backend/src/ai/rag`
- `backend/src/ai/embeddings`
- `backend/src/ai/memory`
- `backend/src/ai/tools`
- `backend/src/ai/safety`
- `backend/src/ai/evaluation`
- `backend/src/jobs`
- `packages/shared-types`
- `docs/architecture`, `docs/database`, `docs/security`, `docs/ai`, `docs/testing`, `docs/operations`

Keep the backend as one deployable modular monolith. Keep UI, routing, presentation state and typed API client in the frontend. Keep secrets and privileged integrations exclusively on the backend.

## 6. Implementation sequence and acceptance gates

### Phase 0 — Audit and migration design
- [x] Read both planning documents.
- [x] Confirm the merged repository baseline and enumerate tracked files.
- [x] Map current product screens, old API routes, Firebase artifacts and known security requirements.
- [ ] Complete import/dependency/reference scan and baseline frontend build/test checks.
- [ ] Approve the feature migration inventory and API contracts before deleting legacy code.

**Gate:** every existing screen/action/data source has an explicit keep, migrate, replace or retire decision.

### Phase 1 — Monorepo and clean application boundary
- [ ] Separate frontend and backend scripts/dependencies.
- [ ] Add shared API contracts and versioned route conventions.
- [ ] Remove legacy server files only after Phase 0 migration gates pass.
- [ ] Preserve existing product screens and visual behaviour during API migration.

**Gate:** frontend builds and runs independently; backend builds and runs independently; no frontend server runtime remains.

### Phase 2 — Database and identity foundation
- [ ] Finalise relational schema from the complete domain model.
- [ ] Add migrations, pgvector extension/column/index and seed strategy.
- [ ] Review and implement the mature auth library (Option B is the documented direction, subject to library/security review).
- [ ] Document account migration, verification/recovery, rollback and no-plaintext-password rule.
- [ ] Implement role, membership, ownership, consent and entitlement middleware.

**Gate:** authentication and adversarial cross-user/role tests pass against a real test database.

### Phase 3 — Commercial model
- [ ] Implement configurable plans and school contracts.
- [ ] Implement invitations, seat allocation/release and capacity invariants.
- [ ] Implement individual subscriptions, invoices, payments, refunds and reconciliation.
- [ ] Add a provider-independent South African payment interface.
- [ ] Add verified, idempotent webhook processing.
- [ ] Implement entitlement source resolution and duplicate-coverage prevention.

**Gate:** school exit preserves learner identity/history; invalid/duplicate payment events cannot grant duplicate or unverified access.

### Phase 4 — Product data and feature migration
- [ ] Replace localStorage as the authoritative store for learner/school records.
- [ ] Implement academic, discovery, career, mission, innovation, roadmap, opportunity, portfolio/passport and notification domains.
- [ ] Implement school organisation management and purpose-limited aggregate reporting.
- [ ] Preserve existing frontend workflows and add loading, empty, validation and error states.

**Gate:** each existing feature has API, persistence, authorization and regression coverage.

### Phase 5 — AI and curriculum intelligence
- [ ] Benchmark Gemini, OpenAI, Claude and open-weight candidates on the same educator-reviewed set.
- [ ] Implement provider-independent orchestration and versioned prompts.
- [ ] Ingest approved CAPS sources with source/version/grade/subject/topic/objective metadata.
- [ ] Implement hybrid keyword/vector retrieval and insufficient-evidence behaviour.
- [ ] Implement learner memory review/correction/expiry/deletion.
- [ ] Add narrow typed tools; deterministic calculation checks where appropriate.
- [ ] Add age-appropriate safety, privacy controls, evaluation and cost/latency budgets.

**Gate:** AI cannot query arbitrary records, access unrestricted files/SQL, change official grades/payments, or retrieve another learner's data.

### Phase 6 — Launch readiness
- [ ] Unit, integration, end-to-end, authorization, payment/webhook and AI evaluation suites.
- [ ] Load/performance tests, pagination/index review, pooling, timeouts and bounded retries.
- [ ] Private storage, encryption, secrets management, backup/restore and incident runbooks.
- [ ] POPIA lawful-basis, purpose, retention, data-subject rights, operator agreements and minors/privacy impact review with qualified South African advice.
- [ ] Operational monitoring and documented service-level targets based on measured baselines.

**Gate:** no production learner data until privacy, security, payment, recovery and operational controls are reviewed and verified.

## 7. Explicit deletion policy

Do not delete a file because its name looks old or because a replacement folder exists. A deletion is permitted only when all applicable conditions are satisfied:

1. Its behaviour and business rules have been identified.
2. Useful rules, prompts, data definitions and security requirements have been migrated.
3. All imports, runtime references, scripts, CI/build configuration and deployment references have been checked.
4. The replacement implementation exists and is tested.
5. Frontend/backend builds and regression/security tests pass.
6. The removal is made in a reviewable commit on a working branch.

The Firebase migration is therefore staged: extract security invariants and account migration requirements first; migrate identity/data access; verify all references; then remove Firebase files and packages. Never migrate plaintext passwords.

## 8. Known limitations of this audit

- The audit records tracked repository structure and inspected high-impact source files. The import/reference scan, package lock reconciliation and executable build/test baseline are still outstanding.
- No PostgreSQL instance was available through this repository inspection, so Prisma migrations, pgvector DDL and database integration tests have not been executed.
- No payment provider has been selected; the architecture requires a provider-independent interface and a comparison before selection.
- No AI provider is selected as best. The planning documents require the same educator-reviewed benchmark for each candidate.
- The documents are planning blueprints, not implementation or security certifications. POPIA and minors' privacy controls require qualified review before production.

## 9. Source alignment

- The six-page technical blueprint defines the product/account model, Option B authentication direction, backend modules, database entities, school/individual commercial model, payment/webhook rules, Level 1–3 experiences, AI boundaries, POPIA controls and definition of a successful foundation.
- The five-page partner briefing reinforces the modular Express monolith, PostgreSQL + Prisma + pgvector, provider benchmarking, RAG, learner memory, security, performance and nine-stage delivery sequence.
- The partner briefing explicitly places repository audit first and describes the target architecture as a planning baseline, not an implementation or security certification.


## 10. Follow-up source scan (complete frontend TypeScript source set)

A second pass inspected all 36 tracked TypeScript/TSX files under `frontend/src`, plus the frontend Vite/package configuration and legacy server callers.

### Confirmed runtime coupling

- `frontend/package.json` currently starts `tsx server.ts` for both `dev` and `start`; therefore the frontend's current local development entry point depends on the legacy server.
- `frontend/src/components/FloatingMentorBubble.tsx` calls the legacy `POST /api/mentor/chat` route and sends a browser-built `learnerContext` plus client-supplied message history.
- `frontend/src/pages/MentorPage.tsx` calls `GET /api/health` and `POST /api/mentor/chat`, also sending browser-built learner context/history.
- `frontend/src/pages/AcademicsPage.tsx` calls `POST /api/academic/extract-report`.
- The legacy server additionally exposes career, discovery and opportunity routes. No direct caller was found for those routes in the inspected source set; keep them as product-domain requirements and check whether they are called through any external consumer before retirement.
- `frontend/src/services/api/client.ts` is present but no import/use of `apiRequest` was found in the inspected frontend source set. Its default base path is `/api/v1`, while the active legacy calls use unversioned `/api/...` paths. Standardise callers on this typed client during migration and add an explicit Vite development proxy to the backend.
- `frontend/src/context/AppContext.tsx` owns the current in-memory workspace and persists learner, academic, discovery, mission, roadmap, saved career/opportunity, portfolio, mentor and school dashboard data to `localStorage`. It also loads prefilled demonstration learner/school datasets.
- `frontend/src/features/auth/session.ts` implements a browser `sessionStorage` flag, not authentication. `AuthPage.tsx` and the landing flow call it; protected routes currently depend on this prototype state.
- Notifications and some UI preferences/sidebar state are also browser-persisted. UI-only preferences may remain local; learner, school, academic, AI and entitlement records must move to authenticated backend APIs.
- `InnovationStudio.tsx` stores ideas in its own localStorage key and must be included in the project/innovation data migration.
- No Firebase SDK import was found in the 36 inspected `frontend/src` TypeScript/TSX files or the legacy Express server. However, Firebase client/admin/security-plugin packages, Firebase configuration/blueprint files, Firestore rules and Firestore rule test specifications remain tracked. Confirm the complete repository/lockfile/deployment reference scan before removing those packages and artifacts.
- The frontend package also includes server-only packages such as Express, Helmet, express-rate-limit and dotenv, plus `tsx` and Node/Express types. These belong in backend only if actually required there. `@google/genai` is used by the legacy Gemini server service and must remain backend-side during migration. `@supabase/supabase-js` and `firebase-admin` appear unused in the inspected source set, but remove only after checking all config/build/deployment references.
- The current Vite config has no API proxy configured. It also has a custom build plugin that copies `src/assets` to `dist/src/assets`; preserve and test this behaviour because the source comment explicitly documents its use by root-relative image URLs.

### Updated migration order for the three active legacy API callers

1. Implement protected, versioned `POST /api/v1/ai/conversations/:conversationId/messages` (or an equivalent documented contract) with authenticated actor identity, ownership checks, server-assembled minimal learner context, stored conversation history, provider routing and rate/cost controls. Do not accept arbitrary learner identity/context from the browser.
2. Implement a protected academic document extraction flow. Validate actual file bytes and MIME, enforce size limits, store files privately or process transiently, and return extracted marks as an untrusted draft requiring learner review before saving.
3. Add typed API client methods and Vite proxy configuration; migrate MentorPage, FloatingMentorBubble and AcademicsPage away from direct unversioned `fetch('/api/...')` calls.
4. Replace the browser session flag with real auth session state before enabling protected routes.
5. Move AppContext mutations and localStorage-backed learner records into domain API calls, feature by feature. Keep only non-sensitive UI preferences in localStorage.
6. Only then change frontend `dev`/start scripts to Vite and remove the legacy `frontend/server.ts` and `frontend/server/` tree.


## 11. Authentication library compatibility check

The planning documents approve Option B only subject to a mature-library/security review and a safe Firebase migration plan. A current review of Better Auth's official documentation supports it as a viable candidate for this Express + PostgreSQL + Prisma project:

- Better Auth documents a Prisma adapter for PostgreSQL. Its current adapter guide states that Prisma 6 or earlier can retain the existing Prisma Client setup, with a driver adapter optional; this is compatible with the repository's current Prisma 6.19 dependency. The guide also describes generating the required schema and then applying it through Prisma migrations.
- Better Auth's Express integration documents the Node handler at `/api/auth/*` for Express 4 and explicitly requires mounting it before `express.json()`, because the JSON parser consumes the request stream.
- Better Auth's installation documentation requires a high-entropy secret of at least 32 characters and a configured base URL.
- The library's database schema includes user, session, account and verification records. These must be reconciled with InfiPaths' existing User model and application roles rather than blindly replacing the application data model.

**Decision:** retain Better Auth as the preferred Option B candidate for implementation, subject to a pinned version, dependency/security review, generated schema reconciliation, email delivery integration, secure cookie/origin configuration, rate limiting, account recovery tests and the documented migration/rollback plan. Do not claim authentication is implemented merely because the package is added. Do not enable production sign-up until verification and password-reset email delivery are operational.

Official references reviewed:
- Better Auth Prisma adapter: https://better-auth.com/docs/adapters/prisma
- Better Auth Express integration: https://better-auth.com/docs/integrations/express
- Better Auth installation and secret requirements: https://better-auth.com/docs/installation
- Better Auth database core schema: https://better-auth.com/docs/concepts/database

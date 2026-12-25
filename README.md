# InfiPaths

South African educational intelligence platform.

- `frontend/`: the existing React + TypeScript + Vite learner and school experience, preserved from the previous repository root.
- `backend/`: independent Express + TypeScript API, Prisma data model and AI provider foundation.
- `docs/`: implementation notes and architecture decisions.

The frontend and backend are intentionally separate deployments. The backend is not deployed by Vercel in this stage. See `backend/README.md` and `docs/IMPLEMENTATION_STATUS.md`.

**Security note:** the frontend still contains prototype/demo authentication and local-only data flows. Do not use real learner information until backend authentication, authorisation, persistence and privacy controls are complete.

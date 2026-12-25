# New prototype integration

The December 10 uploaded ZIP is the base. The previous GitHub application was not replaced or modified. Exact Git blob hashes for the imported logo and three WebP illustrations match the existing GitHub main branch. The compact symbol is a crop of that logo.

## Architecture
- `src/components/AppShell.tsx`: responsive floating desktop sidebar, mobile drawer, top header.
- `src/components/layout/navigation.ts`: nine learner navigation destinations; school navigation separate.
- `src/components/layout/AuthLayout.tsx`: shared illustrated authentication scene.
- `src/pages/AuthPage.tsx`: sign-in, learner registration and recovery preview.
- `src/features/auth/session.ts`: browser-tab demo session marker, not authentication.
- `src/styles/`: isolated shell and authentication CSS.
- Existing landing, academic, careers, discovery, missions, roadmap, opportunity, portfolio, mentor, school pages and API retained.

## Important limitations
The supplied prototype uses a single browser-local workspace; changing demo presets or creating a fresh workspace replaces current data, with confirmation. No passwords are verified/stored. Recovery sends no email. School preview uses sample educator data. Admin dashboard is absent from this prototype and intentionally not simulated as a working admin portal. The original app is Grade 8–12 focused; tertiary and graduate journeys are not implemented by this visual integration. Firebase configuration/rules supplied in the ZIP are retained, but the app context currently persists data locally. No live AI was tested; Gemini requires a server-side key. API endpoints are not authenticated and must not be exposed with real learner data or an unrestricted paid AI key. Curriculum and opportunity entries have not been independently verified. Full browser, dependency, production build and security testing remains outstanding. Syntax and local import checks were performed with the available TypeScript parser; they do not replace compilation.

## Test manually
- Open `/`, sign in or register, complete onboarding; returning local learner should skip onboarding.
- Preview school portal; note confirmation before replacing current demo workspace.
- Verify all nine sidebar destinations and existing internal tabs, then collapse and expand sidebar.
- At phone/tablet widths open and close navigation; verify profile and logout actions.
- Check `/login`, `/register`, `/forgot-password` and responsive artwork; no real reset emails expected.
- Run `npm run lint` and `npm run build` before deployment.

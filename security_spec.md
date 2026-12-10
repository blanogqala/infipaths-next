# InfiPaths Security Specification (Payload-First TDD)

## 1. Data Invariants
1. A user profile at `/users/{userId}` can only be read, created, or updated by the authenticated owner (`request.auth.uid == userId`) with a verified email.
2. Users cannot assign or escalate themselves to privileged roles outside `['learner', 'educator']`, and `portfolioProjects.verifiedByTeacher` must always be `false` when created or edited by a learner.
3. All private learner subcollections (`academicResults`, `improvementPlans`, `quizAttempts`, `discoveryAssessments`, `missionAttempts`, `roadmaps`, `savedOpportunities`, `savedCareers`, `portfolioProjects`, `mentorConversations`) are strictly isolated to the owning `userId` (`request.auth.uid == userId`).
4. `uid` and `createdAt` fields are immutable after document creation; `createdAt` and `updatedAt` must equal `request.time`.
5. Every string and list field has explicit type and maximum size constraints; document IDs match `^[a-zA-Z0-9_\-]+$` with max length 128.
6. Consent-gated school summaries (`/schoolSharedSummaries/{userId}`) never contain PII (no email, no surname) and can only be read by an educator when `consentGiven == true` and `schoolCode` matches the educator's `schoolCode`.
7. School guidance resources (`/schoolResources/{resourceId}`) can only be created by verified educators (`role == 'educator'`) and modified/deleted only by the creating `educatorUid`.

## 2. The "Dirty Dozen" Payloads
1. **Identity Spoofing on User Create**: Creating `/users/otherUid` while signed in as `learnerA` -> `PERMISSION_DENIED`.
2. **Shadow Field Injection on User Create**: Creating `/users/learnerA` with extra `isAdmin: true` field -> `PERMISSION_DENIED`.
3. **Unverified Email Write**: Creating `/users/learnerA` when `email_verified == false` -> `PERMISSION_DENIED`.
4. **Privilege Role Escalation**: Creating `/users/learnerA` with `role: 'admin'` -> `PERMISSION_DENIED`.
5. **Cross-User PII Read**: Reading `/users/learnerB` while signed in as `learnerA` or `educator1` -> `PERMISSION_DENIED`.
6. **Fake Server Timestamp**: Creating `/users/learnerA/academicResults/res1` with backdated client `createdAt` -> `PERMISSION_DENIED`.
7. **Immutable Field Mutation**: Updating `createdAt` or `uid` on `/users/learnerA/academicResults/res1` -> `PERMISSION_DENIED`.
8. **Teacher Verification Bypass**: Creating a portfolio project with `verifiedByTeacher: true` as a learner -> `PERMISSION_DENIED`.
9. **Oversized Payload / Resource Exhaustion**: Injecting a 5,000-character string into `subject` or `firstName` -> `PERMISSION_DENIED`.
10. **ID Poisoning**: Creating a document at `/users/learnerA/roadmaps/bad$id!@#` -> `PERMISSION_DENIED`.
11. **Consent-Gated Summary Leak**: Educator reading `/schoolSharedSummaries/learnerA` when `consentGiven == false` -> `PERMISSION_DENIED`.
12. **Unauthorized Resource Creation**: A learner attempting to create `/schoolResources/res1` -> `PERMISSION_DENIED`.

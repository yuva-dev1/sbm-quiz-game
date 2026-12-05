# My Progress stakeholder preview

Adapted from the student overview and Results view introduced in PR #51. The
preview combines weekly completion, latest and best scores, and expandable,
dated attempts in one responsive view. Switch the sample profile to see a
student who has not attempted a quiz. The average uses the latest score for
each attempted week; it is not an official course grade.

Run from the repository root:

```sh
npm ci # From the monorepo root, for the shared PostCSS config
cd apps/self-paced-course
npm ci
npm run dev
```

Open http://localhost:5173/preview/my-progress/ (or use the port Vite prints).
There is no API server or login to configure. All weeks, profiles, and scores
are synthetic. The preview uses a separate Vite HTML entry that is served only
by the dev server; the default production build does not include it. Do not
publish it to Squarespace or point it at production data.

Before connecting real scores, confirm how the backend will verify an active
student's identity and enrollment. A Squarespace member ID is a lookup key,
not proof of the signed-in user's identity. Keep the production dashboard
read-only, and decide how missed quizzes and retakes count before showing an
official course grade.

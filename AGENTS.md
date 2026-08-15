# Forever Young Tours — Agent Notes

The platform is a monorepo with two active parts:

- `frontend/` — React 18 + Vite + Tailwind single-page app. All data access goes
  through the REST API client in `frontend/src/utils/api.js` (axios) and the
  hooks in `frontend/src/hooks/useApi.js`.
- `backend/` — Node.js + Express + Prisma + PostgreSQL API. This is the only
  live backend (deployed to AWS Elastic Beanstalk). Server entry:
  `backend/src/index.ts`; Prisma schema: `backend/prisma/schema.prisma`.

The old PHP site lives in `old_version/` (archived, read-only reference).
`production-tours-backup/` contains database snapshot exports from the retired
Convex backend — treat as backup data, not source code.

When working on backend code, follow the existing Express route → controller
pattern in `backend/src/`. When working on frontend data access, reuse the hooks
in `frontend/src/hooks/useApi.js` rather than calling axios directly.

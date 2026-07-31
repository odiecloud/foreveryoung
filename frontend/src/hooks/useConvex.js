// ─── Backward-compatibility shim ───────────────────────────────────────────
// All hooks now live in useApi.js (Node.js backend).
// This file re-exports everything so existing imports keep working.
export * from './useApi'

// getSubdomainSlug moved to utils/subdomain.js but kept here for any legacy import
export { getSubdomainSlug } from '../utils/subdomain'

# Cloudflare Deployment Guide - Forever Young Tours

## Architecture

**Frontend**: Cloudflare Pages (React/Vite)
**Backend**: Cloudflare Workers (API)
**Database**: Cloudflare D1 (Serverless SQLite)

---

## Prerequisites

1. Cloudflare account
2. Node.js 18+
3. Wrangler CLI installed globally

```bash
npm install -g wrangler
```

---

## Step 1: Setup Wrangler

Login to Cloudflare:

```bash
wrangler login
```

---

## Step 2: Create D1 Database

```bash
wrangler d1 create foreveryoung
```

Copy the database ID from the output and update `wrangler.toml`:

```toml
[[d1_databases]]
binding = "DB"
database_name = "foreveryoung"
database_id = "YOUR_DATABASE_ID_HERE"
```

---

## Step 3: Initialize Database

Run the schema:

```bash
npm run db:init
```

Optional - Seed with sample data:

```bash
npm run db:seed
```

---

## Step 4: Deploy Backend (Workers)

From project root:

```bash
npm install
npm run deploy
```

Your API will be deployed to: `https://foreveryoung-backend.YOUR_SUBDOMAIN.workers.dev`

---

## Step 5: Deploy Frontend (Pages)

### Option A: Deploy via GitHub (Recommended)

1. Push your code to GitHub
2. Go to Cloudflare Dashboard → Pages
3. Click "Create a project" → "Connect to Git"
4. Select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `frontend`
6. Add environment variables:
   - `VITE_API_URL` = `https://foreveryoung-backend.YOUR_SUBDOMAIN.workers.dev`
7. Click "Save and Deploy"

### Option B: Deploy via CLI

```bash
cd frontend
npm install
npm run build
npx wrangler pages deploy dist --project-name=foreveryoung
```

---

## Step 6: Update Frontend API URL

Update `frontend/.env.production`:

```env
VITE_API_URL=https://foreveryoung-backend.YOUR_SUBDOMAIN.workers.dev
```

Rebuild and redeploy frontend:

```bash
cd frontend
npm run build
npx wrangler pages deploy dist --project-name=foreveryoung
```

---

## Step 7: Configure Custom Domain (Optional)

### For Frontend (Pages):
1. Go to Pages → Your Project → Custom domains
2. Add your domain (e.g., `foreveryoungtours.com`)
3. Follow DNS instructions

### For Backend (Workers):
1. Go to Workers → Your Worker → Settings → Triggers
2. Add custom domain (e.g., `api.foreveryoungtours.com`)
3. Update frontend `.env.production` with new API URL

---

## Environment Variables

### Backend (Workers)
Set via Wrangler or Dashboard:

```bash
wrangler secret put JWT_SECRET
wrangler secret put ADMIN_EMAIL
```

### Frontend (Pages)
Set in Cloudflare Dashboard → Pages → Settings → Environment Variables:

- `VITE_API_URL`
- `VITE_APP_NAME`

---

## Database Management

### Execute queries:
```bash
wrangler d1 execute foreveryoung --command="SELECT * FROM users LIMIT 5"
```

### Backup database:
```bash
wrangler d1 export foreveryoung --output=backup.sql
```

### Restore database:
```bash
wrangler d1 execute foreveryoung --file=backup.sql
```

---

## Monitoring & Logs

### View Worker logs:
```bash
wrangler tail
```

### Check analytics:
- Cloudflare Dashboard → Workers → Your Worker → Metrics
- Cloudflare Dashboard → Pages → Your Project → Analytics

---

## Cost Estimation

### Free Tier Includes:
- **Workers**: 100,000 requests/day
- **Pages**: Unlimited requests, Unlimited bandwidth
- **D1**: 5GB storage, 5M reads/day, 100K writes/day

### Beyond Free Tier:
- **Workers**: $5/month for 10M requests
- **D1**: $0.75 per million reads, $0.50 per GB storage

---

## Local Development

### Backend:
```bash
npm run dev
# Runs on http://localhost:8787
```

### Frontend:
```bash
cd frontend
npm run dev
# Runs on http://localhost:5173
```

Update `frontend/.env.local`:
```env
VITE_API_URL=http://localhost:8787
```

---

## Deployment Checklist

- [ ] Wrangler installed and authenticated
- [ ] D1 database created and ID added to wrangler.toml
- [ ] Database schema initialized
- [ ] Backend deployed and tested
- [ ] Frontend environment variables configured
- [ ] Frontend deployed
- [ ] Custom domains configured (optional)
- [ ] SSL certificates active
- [ ] Test all API endpoints
- [ ] Test authentication flow
- [ ] Monitor logs for errors

---

## Troubleshooting

### Backend not responding:
- Check Worker logs: `wrangler tail`
- Verify D1 database binding in wrangler.toml
- Test locally: `npm run dev`

### Frontend API errors:
- Verify VITE_API_URL is correct
- Check CORS headers in Worker
- Inspect network tab in browser DevTools

### Database errors:
- Check D1 query syntax (SQLite, not MySQL)
- Verify table names and columns match schema
- Use `wrangler d1 execute` to test queries

---

## Migration from MySQL

If you have existing MySQL data:

1. Export MySQL data to SQL
2. Convert MySQL syntax to SQLite
3. Import using: `wrangler d1 execute foreveryoung --file=data.sql`

Key differences:
- `AUTO_INCREMENT` → `AUTOINCREMENT`
- `DATETIME` → `TEXT` (ISO 8601 format)
- `TINYINT(1)` → `INTEGER` (0/1 for boolean)

---

## Support

- Cloudflare Workers Docs: https://developers.cloudflare.com/workers
- Cloudflare Pages Docs: https://developers.cloudflare.com/pages
- Cloudflare D1 Docs: https://developers.cloudflare.com/d1
- Discord: https://discord.gg/cloudflaredev

---

**Deployment Complete!** 🚀

Your Forever Young Tours platform is now running on Cloudflare's global edge network.

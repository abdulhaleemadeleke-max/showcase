# BIG CEO Showcase v3 — Fixed Login + Member Accounts + Private Deal Inbox

This package is a Vercel website with server API routes. It will **not** work by double-clicking `public/index.html` or by opening it as `file:///...`; sign-in, publishing, member accounts, likes/comments, and private messages require Vercel hosting plus a Redis database.

## Upload layout (important)
Upload the **contents of this ZIP's root** to the root of your GitHub repository. The repo root must directly contain `package.json`, `vercel.json`, `api/`, and `public/`. Do not put these inside another nested folder.

## Deploy
1. Push these files to GitHub.
2. In Vercel, import that GitHub repository. Set Root Directory to the repository root. Framework preset can be Other; no build command is required.
3. Create an Upstash Redis database and connect it to your Vercel project (or add its REST URL and token manually).
4. In Vercel → Project → Settings → Environment Variables, add all four:
   - `UPSTASH_REDIS_REST_URL` — Upstash REST URL
   - `UPSTASH_REDIS_REST_TOKEN` — Upstash REST token
   - `ADMIN_PASSWORD` — the creator login password (you may choose `PASSWORD`, but use a stronger private password for a public site)
   - `ADMIN_KEY` — a separate long random secret; do not use the admin password here
5. Add variables for Production (and Preview if testing there), save, then go to Deployments and redeploy the latest commit.
6. Open the Vercel deployment's Visit link (not a local file URL). Test the homepage, Creator sign in, member signup, and private deal message.

## Features
- Public project showcase: links, text descriptions, image/video URLs
- Public likes and comments
- Creator-only publishing and deleting posts
- Creator sign-in and studio panel
- Visitor signup/login with username + password
- Signed-in visitors can privately send deal inquiries to creator
- Creator can view inbox and save a reply

## Troubleshooting
- If homepage returns 404: verify `public/index.html` exists in GitHub at the repo root under `public/`, and that Vercel Root Directory points to the folder containing `package.json`.
- If login says admin setup is incomplete: add `ADMIN_PASSWORD` and `ADMIN_KEY` in Vercel and redeploy.
- If feed/accounts/messages say database unavailable: verify both Upstash variables are present and correct, then redeploy.
- If you are opening a `file:///` address, use the deployed Vercel `https://...vercel.app` URL instead.
- Never put Redis credentials or `ADMIN_KEY` in the public HTML, screenshots, or posts.

This is code ready for deployment; it is not automatically published to your Vercel account from this ZIP.

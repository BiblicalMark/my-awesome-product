# First Project

This repository now contains a **Next.js 13+ (app directory) TypeScript** application. It serves as the combined frontend and backend for the MVP.

## Setup (Windows / devcontainer)

1. Ensure Node, npm, Git and `gh` are installed and available in your shell (restart terminal if needed).
2. Create a `.env` file based on `.env.example` and populate the values (GitHub OAuth, Stripe keys, NEXTAUTH_SECRET, etc.).
3. In the project root run:

```powershell
npm install           # install dependencies
npx prisma migrate dev --name init   # create local SQLite database and generate client

# After environment vars are set
- run `npx prisma migrate dev` again whenever you change the schema
- `npm run dev` will start Next.js with authentication enabled

## Authentication & Database

This project uses NextAuth with the Prisma adapter and SQLite for persistence.
After setting `GITHUB_ID`/`GITHUB_SECRET` in `.env`, you can sign in with GitHub.

## Analytics

A lightweight `lib/analytics.ts` helper logs events in development and is ready
for integration with a 3rd-party provider.

## Stripe Billing

Modify `.env` to include `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_STRIPE_PRICE_ID`.
Use the `/subscribe` page to start a checkout session. A webhook handler
(`/api/stripe/webhook`) is implemented to synchronize subscription events into the database.
Set `STRIPE_WEBHOOK_SECRET` with the signing secret from your Stripe dashboard.

## User Dashboard & Activity

- `/dashboard` displays current points, streak and subscription status.
- `/activity` is a placeholder for the core engagement mechanic; clicking the button
  awards a point and updates the streak.
- API routes `/api/user` and `/api/activity` back these pages.

## Beta Deployment

Push to GitHub and connect the repo to Vercel (one-click import). The `ci.yml`
workflow will build the Next.js app on every push. Configure environment variables
in Vercel's dashboard matching `.env` values.

For a quick local test, run:

```bash
npm run dev
```

with `.env` properly configured.
```

3. Start the development server:

```powershell
npm run dev           # open http://localhost:3000 in your browser
```

You can begin editing by modifying `app/page.tsx`; changes auto-refresh.

### Devcontainer/Codespace (optional but recommended)

Open this repo in a GitHub Codespace or in VS Code using the Remote‑Containers extension. The supplied `.devcontainer/devcontainer.json` will
provision Node, install dependencies, and forward port 3000. Inside a codespace the Copilot Chat UI will
show **Run** buttons next to shell snippets.

## GitHub & Deployment

If you haven’t pushed the code yet, run:

```powershell
# set your git identity once
git config --global user.name "Your Name"
git config --global user.email "you@example.com"

# commit and push
git add .
git commit -m "chore: initial Next.js scaffold"

# authentication and remote creation
gh auth login       # follow prompts
gh repo create my-awesome-product --public --source=. --remote=origin -y

# push to GitHub
git push -u origin main
```

Once on GitHub you can connect this repo to Vercel, Netlify, or any provider of your choice.

Additionally, see `.github/workflows/ci.yml` for a simple CI build.

---

Ask me to add authentication, billing, or engagement features next!


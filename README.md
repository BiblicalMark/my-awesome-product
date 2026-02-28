# First Project

This repository now contains a **Next.js 13+ (app directory) TypeScript** application. It serves as the combined frontend and backend for the MVP.

## Setup (Windows / devcontainer)

1. Ensure Node, npm, Git and `gh` are installed and available in your shell (restart terminal if needed).
2. In the project root run:

```powershell
npm install           # install dependencies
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


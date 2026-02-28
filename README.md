# Project Starter — MVP scaffold

This repo contains a minimal scaffold to get you started building the MVP and to prepare your machine for development.

Next steps (Windows):

1. Open PowerShell as Administrator and run:

```powershell
.\setup.ps1
```

2. Initialize git, commit, and create a GitHub repo (example):

```powershell
git init
git add .
git commit -m "chore: initial scaffold"
gh auth login
gh repo create my-awesome-product --public --source=. --remote=origin -y
git push -u origin main
```

3. Open the project in VS Code and enable Copilot/GitHub extensions.

Run the simple prototype locally:

```powershell
npx http-server prototype -p 3000
# then open http://localhost:3000
```

If you want, I can scaffold a full React + Node prototype next and set up CI, tests, and billing wiring.

Files added:
- `setup.ps1` — Windows setup script for developer tooling
- `.gitignore` — common ignores
- `prototype/` — tiny interactive static demo

If you want me to attempt any git/gh commands from here, give me permission to run them or provide a GitHub Personal Access Token.

---
Be mindful: I cannot install system software on your machine without you running the installer script; I created `setup.ps1` to automate it for you.
# Project Starter — MVP scaffold

This repo contains a minimal scaffold to get you started building the MVP and to prepare your machine for development.

Next steps (Windows):

1. Open PowerShell as Administrator and run:

```powershell
.\setup.ps1
```

2. Initialize git, commit, and create a GitHub repo (example):

```powershell
git init
git add .
git commit -m "chore: initial scaffold"
gh auth login
gh repo create my-awesome-product --public --source=. --remote=origin -y
git push -u origin main
```

3. Open the project in VS Code and enable Copilot/GitHub extensions.

Run the simple prototype locally:

```powershell
npx http-server prototype -p 3000
# then open http://localhost:3000
```

If you want, I can scaffold a full React + Node prototype next and set up CI, tests, and billing wiring.

Files added:
- `setup.ps1` — Windows setup script for developer tooling
- `.gitignore` — common ignores
- `prototype/` — tiny interactive static demo

If you want me to attempt any git/gh commands from here, give me permission to run them or provide a GitHub Personal Access Token.

---
Be mindful: I cannot install system software on your machine without you running the installer script; I created `setup.ps1` to automate it for you.

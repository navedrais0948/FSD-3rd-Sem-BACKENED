# Experiment 10: GitHub Project Preparation & Submission

## Aim
To organize and prepare the complete 10-experiment Full Stack Development (MERN Stack) practical repository for safe submission to GitHub with proper documentation, `.gitignore`, and environment variable templates.

## Theory
Submitting a Node.js/MERN project to GitHub requires more than uploading code:
- **`.gitignore`** prevents committing heavy reproducible folders (`node_modules/`), OS/editor metadata, logs, temporary runtime folders, and sensitive secrets (`.env`).
- **`.env.example`** documents required configuration keys using safe placeholder values only.
- **`README.md`** gives reviewers, faculty, and classmates clear instructions for installation, running each experiment, configuring MongoDB, and testing APIs.
- Always inspect `git status` and `git check-ignore` before staging, committing, and pushing.

## Procedure

### 1. Pre-Submission Checklist
- [x] All 10 experiment folders are independently organized inside the repository root.
- [x] Root [README.md](../README.md) documents structure, prerequisites, installation, execution, MongoDB setup, API endpoints, and technologies.
- [x] Root [.gitignore](../.gitignore) ignores `node_modules/`, `.env` files, logs, IDE/OS files, and temporary sandbox outputs.
- [x] All `.env.example` templates contain only placeholders (no real passwords or keys).
- [x] No commits or pushes were performed automatically.
- [ ] Review all files locally and verify no real credentials appear anywhere.
- [ ] Configure MongoDB / Atlas locally and run live tests for Experiments 7, 8, and 9 before final viva/submission.

### 2. Verify Ignored Files
```bash
git check-ignore -v .env Experiment-08-MongoDB-CRUD/.env Experiment-09-Student-REST-API/.env Experiment-04-GraphQL/node_modules Experiment-06-Express-HTML/node_modules Experiment-08-MongoDB-CRUD/node_modules Experiment-09-Student-REST-API/node_modules
```

### 3. Manual Git Submission Commands
```bash
# 1. Check current repository status (notice any pre-existing changes such as deleted gitcommand.txt)
git status

# 2. Stage all files you want to submit
git add .

# 3. Verify staged files before committing
git status
git diff --cached --stat

# 4. Commit changes
git commit -m "Complete FSD MERN Stack practicals (Experiments 1-10)"

# 5. Push to GitHub (use 'main' if your default branch is main)
git push origin master
```
If no remote is configured yet:
```bash
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin master
```

## Code / Configuration Files
- [../.gitignore](../.gitignore) — Excludes `node_modules/`, `.env`, logs, editor files, and `Experiment-02-File-System/sandbox/`.
- [../.env.example](../.env.example) — Root sample environment variables template.
- [../README.md](../README.md) — Complete project guide.

### Excluded Patterns Summary
| Pattern | Reason |
| :--- | :--- |
| `node_modules/` | Reproducible via `npm install` |
| `.env`, `.env.*` (except `.env.example`) | Protects private database credentials and secrets |
| `*.log`, `npm-debug.log*` | Local debug logs |
| `.DS_Store`, `Thumbs.db`, `.vscode/`, `.idea/` | OS and IDE metadata |
| `Experiment-02-File-System/sandbox/` | Temporary directory created during Experiment 2 |

## Output (Verified)
```text
.gitignore:9:**/.env           .env
.gitignore:9:**/.env           Experiment-08-MongoDB-CRUD/.env
.gitignore:9:**/.env           Experiment-09-Student-REST-API/.env
.gitignore:3:**/node_modules/  Experiment-04-GraphQL/node_modules
.gitignore:3:**/node_modules/  Experiment-06-Express-HTML/node_modules
.gitignore:3:**/node_modules/  Experiment-08-MongoDB-CRUD/node_modules
.gitignore:3:**/node_modules/  Experiment-09-Student-REST-API/node_modules
.gitignore:11:!**/.env.example .env.example (NOT ignored)
```
Pre-existing change preserved untouched: `deleted: gitcommand.txt`. No commits or pushes were executed.

## Result
The repository is cleanly structured, documented, and verified ready for **manual** review, commit, and push to GitHub.

## Automated CI & Root Test Runner
- **GitHub Actions workflow:** [../.github/workflows/ci.yml](../.github/workflows/ci.yml) runs syntax/JSON checks, Experiments 1–6 across Node 20 & 22, and Experiments 8–9 against a live `mongo:8.0` service container.
- **Root commands:**
  ```bash
  npm run check       # Syntax-check all .js and .json files
  npm run test:core   # Run Experiments 1-6 (no MongoDB required)
  npm test            # Run all tested experiments (1-6, 8, 9)
  ```
- **Code quality configs:** `.editorconfig`, `.prettierrc`, `.prettierignore`, `eslint.config.js`.
- **Viva Readiness:** Import `postman-collection.json` in Exp 4, 5, and 9; inspect `openapi.yaml` in Exp 5 and 9; verify local DB connectivity with `node Experiment-07-MongoDB-Setup/verify-connection.js`.

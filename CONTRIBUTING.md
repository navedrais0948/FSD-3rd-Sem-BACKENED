# Contributing Guidelines

This repository holds 10 independently runnable B.Tech CSE Full Stack Development (MERN Stack) practical experiments.

## Guidelines
1. Keep each experiment self-contained inside its own `Experiment-XX-*` folder.
2. Keep code beginner-friendly with clear variable names and concise comments.
3. Follow the formatting defined in `.editorconfig` and `.prettierrc` (2 spaces, semicolons, double quotes, LF endings).
4. Never commit `.env` files, real passwords, API keys, or `node_modules/`.
5. Run checks and tests before committing:
   ```bash
   npm run check
   npm test
   ```
6. Use Conventional Commit messages:
   - `feat(exp-09): ...`
   - `fix(exp-06): ...`
   - `test(exp-04): ...`
   - `docs(exp-07): ...`
   - `chore: ...`
   - `ci: ...`

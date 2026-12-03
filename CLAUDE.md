@AGENTS.md

# Portfolio — working notes for Claude Code

Spec: `PORTFOLIO_SRS.md` (build phases in §12). Read it before starting a phase.

## Workflow (every phase)

1. Branch from an up-to-date `main`: `feat/phase-<n>-<topic>`.
2. Small, clear commits.
3. Before pushing: `npm run typecheck && npm run lint && npm run format:check && npm run build`.
4. Push and open a PR into `main` listing what was built, how to test it, and the current placeholder list.
5. Never merge. The owner reviews and merges.

## Content rules

- All copy lives in `src/content/site.ts`. No hardcoded copy in components.
- Links/assets not provided yet are `TODO_*` placeholders (`TODO_EMAIL`, `TODO_LINKEDIN_URL`, …). Components must
  hide or disable anything still set to a placeholder (see `available` / `activeSocials` in `src/lib/content.ts`).
- Public contact email: the site may use `dkmalhi2004@gmail.com` (`site.email`). The owner chose to publish it.

## Secrets

- Never commit tokens. `.env*` (except `.env.example`) and `.mcp.json` are gitignored.
- The GitHub MCP server reads `GITHUB_PAT` from the environment via `.mcp.json`. Never ask for the token in chat.

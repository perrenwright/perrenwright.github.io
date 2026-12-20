# PORTFOLIO_SPEC.md — Perren Wright Developer Portfolio

> Single source of truth for building, verifying, and deploying Perren Wright's interactive developer portfolio.

## 0. Hard Integrity & Privacy Guardrails (Non-Negotiable)

- **Zero Fabrication:** Use only verified contact details, metrics, dates, roles, project summaries, and stack items.
- **No Phone Number:** Never render, embed, or commit a phone number anywhere in source, metadata, JSON-LD, or README.
- **NDA-Safe Enterprise Framing:** All JPMorganChase projects carry an `NDA-Safe Case Study` badge and zero proprietary business logic, internal system IDs, internal URLs, or confidential screenshots.
- **Strict Stack Allowlist:** Include only technologies listed in the verified technical stack allowlist.

## 1. Deployment

- **GitHub Pages:** Built and deployed via `.github/workflows/deploy.yml` with `base: '/'` in `vite.config.ts`. Set repo **Settings → Pages → Source** to **GitHub Actions**.
- **Vercel:** Compatible out of the box with `npm run build` (`dist`) and `vercel.json`.

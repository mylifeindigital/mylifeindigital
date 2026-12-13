# Content has moved

Publishable Markdown no longer lives in this repository. It was migrated to
[`mylifeindigital.content`](https://github.com/mylifeindigital/mylifeindigital.content)
(CR-007 / CR-020).

This directory is intentionally a placeholder. Do not add publishable Markdown
here — the application repository no longer owns publishable content source
files.

Publishable Markdown lives in `mylifeindigital.content/content/` — `index.md`,
`pages/`, `posts/`, and `technical-sessions/`. Edit it there, in the same VS
Code window, through a workspace file in the parent directory that opens the
application and content repositories side by side (see `docs/development.md`).

## Local builds

Point content tooling at a sibling checkout of the content repository via the
repository-root `.env` (see `.env.example`):

```
CONTENT_DIR=../mylifeindigital.content/content
```

All content tooling (`build:posts`, `new-content`, `update-date`) resolves the content directory through
`scripts/content/content-dir.ts` (CR-021).

## Deployment

Production is deployed exclusively by `.github/workflows/deploy.yml`, which
checks out the content repository and assembles the combined
Worker artifact (CR-019).

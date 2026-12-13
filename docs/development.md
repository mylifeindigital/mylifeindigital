# Development

How the My Life In Digital site is built, run locally and deployed. This used
to be most of the root `README.md`; it moved here so the README can say what
the project is for (#80).

---

## Two Repositories, One Site

The published site is assembled from two repositories (`CR-007`, `CR-020`):

| Repository | Owns | Notes |
| --- | --- | --- |
| [`mylifeindigital`](https://github.com/mylifeindigital/mylifeindigital) (this one) | Application code, content pipeline, deployment, docs wiki | Public |
| [`mylifeindigital.content`](https://github.com/mylifeindigital/mylifeindigital.content) | Publishable Markdown — `index.md`, `pages/`, `notes/` | Private |

Rule of thumb: everything you can **read** on the site lives in the content
repository; everything that **turns it into a site** lives here. The
published result is [mylifeindigital.co.za](https://mylifeindigital.co.za).

The Golden Valley bedtime stories were a `stories` section here until `CR-037`.
They now live only in their own reader (repository `the-golden-valley`, formerly
`story-crafter`) at [stories.mylifeindigital.co.za](https://stories.mylifeindigital.co.za/),
and old `/stories` links redirect there.

This repository no longer holds publishable Markdown or a catalogue of it —
`content/` is a placeholder ([`content/README.md`](../content/README.md)) and the
content repository is the single source of truth for what has been written.

---

## Repository Structure

```
/src              → The site: Hono on Cloudflare Workers (routes, components, pipeline)
/public           → Static assets (styles, favicon)
/scripts          → The content build (build-posts.ts) and content-dir.ts
/content          → Placeholder only — publishable Markdown lives in mylifeindigital.content
/docs             → Git-backed LLM wiki for non-published repository knowledge
/change-requests  → Archive of the old CR-xxx requests; new work is GitHub issues
/.github          → Pull-request validation and the single production deployment workflow
/AGENTS.md        → Canonical coding-agent guide
/CHANGELOG.md     → The changelog (one, for everything)
/package.json     → The one package; every command runs from here
/wrangler.toml    → Worker configuration
```

`docs/` (including this page) and the `change-requests/` archive are working memory for building the site, not
site content. Nothing in this repository is published; publishable writing goes
to the content repository.

---

## Local Setup

### 1. Check the repositories out side by side

```text
projects/
  mylifeindigital/            ← this repository
  mylifeindigital.content/
```

The sibling layout is what the default paths assume, so keep the directory
names as-is unless you plan to set the overrides below.

### 2. Open one VS Code workspace

This repository doesn't ship a workspace file. Keep your own in the parent
directory, beside the checkouts, for example `projects/mylifeindigital.code-workspace`:

```json
{
  "folders": [
    { "path": "mylifeindigital" },
    { "path": "mylifeindigital.content" }
  ]
}
```

```bash
code mylifeindigital.code-workspace
```

The checkouts all show up in one window while staying independent Git
repositories with their own branches, history, and CI. Add any other sibling
repositories you work on to `folders`.

### 3. Install dependencies

This repository is one npm package. Install and add dependencies from the root:

```bash
npm install
npm install <package>
```

The root `package-lock.json` is the only lockfile. Until 0.17.0 (#82) the site
lived in a `web/` workspace; if your checkout still has a `web/` folder with
`node_modules`, `.env` or `.dev.vars` in it, move `.dev.vars` to the root and
delete the rest.

### 4. Point content tooling at your content checkout

```bash
cp .env.example .env
```

```text
CONTENT_DIR=../mylifeindigital.content/content
```

The repository-root `.env` is the canonical local configuration for the content
path, and `CONTENT_DIR` is **required** (`CR-021`). Every tool that reads or
writes publishable Markdown resolves it through `scripts/content/content-dir.ts`
— the `CONTENT_DIR` environment variable first, then the root `.env` — and fails
with actionable guidance when it is unset or points at a missing directory,
rather than silently building an empty site.

`CONTENT_DIR` points at the directory that *contains* the section folders
(`pages/`, `notes/`) and `index.md`. Relative values
resolve against this repository's root.

---

## Local Build And Preview

```bash
npm run build:posts   # read CONTENT_DIR, generate embedded content
npm run dev           # local Worker on http://localhost:8787
```

The Worker has no filesystem at runtime, so content is embedded at build time:
`build:posts` reads Markdown from `CONTENT_DIR` and generates
`src/utils/posts-data.ts`. Edits in the content repository are only visible
after a rebuild.

---

## Content Authoring

Notes are written in a Claude conversation: say "post this" and Claude writes
the note (front matter is only `title` and `date`) and opens a pull request on
`mylifeindigital.content`. Merging it deploys the site. Editing a file in the
content checkout by hand works too; there are no draft or date scripts any more
(removed in #82).

A post needs only a title and a date:

```markdown
---
title: "My Post Title"
date: "2026-12-13"
verdict: no            # optional: yes, no, later or done (the Ideas doc's words)
why: "One line on why" # optional: shown next to the verdict
---

Your markdown content here...
```

`author`, `tags` and a hero `image` are optional too. Notes get no generated
pictures (#90): use `image` only for a picture that already exists. It shows on
the note's own page; lists of notes show no pictures or tags. A post with a
`verdict` shows a small badge in the list and on its page; any other word is
reported by the content checks and not shown.

### Update dates

`updated` is an editorial claim, not a filesystem fact (`CR-026`). Set it when a
revision is substantive, on the file you actually changed, in the same commit as
the change it describes. The build reads the value exactly as written — nothing
derives it from git history — and an article shows an update line only when
`updated` differs from `date`. There is deliberately no way to stamp many files
at once: a bulk update asserts revisions that never happened, which is precisely
how every post came to claim it was updated on the migration date.

Publishing follows the workflow rules in `CR-008`: branch → author with
`draft: true` → validate → pull request → merge to `main` in the content
repository → the application repository's deployment workflow builds and
deploys. Content is committed and reviewed in the content repository, never here.

---

## Deployment

Production is deployed exclusively by `.github/workflows/deploy.yml` (`CR-019`),
which checks out both repositories, builds, and deploys one
combined Worker artifact — recording every resolved SHA per deployment. It runs
on application `main` merges, on dispatch from the content repository, or
manually with explicit refs for rollback. Cloudflare's native Git build is
disconnected; there is one deployment path.

Pull requests are validated by `.github/workflows/app-ci.yml` here and
`content-ci.yml` in the content repository, both without deploy credentials.

[`.github/DEPLOYMENT.md`](../.github/DEPLOYMENT.md) is the runbook: normal
deployment, manual redeployment, rollback with explicit refs, and what to do
when a deployment fails.

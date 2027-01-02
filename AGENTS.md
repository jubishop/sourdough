# Sourdough instructions

<!-- project-starter:begin -->
Project Starter manages this block; add project rules after it. Project rules
take precedence over this block and the foundation pages wherever they differ.

- Keep durable guidance and non-derivable context in [memory](memory/README.md),
  and designs, decisions, and research in [docs](docs/README.md). Before
  non-trivial work or writing memory, look up its topic with
  `bin/knowledge query "question" --no-rerank`, or an exact name with
  `bin/knowledge search "name"`, which finds only pages that hold every word.
  Then read results with `bin/knowledge get <path> -l 80`. Markdown sources are
  authoritative.
- If configured QMD fails, follow `~/AGENTS.md` for a failed knowledge search,
  repairing it as
  [search failures](docs/foundation/knowledge-search.md#search-failures)
  describes.
- Follow the [engineering policy](docs/foundation/engineering-policy.md):
  fewer dependencies, red-green tests for behavior changes, cohesive files and
  pages, checkout-isolated validation, and the latest stable toolchains.
- Run [checks](docs/foundation/engineering-policy.md#checks) by change:
  `bin/check --documents-only` for text, the relevant checks while editing
  code, and `bin/check --full` before merging or releasing production code
  unless an enforced CI gate runs it. Reuse passing results.
- Keep accepted decisions separate from proposals, and keep generated caches
  out of Git. Keep secrets out of public repositories only; a private one may
  commit them.
- Run `bin/setup` after cloning, `bin/doctor` to diagnose setup, and
  `bin/qmd-index` after uncommitted knowledge edits. Managed files listed in
  `.project-starter.json` change only through Project Starter or a recorded
  override with its reason.
<!-- project-starter:end -->

## Project

Use [GitHub Issues](https://github.com/jubishop/sourdough/issues) for shared
work and acceptance criteria. `bin/check --full` adds typechecking, lint, and
the production build; see the
[development workflow](docs/development-workflow.md).

## Baking paths and recipe versions

The site has two baking paths, Dutch oven and loaf pan. A change to a step
they share changes both. For a step with a counterpart in each, ask which path
a change targets when the instruction does not say.

Each path has two recipes: the baseline, the owner's main recipe, and the
experiment, a separate trial. While a path's two match, it has no experiment:
apply a recipe change to both, even one for the "next loaf", without asking or
mentioning the experiment, unless the owner asks for one by that name. While
they differ, ask which one a change targets when the instruction does not say.
Weekly mother-starter care belongs to no path or recipe, so it needs neither
question.
[Baking paths and recipe versions](docs/recipe-versions.md) lists which steps
the paths share and which files hold each recipe.

## Complete every change

This is a personal recipe site, and the owner wants every change live at
once (2026-10-15). This overrides the checks and pull requests that the managed
block and `~/AGENTS.md` call for: after any change, commit just that change on
`main`, leaving other work in place, and push it immediately, with no local
checks and no pull request. A push that affects the site deploys itself within
minutes, but don't wait for that: deploy it at once and confirm the live site
with `bin/publish "<wording it added>" --gone "<wording it removed>"`. The
[deployment policy](docs/site-and-hosting.md#when-deployment-is-required)
covers which changes need it and other routes. Honor an explicit instruction to
stop before any of these steps.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

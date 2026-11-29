# Working in this repository

Pyahu Toolchain is a curated mise setup for developer CLI tools: a minimal base (`mise.toml`) and optional
profiles (`mise.<profile>.toml`) stacked with `MISE_ENV`. Stable profiles use exact reviewed pins with lockfiles;
the `ai` profile is rolling, unpinned and has no lockfile. [CONTRIBUTING.md](CONTRIBUTING.md) has the full rules.

## Map

| Path | What |
| ---- | ---- |
| `mise.toml`, `mise.<profile>.toml`, `mise*.lock` | The base and the profiles, with their lockfiles |
| `catalog.toml` | Display name, purpose and rationale of every tool, by profile |
| `install.sh`, `bin/`, `tests/` | The global installer, the kubectl plugin shims and their tests |
| `docs/*.md` | The documentation, the source of the site at https://toolchain.pyahu.io |
| `website/` | Astro and Starlight site; `scripts/stage-site-docs.py` copies `docs/*.md` into the gitignored `website/src/content/docs/` |
| `scripts/` | Catalog, docs and site checks, lockfile refresh, release checks and packaging |
| `VERSION`, `CHANGELOG.md` | The release version and its notes |

## Generated files: never edit by hand

`./scripts/catalog.py` writes the marker blocks from `catalog.toml` and the pins in the mise files: the
`catalog-summary` block in `README.md`, the `catalog` block in `docs/catalog.md` and the `profile-map` block in
`docs/profiles.md`. Change `catalog.toml` or a pin, then run it. It also fails when the counts in
`docs/launch.md` or `docs/assets/hero.svg` are stale. Lockfiles come from `./scripts/update-locks.sh`.
Everything under `website/src/content/docs/` is staged on every site build. The `site/` folder is an old
MkDocs build and is gitignored.

## Commands

```sh
mise fmt --check
mise x ruff@0.14.5 -- ruff check scripts && mise x ruff@0.14.5 -- ruff format --check scripts
mise x shellcheck@0.11.0 -- shellcheck install.sh bin/* tests/*.sh scripts/*.sh
mise x actionlint@1.7.12 shellcheck@0.11.0 -- actionlint
./scripts/catalog.py --check && ./scripts/docs-check.py && python3 scripts/test-catalog.py
./scripts/release-check.sh && ./tests/install.sh && ./tests/shims.sh
cd website && npm ci && npm audit --audit-level=high && npm run check && npm run build && ../scripts/site-check.py
```

The site needs Node 24, as in `.github/workflows/docs.yml`. `ci.yml` also installs every profile on Linux and
macOS and runs a representative binary of each.

## Rules

- A new tool solves a problem the current set does not, is in the mise registry or a mise backend, and fits a
  profile. Pin it to an exact reviewed release and describe it in `catalog.toml`.
- After a pin change, run `./scripts/update-locks.sh` and `mise install --locked`. Never add `mise.ai.lock`.
- Mention changed behavior (breaking flags, renamed commands) in the change description. Notable changes go
  under `Unreleased` in `CHANGELOG.md`, which a release moves under its version.
- A new docs page goes in `docs/`, starts with one H1, and is added to the `sections` list in
  `website/astro.config.mjs` with a one-line summary: that list builds the sidebar and `llms.txt`. Every docs
  page is also served as Markdown at `<path>.md`.

## Releases

SemVer for this repository as a product (`docs/releases.md`). Update `VERSION`, move the changelog entries out
of `Unreleased`, run `./scripts/release-check.sh`, push and wait for CI on that commit, then push an annotated
`v<version>` tag and publish the GitHub release with the archive from `./scripts/package-release.sh`. Never move
or replace a published tag or asset. Cloudflare Workers Builds deploys the site (Worker `toolchain`,
`wrangler.jsonc`) on every push to `main`.

Part of [Pyahu Community](https://pyahu.io/docs).

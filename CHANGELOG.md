# Changelog

All notable changes to Pyahu Tools are documented here. The project follows [Semantic
Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- Pyahu Toolchain is now Pyahu Tools. The site moved to tools.pyahu.io. Existing mise links,
  configuration directories, release archives and commands keep their names.

### Added

- Added the Azure CLI (`az`) 2.94.0 and Microsoft's Azure `kubelogin` 0.2.22 to `cloud`, for AKS
  clusters that sign in with Microsoft Entra ID. `kubelogin` comes from `aqua:Azure/kubelogin` because
  the mise registry name `kubelogin` is an unrelated OIDC plugin.

### Changed

- The Pyahu mark and name in the site header and footer link to pyahu.io; the product's name links to
  this site's home.

## [1.1.2] - 2026-11-29

### Changed

- Moved the Pyahu CLI in `cloud` to 0.19.0, which Pyahu Initializer baseline v0.1-b10 asks for: its
  `pyahu validate` checks `pyahu.yaml` without starting anything.

### Added

- Served every documentation page as Markdown at `<page>.md` and added `llms.txt`, `llms-full.txt` and
  `llms-small.txt` for AI tools, with a `robots.txt` that welcomes search, AI tools and model training.

### Fixed

- Rendered the two buttons on the documentation home instead of their MkDocs attribute text.

## [1.1.1] - 2026-11-29

### Changed

- Moved the Pyahu CLI in `cloud` to 0.18.0, which Pyahu Initializer baseline v0.1-b9 needs to run a
  service in the local cluster: an image registry, ingress hosts that resolve inside the cluster and
  the trust store in a ConfigMap.

## [1.1.0] - 2026-11-29

### Added

- Added Google Antigravity CLI (`antigravity-cli`, binary `agy`) to the `ai` profile. It succeeds
  Gemini CLI, which no longer serves personal Google accounts.

### Changed

- Moved the documentation site to Astro and Starlight, matching the Pyahu CLI documentation stack
  while retaining the Toolchain navigation, colors, and concise landing page.
- Moved continuous deployment to Cloudflare Workers Builds and kept GitHub Actions as an independent
  content, type, build, and link validation gate.
- Bumped stable pins and refreshed lockfiles. Majors to note: Node 24 to 26 and pnpm 11 to 12 in
  `node`; Pyahu CLI 0.10.1 to 0.17.0 in `cloud`. Kotlin now installs from the compiler zip
  (`asset_pattern`), and `awscli` exposes its binaries through `symlink_bins`.
- Pinned the versions of the Pyahu Initializer baseline: Pyahu CLI 0.17.0, which its generated
  `pyahu.yaml` needs for ZITADEL projects, Grafana LGTM and `pyahu token`, and Temurin 25.0.5.1+2.
  A generated project's `mise.toml` holds only tasks and takes its tools from the `java`, `node`
  and `cloud` profiles.

## [1.0.1] - 2026-09-12

### Changed

- Reworked the README around a shorter first-use path and moved the complete catalog to its own
  generated page.
- Added practical getting-started, recipe, and FAQ guides and simplified profile, support, and
  troubleshooting documentation.
- Added a searchable documentation site with a pinned local build and GitHub Pages deployment.
- Added a lightweight visual identity and factual sharing kit for community announcements and demos.

## [1.0.0] - 2026-09-12

### Added

- First stable community release, promoted after the complete RC installation, documentation,
  security, governance, packaging, and cross-platform validation checklist passed.

## [1.0.0-rc.1] - 2026-09-12

### Added

- Nine composable profiles containing 67 curated developer tools.
- Stable lockfiles for Linux x64 and macOS arm64, with a separately documented rolling AI channel.
- Generated tool catalog and profile selection guide.
- Linux and macOS installation gates, executable smoke tests, and installer/shim test suites.
- Certification, support, troubleshooting, governance, and security policies.

### Changed

- Reduced the universal base to four cross-stack primitives and moved terminal preferences into the
  optional `workstation` profile.
- Made global installation additive, XDG-aware, idempotent, conflict-safe, and reversible.
- Pinned stable tools exactly and adopted a seven-day update quarantine.

### Security

- Pinned workflow actions to reviewed commit SHAs and enabled private vulnerability reporting.
- Added strict lock installation where backend artifact metadata supports it.

[Unreleased]: https://github.com/pyahu/toolchain/compare/v1.1.2...HEAD
[1.1.2]: https://github.com/pyahu/toolchain/compare/v1.1.1...v1.1.2
[1.1.1]: https://github.com/pyahu/toolchain/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/pyahu/toolchain/compare/v1.0.1...v1.1.0
[1.0.1]: https://github.com/pyahu/toolchain/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/pyahu/toolchain/compare/v1.0.0-rc.1...v1.0.0
[1.0.0-rc.1]: https://github.com/pyahu/toolchain/releases/tag/v1.0.0-rc.1

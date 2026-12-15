# Set up tools with mise

Pyahu Toolchain groups command-line tools into mise profiles. Every setup includes
`rg`, `fd`, `jq` and `yq`. Add profiles for the work you do.

## Start small

[Install your first profile](getting-started.md) or [compare the profiles](profiles.md#profile-map)
before installing. If you already use mise, you can keep your global configuration
and [set versions for a single project](recipes.md#base-tools-in-one-repository).

## Find what you need

| Goal | Page |
| ---- | ---- |
| Choose profiles for a project | [Common choices](profiles.md#common-choices) |
| Look up a tool or version | [Tool catalog](catalog.md) |
| Check which tools are active | [Verify your setup](recipes.md#check-what-is-active) |
| Fix an install or PATH problem | [Troubleshooting](troubleshooting.md) |
| Change releases | [Update or roll back](getting-started.md#update-or-roll-back) |
| Remove the managed links | [Uninstall](getting-started.md#uninstall) |

## What you can rely on

Stable profiles pin exact versions. The optional [AI profile](profiles.md#ai) follows recent releases.
See [platform support](support.md) for the machines tested in CI and the [update policy](updates.md)
for how versions are reviewed.

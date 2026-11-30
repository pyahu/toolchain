import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightLlmsTxt from "starlight-llms-txt";

const site = "https://toolchain.pyahu.io";

// The docs pages in menu order. The sidebar and llms.txt both come from this list, and llms.txt links each page
// to its Markdown copy (src/pages/[...slug].md.ts).
const sections = [
  {
    label: "Start here",
    items: [
      { label: "Overview", slug: "docs", about: "what the toolchain installs and what you can rely on" },
      { label: "Getting started", slug: "docs/getting-started", about: "install a stable release as a global mise setup, verify it and uninstall it" },
      { label: "Choose profiles", slug: "docs/profiles", about: "what each profile adds, its prerequisites and how to combine profiles in `MISE_ENV`" },
      { label: "Common recipes", slug: "docs/recipes", about: "ready commands for common setups, including the base tools in one repository" }
    ]
  },
  {
    label: "Help",
    items: [
      { label: "Troubleshooting", slug: "docs/troubleshooting", about: "a tool not on `PATH`, a missing profile, a conflict, the wrong version, rollback" },
      { label: "FAQ", slug: "docs/faq", about: "short answers on scope, overrides, AI tools, security and Windows" }
    ]
  },
  {
    label: "Reference",
    items: [
      { label: "Tool catalog", slug: "docs/catalog", about: "every tool by profile, with its purpose and pinned version" },
      { label: "Platform support", slug: "docs/support", about: "what CI checks, the supported platforms and what is outside the guarantee" },
      { label: "Releases and upgrades", slug: "docs/releases", about: "versioning, immutable installs, upgrade, rollback and the release process" },
      { label: "Update policy", slug: "docs/updates", about: "stable and rolling channels, routine and emergency updates" }
    ]
  },
  {
    label: "Project",
    items: [{ label: "Sharing kit", slug: "docs/launch", about: "ready copy and facts for maintainers who present the project" }]
  }
];

const pageLinks = sections.flatMap((s) => [
  `**${s.label}**`,
  "",
  ...s.items.map((i) => `- [${i.label}](${site}/${i.slug}.md): ${i.about}.`),
  ""
]);
export default defineConfig({
  site: "https://toolchain.pyahu.io",
  integrations: [
    starlight({
      title: "Pyahu Toolchain",
      description: "A curated mise setup for developer CLI tools.",
      // The site's card when a page is shared; Starlight already sets twitter:card to summary_large_image.
      head: [
        { tag: "meta", attrs: { property: "og:image", content: `${site}/og.png` } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        { tag: "meta", attrs: { property: "og:image:alt", content: "Pyahu Toolchain: your everyday CLI tools, one setup with optional profiles" } },
      ],
      logo: {
        src: "./src/assets/mark.svg",
        alt: "Pyahu Toolchain",
        replacesTitle: false
      },
      favicon: "/assets/mark.svg",
      components: { SiteTitle: "./src/components/SiteTitle.astro" },
      customCss: ["./src/styles/starlight.css"],
      lastUpdated: true,
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/pyahu/toolchain"
        }
      ],
      // Each docs page names its Markdown copy in the head.
      routeMiddleware: "./src/routeData.ts",
      sidebar: sections.map((s) => ({ label: s.label, items: s.items.map(({ label, slug }) => ({ label, slug })) })),
      plugins: [
        starlightLlmsTxt({
          description:
            "Pyahu Toolchain is a ready-to-use mise setup for developer CLI tools: a small base (`rg`, `fd`, `jq`, " +
            "`yq`) and optional profiles (workstation, java, go, python, node, cloud, ai, arch) stacked with " +
            "`MISE_ENV`. Stable profiles use exact reviewed versions with lockfiles, tested on Linux and macOS.",
          details: [
            "Read [Getting started](" + site + "/docs/getting-started.md) for a global install, or",
            "[Common recipes](" + site + "/docs/recipes.md) to pin the base tools in one repository. [Choose profiles](" + site + "/docs/profiles.md)",
            "says which profile adds which tools, and the [Tool catalog](" + site + "/docs/catalog.md) lists every tool with",
            "its version. The site is built from `main`; a release tag of https://github.com/pyahu/toolchain is what a",
            "stable install uses.",
            "",
            "Each page below links to its Markdown copy, so read only the page a task needs.",
            "",
            ...pageLinks,
            "The rest of Pyahu Community:",
            "",
            "- [Pyahu Community](https://pyahu.io/llms.txt): every project, which one fits which task and how they connect.",
            "- [Pyahu Initializer](https://initializer.pyahu.io/llms.txt): production guides for Spring Boot services and a generator for tested starter projects.",
            "- [Pyahu CLI](https://cli.pyahu.io/llms.txt): the local services a project declares in `pyahu.yaml`.",
            "- [Open Cluster Foundation](https://ocf.pyahu.io/llms.txt): the Kubernetes foundation for production."
          ].join("\n"),
          promote: ["docs", "docs/getting-started", "docs/profiles"],
          // The "Section titled" anchor next to each heading is noise in plain text.
          customSelectors: { all: [".sl-anchor-link"] }
        })
      ]
    })
  ]
});

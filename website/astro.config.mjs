import sections from "./sections.json" with { type: "json" };
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightLlmsTxt from "starlight-llms-txt";

const site = "https://tools.pyahu.io";

const pageLinks = sections.flatMap((s) => [
  `**${s.label}**`,
  "",
  ...s.items.map((i) => `- [${i.label}](${site}/${i.slug}.md): ${i.about}`),
  ""
]);
export default defineConfig({
  site: "https://tools.pyahu.io",
  integrations: [
    starlight({
      title: "Pyahu Tools",
      description: "A curated mise setup for developer CLI tools.",
      // The site's card when a page is shared; Starlight already sets twitter:card to summary_large_image.
      head: [
        { tag: "script", attrs: { src: "https://guides.pyahu.io/signals-v2.js", integrity: "sha384-sxXH1jQcrAB3YmX0tk6DkEnCeDCfbFHY3R2JVPjX7V1ix1GCSjcngoJ6cXbGR5aQ", crossorigin: "anonymous", referrerpolicy: "no-referrer", defer: true } },
        { tag: "meta", attrs: { property: "og:image", content: `${site}/og.png` } },
        { tag: "meta", attrs: { property: "og:image:width", content: "1200" } },
        { tag: "meta", attrs: { property: "og:image:height", content: "630" } },
        { tag: "meta", attrs: { property: "og:image:alt", content: "Pyahu Tools: your everyday CLI tools, one setup with optional profiles" } },
      ],
      logo: {
        src: "./src/assets/mark.svg",
        alt: "Pyahu Tools",
        replacesTitle: false
      },
      favicon: "/favicon.svg",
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
            "Pyahu Tools is a ready-to-use mise setup for developer CLI tools: a small base (`rg`, `fd`, `jq`, " +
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
            "- [Pyahu Guides](https://guides.pyahu.io/llms.txt): Spring Boot, Next.js, security and Kubernetes practices with examples from Pyahu Start.",
            "- [Pyahu CLI](https://cli.pyahu.io/llms.txt): the local services a project declares in `pyahu.yaml`.",
            "- [Pyahu K8s](https://k8s.pyahu.io/llms.txt): review shared services for an existing or new Kubernetes cluster."
          ].join("\n"),
          promote: ["docs", "docs/getting-started", "docs/profiles"],
          // The "Section titled" anchor next to each heading is noise in plain text.
          customSelectors: { all: [".sl-anchor-link"] }
        })
      ]
    })
  ]
});

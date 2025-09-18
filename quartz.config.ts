import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "benicerxd",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "en-US",
    baseUrl: "quartz.jzhao.xyz",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Petit Formal Script",//Gaegu - philospher Nd gaegu 
        body: "Patrick Hand",//barlow, josefin sans 
        code: "Kode Mono",
      },
      colors: {
        lightMode: {
          light: "#D8C99B",       // soft neutral
          lightgray: "#D8B06C",   // warm beige
          gray: "#BE776B",        // muted rose
          darkgray: "#A4243B",    // deep red
          dark: "#273E47",        // contrast dark
          secondary: "#D8973C",   // accent gold
          tertiary: "#CB7D36",    // accent orange
          highlight: "#BD632F",   // highlight burnt orange
          textHighlight: "#72513B", // earthy brown
        },

        darkMode: {
          light: "#BE776B",       // softer base in dark
          lightgray: "#D8C99B",   // warm neutral
          gray: "#72513B",        // muted brown
          darkgray: "#273E47",    // dark teal base
          dark: "#A4243B",        // bold dark red
          secondary: "#D8973C",   // accent gold
          tertiary: "#CB7D36",    // accent orange
          highlight: "#BD632F",   // burnt orange
          textHighlight: "#D8B06C", // sandy highlight
        },

      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      // Plugin.CustomOgImages(),
    ],
  },
}

export default config

import { marked, Renderer, Parser, type Tokens } from "marked";

import gettingStarted from "../../docs/getting-started.md?raw";
import configuration from "../../docs/configuration.md?raw";
import architecture from "../../docs/architecture.md?raw";
import adapters from "../../docs/adapters.md?raw";
import deployment from "../../docs/deployment.md?raw";

const REPO = "https://github.com/neoactyl/panel";

export type Doc = {
  slug: string;
  title: string;
  description: string;
  source: string;
};

export const docs: Doc[] = [
  {
    slug: "getting-started",
    title: "Getting started",
    description: "Local setup, first-run configuration, and common commands.",
    source: gettingStarted,
  },
  {
    slug: "configuration",
    title: "Configuration",
    description: "Environment variables, panel settings, and secrets.",
    source: configuration,
  },
  {
    slug: "architecture",
    title: "Architecture",
    description: "How the app is put together and how a request flows through it.",
    source: architecture,
  },
  {
    slug: "adapters",
    title: "Adapters",
    description: "The backend contract, available adapters, and how to add a new one.",
    source: adapters,
  },
  {
    slug: "deployment",
    title: "Deployment",
    description: "Docker Compose, reverse proxies, backups, and upgrades.",
    source: deployment,
  },
];

export type TocEntry = { id: string; text: string; depth: number };

export type RenderedDoc = { html: string; toc: TocEntry[] };

export function getDoc(slug: string): Doc | undefined {
  return docs.find((doc) => doc.slug === slug);
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function resolveLink(href: string): string {
  if (!href) return href;
  if (/^(?:[a-z][a-z\d+.-]*:)?\/\//i.test(href) || href.startsWith("#")) {
    return href;
  }

  const [path, hash] = href.split("#");

  if (path.endsWith(".md")) {
    const slug = path.split("/").pop()?.replace(/\.md$/, "");
    if (slug && docs.some((doc) => doc.slug === slug)) {
      return `/docs/${slug}${hash ? `#${hash}` : ""}`;
    }
  }

  const repoPath = path.replace(/^\.\//, "").replace(/^\.\.\//, "");
  return `${REPO}/blob/main/${repoPath}${hash ? `#${hash}` : ""}`;
}

export function renderDoc(doc: Doc): RenderedDoc {
  const toc: TocEntry[] = [];
  const used = new Map<string, number>();
  const renderer = new Renderer();

  const uniqueId = (text: string) => {
    const base = slugify(text) || "section";
    const count = used.get(base) ?? 0;
    used.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };

  renderer.heading = ({ tokens, depth }: Tokens.Heading) => {
    const text = Parser.parseInline(tokens);
    const plain = text.replace(/<[^>]+>/g, "");
    const id = uniqueId(plain);

    if (depth === 2 || depth === 3) {
      toc.push({ id, text: plain, depth });
    }

    return `<h${depth} id="${id}">${text}<a class="heading-anchor" href="#${id}" aria-hidden="true">#</a></h${depth}>`;
  };

  renderer.link = ({ href, title, tokens }: Tokens.Link) => {
    const resolved = resolveLink(href);
    const external = /^https?:\/\//.test(resolved);
    const titleAttr = title ? ` title="${title.replace(/"/g, "&quot;")}"` : "";
    const target = external ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${resolved}"${titleAttr}${target}>${Parser.parseInline(tokens)}</a>`;
  };

  // The page renders its own title header, so drop the document's leading h1.
  const markdown = doc.source.replace(/^#\s+.*\r?\n+/, "");
  const html = marked.parse(markdown, {
    renderer,
    gfm: true,
    async: false,
  }) as string;

  return { html, toc };
}

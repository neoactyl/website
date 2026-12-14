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

const escapeAttr = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const escapeHtmlText = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

function resolveLink(href: string): string {
  if (!href) return href;
  if (href.startsWith("#")) return href;

  const hashIndex = href.indexOf("#");
  const path = hashIndex === -1 ? href : href.slice(0, hashIndex);
  const hash = hashIndex === -1 ? "" : href.slice(hashIndex + 1);
  const withHash = (resolved: string) => (hash ? `${resolved}#${hash}` : resolved);

  if (path.startsWith("//")) {
    return withHash(`https:${path}`);
  }

  let parsed: URL | null = null;
  try {
    parsed = new URL(path);
  } catch {
    parsed = null;
  }

  if (parsed) {
    return parsed.protocol === "http:" || parsed.protocol === "https:"
      ? withHash(path)
      : "#";
  }

  let cleaned = path;
  while (cleaned.startsWith("../")) cleaned = cleaned.slice(3);
  if (cleaned.startsWith("./")) cleaned = cleaned.slice(2);

  if (cleaned.endsWith(".md")) {
    const slug = cleaned.split("/").pop()?.replace(/\.md$/, "");
    if (slug && docs.some((doc) => doc.slug === slug)) {
      return withHash(`/docs/${slug}`);
    }
  }

  return withHash(`${REPO}/blob/main/${cleaned}`);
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

  renderer.html = ({ text }: Tokens.HTML) => escapeHtmlText(text);

  renderer.image = ({ href, title, text }: Tokens.Image) => {
    const resolved = resolveLink(href);
    const titleAttr = title ? ` title="${escapeAttr(title)}"` : "";
    return `<img src="${escapeAttr(resolved)}" alt="${escapeAttr(text ?? "")}"${titleAttr}>`;
  };

  renderer.link = ({ href, title, tokens }: Tokens.Link) => {
    const resolved = resolveLink(href);
    const external = /^https?:\/\//i.test(resolved);
    const titleAttr = title ? ` title="${escapeAttr(title)}"` : "";
    const target = external ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${escapeAttr(resolved)}"${titleAttr}${target}>${Parser.parseInline(tokens)}</a>`;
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

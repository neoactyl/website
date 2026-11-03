<script lang="ts">
  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();
</script>

<svelte:head>
  <title>{data.doc.title} · Neoactyl docs</title>
  <meta name="description" content={data.doc.description} />
</svelte:head>

<article>
  <header class="border-b border-white/10 pb-8">
    <a href="/docs" class="text-sm font-medium text-indigo-300 transition hover:text-indigo-200">
      Documentation
    </a>
    <h1 class="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
      {data.doc.title}
    </h1>
    <p class="mt-3 max-w-2xl text-lg leading-relaxed text-slate-400">{data.doc.description}</p>
  </header>

  <div class="mt-10 xl:grid xl:grid-cols-[minmax(0,1fr)_12rem] xl:gap-12">
    <div class="docs-content min-w-0">
      {@html data.html}
    </div>

    {#if data.toc.length > 0}
      <aside class="order-first mb-10 xl:order-none xl:mb-0">
        <div class="border border-white/10 bg-white/[0.02] p-4 xl:sticky xl:top-24">
          <p class="text-xs font-semibold uppercase tracking-wider text-slate-500">On this page</p>
          <ul class="mt-3 space-y-2 text-sm">
            {#each data.toc as entry}
              <li class={entry.depth === 3 ? "pl-3" : ""}>
                <a href={`#${entry.id}`} class="text-slate-400 transition hover:text-white">
                  {entry.text}
                </a>
              </li>
            {/each}
          </ul>
        </div>
      </aside>
    {/if}
  </div>

  <nav
    class="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row"
    aria-label="Documentation"
  >
    {#if data.prev}
      <a href={`/docs/${data.prev.slug}`} class="group text-sm">
        <span class="block text-slate-500">Previous</span>
        <span class="mt-1 block font-medium text-slate-200 transition group-hover:text-white">
          ← {data.prev.title}
        </span>
      </a>
    {:else}
      <span></span>
    {/if}

    {#if data.next}
      <a href={`/docs/${data.next.slug}`} class="group text-sm sm:text-right">
        <span class="block text-slate-500">Next</span>
        <span class="mt-1 block font-medium text-slate-200 transition group-hover:text-white">
          {data.next.title} →
        </span>
      </a>
    {/if}
  </nav>
</article>

<style>
  .docs-content :global(h2) {
    margin-top: 2.75rem;
    margin-bottom: 0.75rem;
    scroll-margin-top: 6rem;
    font-size: 1.5rem;
    line-height: 1.3;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: white;
  }

  .docs-content :global(h3) {
    margin-top: 2rem;
    margin-bottom: 0.5rem;
    scroll-margin-top: 6rem;
    font-size: 1.125rem;
    line-height: 1.4;
    font-weight: 600;
    color: white;
  }

  .docs-content :global(h4) {
    margin-top: 1.5rem;
    margin-bottom: 0.5rem;
    scroll-margin-top: 6rem;
    font-size: 1rem;
    font-weight: 600;
    color: white;
  }

  .docs-content :global(p) {
    margin: 1rem 0;
    line-height: 1.8;
    color: #cbd5e1;
  }

  .docs-content :global(a) {
    color: #a5b4fc;
    text-decoration: underline;
    text-underline-offset: 3px;
    text-decoration-color: rgba(165, 180, 252, 0.4);
    transition: color 150ms;
  }

  .docs-content :global(a:hover) {
    color: #e0e7ff;
  }

  .docs-content :global(strong) {
    color: white;
    font-weight: 600;
  }

  .docs-content :global(ul),
  .docs-content :global(ol) {
    margin: 1rem 0;
    padding-left: 1.5rem;
  }

  .docs-content :global(ul) {
    list-style: disc;
  }

  .docs-content :global(ol) {
    list-style: decimal;
  }

  .docs-content :global(li) {
    margin: 0.4rem 0;
    line-height: 1.7;
    color: #cbd5e1;
  }

  .docs-content :global(li)::marker {
    color: #818cf8;
  }

  .docs-content :global(code) {
    border: 1px solid rgba(255, 255, 255, 0.08);
    background: rgba(255, 255, 255, 0.06);
    padding: 0.1rem 0.35rem;
    font-size: 0.875em;
    color: #e0e7ff;
  }

  .docs-content :global(pre) {
    margin: 1.5rem 0;
    overflow-x: auto;
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: #0b0b0f;
    padding: 1rem 1.25rem;
  }

  .docs-content :global(pre code) {
    border: 0;
    background: transparent;
    padding: 0;
    font-size: 0.85rem;
    line-height: 1.7;
    color: #e2e8f0;
  }

  .docs-content :global(blockquote) {
    margin: 1.5rem 0;
    border-left: 2px solid #818cf8;
    background: rgba(129, 140, 248, 0.08);
    padding: 0.75rem 1rem;
    color: #cbd5e1;
  }

  .docs-content :global(blockquote p) {
    margin: 0;
  }

  .docs-content :global(table) {
    display: block;
    width: 100%;
    margin: 1.5rem 0;
    overflow-x: auto;
    border-collapse: collapse;
    font-size: 0.9rem;
  }

  .docs-content :global(th) {
    border: 1px solid rgba(255, 255, 255, 0.1);
    background: rgba(255, 255, 255, 0.04);
    padding: 0.6rem 0.75rem;
    text-align: left;
    font-weight: 600;
    color: white;
  }

  .docs-content :global(td) {
    border: 1px solid rgba(255, 255, 255, 0.1);
    padding: 0.6rem 0.75rem;
    vertical-align: top;
    color: #cbd5e1;
  }

  .docs-content :global(hr) {
    margin: 2rem 0;
    border-color: rgba(255, 255, 255, 0.1);
  }

  .docs-content :global(.heading-anchor) {
    margin-left: 0.5rem;
    color: #818cf8;
    text-decoration: none;
    opacity: 0;
    transition: opacity 150ms;
  }

  .docs-content :global(h2:hover .heading-anchor),
  .docs-content :global(h3:hover .heading-anchor),
  .docs-content :global(h2 .heading-anchor:focus-visible),
  .docs-content :global(h3 .heading-anchor:focus-visible) {
    opacity: 1;
  }
</style>

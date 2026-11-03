<script lang="ts">
  import { page } from "$app/state";
  import SiteFooter from "#lib/components/SiteFooter.svelte";
  import SiteHeader from "#lib/components/SiteHeader.svelte";
  import { docs } from "#lib/docs";

  let { children } = $props();

  const path = $derived(page.url.pathname.replace(/\/$/, ""));
  const isIndex = $derived(path === "/docs");
</script>

<div
  class="relative z-10 min-h-screen bg-[#121212] text-slate-200 selection:bg-indigo-400/30"
>
  <SiteHeader />

  <div class="mx-auto max-w-6xl px-6 py-10 lg:py-14">
    <div
      class={isIndex
        ? ""
        : "lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14"}
    >
      {#if !isIndex}
        <aside class="mb-8 lg:mb-0">
          <div class="lg:sticky lg:top-24">
            <a
              href="/docs"
              class="text-sm font-semibold uppercase tracking-wider text-white transition hover:text-indigo-200"
            >
              Documentation
            </a>
            <p class="mt-2 text-sm text-slate-500">Neoactyl panel docs.</p>

            <nav
              class="mt-5 flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0"
              aria-label="Documentation"
            >
              {#each docs as doc}
                <a
                  href={`/docs/${doc.slug}`}
                  aria-current={path === `/docs/${doc.slug}`
                    ? "page"
                    : undefined}
                  class="whitespace-nowrap border-l-2 px-3 py-2 text-sm transition lg:whitespace-normal {path ===
                  `/docs/${doc.slug}`
                    ? 'border-indigo-400 bg-indigo-400/10 text-white'
                    : 'border-transparent text-slate-400 hover:border-white/20 hover:text-slate-200'}"
                >
                  {doc.title}
                </a>
              {/each}
            </nav>
          </div>
        </aside>
      {/if}

      <div class="min-w-0">
        {@render children()}
      </div>
    </div>
  </div>

  <SiteFooter />
</div>

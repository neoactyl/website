<script lang="ts">
  import { docs } from "#lib/docs";
</script>

<svelte:head>
  <title>Documentation · Neoactyl</title>
  <meta
    name="description"
    content="Practical documentation for running, configuring, and extending the Neoactyl game hosting panel."
  />
</svelte:head>

<header class="max-w-3xl border-b border-white/10 pb-10">
  <p class="text-sm font-medium text-indigo-300">Documentation</p>
  <h1 class="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
    Everything you need to run Neoactyl.
  </h1>
  <p class="mt-4 text-lg leading-relaxed text-slate-400">
    Setup, configuration, architecture, adapters, and deployment. These are the practical docs for
    running and extending the panel.
  </p>
  <div class="mt-6 flex flex-wrap gap-3">
    <a
      href="/docs/getting-started"
      class="inline-flex items-center justify-center bg-white px-6 py-3 font-semibold text-slate-900 transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
    >
      Start with setup
    </a>
    <a
      href="https://github.com/neoactyl"
      target="_blank"
      rel="noopener noreferrer"
      class="inline-flex items-center justify-center border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
    >
      View source
    </a>
  </div>
</header>

<div class="mt-12 grid gap-4 sm:grid-cols-2">
  {#each docs as doc, i}
    <a
      href={`/docs/${doc.slug}`}
      class="group flex flex-col border border-white/10 bg-white/[0.03] p-6 transition hover:border-indigo-300/30 hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-indigo-300"
    >
      <span class="text-xs font-medium tabular-nums text-indigo-300">
        {String(i + 1).padStart(2, "0")}
      </span>
      <span class="mt-3 text-lg font-semibold text-white">{doc.title}</span>
      <span class="mt-2 text-sm leading-relaxed text-slate-400">{doc.description}</span>
      <span class="mt-6 text-sm font-medium text-slate-300 transition group-hover:text-indigo-200">
        Read the doc <span aria-hidden="true">→</span>
      </span>
    </a>
  {/each}
</div>

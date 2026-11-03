<script lang="ts">
  import GridBackground from "#lib/components/GridBackground.svelte";
  import SiteFooter from "#lib/components/SiteFooter.svelte";
  import SiteHeader from "#lib/components/SiteHeader.svelte";
  import { docs } from "#lib/docs";

  const commands = [
    "git clone https://github.com/neoactyl/panel.git",
    "cd panel",
    "bun install",
    "cp .env.example .env",
    "bun run db:push",
    "bun run dev",
  ];

  const serverFeatures = [
    "Full server management",
    "Server renewals with credits",
    "Software selection via eggs and nests",
    "CPU, memory, and disk allocations",
  ];

  const economyFeatures = [
    "Credits system",
    "Stripe integration",
    "Storefront plans",
    "AFK rewards",
    "Discord invite rewards",
    "Join for Rewards (J4R)",
  ];

  const adapters = [
    {
      name: "Calagopus",
      body: "Connects Neoactyl to the Calagopus backend for live game server management.",
    },
    {
      name: "Mock",
      body: "A mock backend for development and testing without a live server management system.",
    },
  ];

  const adminSections = [
    "Servers",
    "Storefront",
    "Economy",
    "Users",
    "Softwares",
    "Nodes",
    "System Health",
    "Logs",
    "Settings",
  ];

  const steps = [
    {
      title: "Install",
      body: "Clone the panel, install dependencies, configure your environment, and create the database schema.",
    },
    {
      title: "Choose an adapter",
      body: "Connect Calagopus for live hosting, or start with the Mock adapter for development and testing.",
    },
    {
      title: "Manage everything",
      body: "Create the first administrator and manage servers, users, storefront, and credits from one place.",
    },
  ];
</script>

<svelte:head>
  <title>Neoactyl: open-source game server panel</title>
  <meta
    name="description"
    content="Neoactyl is an open-source game hosting panel for managing servers, users, storefronts, credits, and rewards in one place."
  />
</svelte:head>

<GridBackground />

<div class="relative z-10 min-h-screen text-slate-200 selection:bg-indigo-400/30">
  <SiteHeader />

  <main class="mx-auto max-w-6xl px-6">
    <!-- Hero -->
    <section class="pb-24 pt-14 lg:pb-28 lg:pt-20">
      <div class="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p class="mb-6 inline-flex items-center gap-2 border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-sm text-amber-200">
            <span class="size-2 bg-amber-300 motion-safe:animate-pulse"></span>
            Open source &middot; Under active development
          </p>

          <h1 class="bg-gradient-to-br from-white to-indigo-200 bg-clip-text text-5xl font-extrabold leading-[1.05] tracking-tight text-transparent sm:text-6xl lg:text-7xl">
            Game server management, reimagined.
          </h1>

          <p class="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            Neoactyl is an open-source game hosting panel for managing servers, users, storefronts, credits, and rewards in one place. Adapters keep it flexible, so you are not tied to a single backend.
          </p>

          <div class="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://neoactyl.app/"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center bg-white px-7 py-3.5 font-semibold text-slate-900 shadow-[0_10px_30px_-10px_rgba(255,255,255,0.4)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_36px_-10px_rgba(255,255,255,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
            >
              Get started
            </a>
            <a
              href="/docs"
              class="inline-flex items-center justify-center border border-white/10 bg-white/5 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
            >
              Read the docs
            </a>
          </div>
        </div>

        <!-- Quick start terminal -->
        <div class="relative">
          <div class="pointer-events-none absolute -inset-6 bg-indigo-500/10 blur-3xl" aria-hidden="true"></div>
          <div class="relative border border-white/10 bg-[#0b0b0f]/90 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
            <div class="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span class="size-2.5 rounded-full bg-white/15"></span>
              <span class="size-2.5 rounded-full bg-white/15"></span>
              <span class="size-2.5 rounded-full bg-white/15"></span>
              <span class="ml-2 text-xs text-slate-500">neoactyl &mdash; quick start</span>
            </div>

            <pre class="overflow-x-auto p-5 text-[13px] leading-[1.9] text-slate-300"><code>{#each commands as command}<span class="block"><span class="select-none text-indigo-400">$</span> {command}</span>{/each}</code></pre>

            <div class="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-3 text-xs text-slate-500">
              <span>Then open localhost:5173</span>
              <span class="hidden text-slate-400 sm:block">Bun &middot; SQLite</span>
            </div>
          </div>

          <div class="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span class="text-slate-500">Works with</span>
            <span class="border border-white/10 px-2 py-1">Calagopus</span>
            <span class="border border-white/10 px-2 py-1">Mock</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section id="features" class="scroll-mt-20 border-t border-white/10 py-24">
      <h2 class="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Servers, users, and rewards. One panel.
      </h2>

      <div class="mt-12 grid gap-4 md:grid-cols-6">
        <div class="border border-white/10 bg-white/[0.03] p-8 md:col-span-4">
          <h3 class="text-xl font-semibold text-white">Server management</h3>
          <p class="mt-3 max-w-lg leading-relaxed text-slate-400">
            Run game servers from the dashboard, renew them with credits, and choose software from available eggs and nests.
          </p>
          <ul class="mt-6 grid gap-2 text-sm text-slate-300 sm:grid-cols-2">
            {#each serverFeatures as item}
              <li class="flex items-start gap-2">
                <span class="mt-2 size-1.5 shrink-0 bg-indigo-300"></span>
                {item}
              </li>
            {/each}
          </ul>
        </div>

        <div class="border border-indigo-300/20 bg-indigo-400/10 p-8 md:col-span-2">
          <h3 class="text-xl font-semibold text-white">Economy and rewards</h3>
          <p class="mt-3 leading-relaxed text-slate-300">
            A virtual currency ties the storefront, renewals, and rewards together.
          </p>
          <ul class="mt-6 grid gap-2 text-sm text-slate-200">
            {#each economyFeatures as item}
              <li class="flex items-start gap-2">
                <span class="mt-2 size-1.5 shrink-0 bg-white/70"></span>
                {item}
              </li>
            {/each}
          </ul>
        </div>

        <div class="border border-white/10 bg-white/[0.03] p-8 md:col-span-6">
          <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div class="max-w-xl">
              <h3 class="text-xl font-semibold text-white">Adapters, not lock-in</h3>
              <p class="mt-3 leading-relaxed text-slate-400">
                Backend-specific code stays separate from the panel, so support for other server management systems can be added independently. No separate interface for every backend.
              </p>
            </div>
            <div class="flex flex-wrap gap-2 text-sm">
              <span class="border border-white/10 px-3 py-1 text-slate-300">Calagopus</span>
              <span class="border border-white/10 px-3 py-1 text-slate-300">Mock</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Adapters -->
    <section id="adapters" class="scroll-mt-20 border-t border-white/10 py-24">
      <h2 class="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Connect the backend you already run.
      </h2>
      <p class="mt-4 max-w-2xl leading-relaxed text-slate-400">
        Neoactyl talks to server management systems through adapters. These are the two available today; others need their own adapter implementations.
      </p>

      <div class="mt-12 grid gap-4 md:grid-cols-2">
        {#each adapters as adapter}
          <div class="border border-white/10 bg-white/[0.03] p-8">
            <h3 class="text-xl font-semibold text-white">{adapter.name}</h3>
            <p class="mt-3 leading-relaxed text-slate-400">{adapter.body}</p>
          </div>
        {/each}
      </div>
    </section>

    <!-- Administration -->
    <section id="admin" class="scroll-mt-20 border-t border-white/10 py-24">
      <div class="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div>
          <h2 class="max-w-xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
            An admin panel that covers the whole stack.
          </h2>
          <p class="mt-4 max-w-xl leading-relaxed text-slate-400">
            Manage servers, plans, credits, users, software, and nodes from one place, with system health and logs close at hand.
          </p>
        </div>

        <ul class="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3 lg:grid-cols-2">
          {#each adminSections as section}
            <li class="border border-white/10 bg-white/[0.03] px-4 py-3 text-slate-300">
              {section}
            </li>
          {/each}
        </ul>
      </div>
    </section>

    <!-- How it works -->
    <section id="how" class="scroll-mt-20 border-t border-white/10 py-24">
      <h2 class="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
        From clone to running panel in three steps.
      </h2>
      <ol class="mt-12 grid gap-10 md:grid-cols-3">
        {#each steps as step, i}
          <li class="relative border-l border-white/15 pl-6">
            <span class="absolute -left-[5px] top-1.5 size-2.5 bg-indigo-300"></span>
            <h3 class="text-lg font-semibold text-white">{i + 1}. {step.title}</h3>
            <p class="mt-2 leading-relaxed text-slate-400">{step.body}</p>
          </li>
        {/each}
      </ol>
    </section>

    <!-- Docs -->
    <section id="docs" class="scroll-mt-20 border-t border-white/10 py-24">
      <div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p class="text-sm font-medium text-indigo-300">Documentation</p>
          <h2 class="mt-3 max-w-md text-3xl font-bold tracking-tight text-white sm:text-4xl">
            The details, without the guesswork.
          </h2>
          <p class="mt-4 max-w-md leading-relaxed text-slate-400">
            Setup, environment variables, architecture, adapter development, and deployment. Everything you need to run Neoactyl your way.
          </p>
          <a
            href="/docs"
            class="mt-7 inline-flex items-center gap-2 border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
          >
            Browse the docs <span aria-hidden="true">→</span>
          </a>
        </div>

        <ul class="divide-y divide-white/10 border-y border-white/10">
          {#each docs as doc, i}
            <li>
              <a
                href={`/docs/${doc.slug}`}
                class="group flex items-start gap-4 py-4 focus-visible:outline-2 focus-visible:outline-indigo-300"
              >
                <span class="mt-1 text-xs font-medium tabular-nums text-indigo-300">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span class="min-w-0 flex-1">
                  <span class="block font-medium text-white transition group-hover:text-indigo-200">
                    {doc.title}
                  </span>
                  <span class="mt-1 block text-sm leading-relaxed text-slate-400">
                    {doc.description}
                  </span>
                </span>
                <span class="mt-1 text-slate-500 transition group-hover:text-white" aria-hidden="true">→</span>
              </a>
            </li>
          {/each}
        </ul>
      </div>
    </section>

    <!-- CTA -->
    <section class="mb-24 border border-white/10 bg-gradient-to-br from-indigo-500/15 to-transparent p-10 sm:p-14">
      <h2 class="max-w-xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Neoactyl is still being built. Follow along.
      </h2>
      <p class="mt-4 max-w-xl text-slate-300">
        Try it, report bugs, or contribute on GitHub. It is best suited for testing and development while the project evolves.
      </p>
      <div class="mt-8 flex flex-col gap-3 sm:flex-row">
        <a
          href="https://neoactyl.app/"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center bg-white px-7 py-3.5 font-semibold text-slate-900 transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
        >
          Get started
        </a>
        <a
          href="https://github.com/neoactyl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center border border-white/15 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-300"
        >
          Star on GitHub
        </a>
      </div>
    </section>
  </main>

  <SiteFooter />

  <footer class="border-t border-white/5 px-6 py-4 text-center text-sm text-slate-500">
    This website is just a prototype.
  </footer>
</div>

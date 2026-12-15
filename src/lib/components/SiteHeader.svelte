<script lang="ts">
  import { page } from "$app/state";

  const links = [
    { href: "/#features", label: "Features" },
    { href: "/#adapters", label: "Adapters" },
    { href: "/docs", label: "Docs" },
    { href: "https://demo.neoactyl.app", label: "Demo"}
  ];

  const isActive = (href: string) =>
    href.startsWith("/docs") && page.url.pathname.startsWith("/docs");
</script>

<header class="sticky top-0 z-30 border-b border-white/5 bg-[#121212]/80 backdrop-blur-md">
  <div class="mx-auto flex max-w-6xl items-center justify-between px-2 py-2">
    <a
      href="/"
      class="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-300"
      aria-label="Neoactyl home"
    >
      <img src="/logo.svg" alt="Neoactyl" width="112" class="block" />
    </a>

    <nav class="flex items-center gap-1 text-sm">
      {#each links as link}
        <a
          href={link.href}
          aria-current={isActive(link.href) ? "page" : undefined}
          class="hidden px-3 py-2 transition hover:text-white focus-visible:outline-2 focus-visible:outline-indigo-300 sm:block {isActive(
            link.href,
          )
            ? 'text-white'
            : 'text-slate-300'}"
        >
          {link.label}
        </a>
      {/each}
      <a
        href="https://github.com/neoactyl"
        target="_blank"
        rel="noopener noreferrer"
        class="border border-white/10 bg-white/5 px-4 py-2 font-medium text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-indigo-300"
      >
        GitHub
      </a>
    </nav>
  </div>
</header>

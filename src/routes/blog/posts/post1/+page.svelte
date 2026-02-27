<script lang="ts">
  import { base } from '$app/paths';
  import { onMount } from 'svelte';

  let scrollPercent = 0;

  onMount(() => {
    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      scrollPercent = (winScroll / height) * 100;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });
</script>

<svelte:head>
  <title>Introducing the Client-Side Markdown Link Checker | AxelBase Blog</title>
  <meta name="description" content="Learn about a fully private, browser-based Markdown link validation tool." />
</svelte:head>

<div class="progress-container">
  <div class="progress-bar" style="width: {scrollPercent}%"></div>
</div>

<div class="container py-5 post-layout">
  <nav class="breadcrumbs mb-4" aria-label="breadcrumb">
    <a href="{base}/blog" class="breadcrumb-item text-decoration-none">
      <i class="bi bi-chevron-left"></i> Back to Blog
    </a>
  </nav>

  <article class="glass-card p-4 p-md-5">
    <header class="mb-5">
      <span class="post-tag mb-2 d-inline-block">News & Updates</span>
      <h1 class="display-4 fw-bold text-gradient mb-3">Introducing the Client-Side Markdown Link Checker</h1>
      
      <div class="d-flex align-items-center gap-3 text-muted small">
        <span class="d-flex align-items-center gap-1">
          <i class="bi bi-calendar3"></i> Feb 20, 2026
        </span>
        <span class="d-flex align-items-center gap-1">
          <i class="bi bi-clock"></i> 4 min read
        </span>
        <span class="d-flex align-items-center gap-1">
          <i class="bi bi-shield-check"></i> Privacy Verified
        </span>
      </div>
    </header>

    <section class="prose">
      <p class="lead fw-medium">
        The Client-Side Markdown Link Checker is a privacy-first utility that lets you verify every link inside your documents directly in your web browser. 
      </p>

      

      <p>Unlike traditional link checkers that upload files to remote servers or require API keys, this tool performs all validation locally. Your content never leaves your device, making it ideal for sensitive documentation, internal wikis, or personal notes where data privacy is non-negotiable.</p>

      <div class="feature-callout my-5 p-4 rounded-4">
        <h4 class="fw-bold"><i class="bi bi-cpu text-accent me-2"></i> How it works</h4>
        <p class="mb-0">The tool identifies URLs (inline, reference-style, autolinks) and tests them by sending lightweight HTTP requests directly from your browser. This respects privacy by avoiding any telemetry or third-party logging.</p>
      </div>

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">Core Advantages Over Server-Based Checkers</h2>
      
      <p>Traditional checkers often require cloud uploads, exposing your content to potential interception. AxelBase eliminates that risk. Because everything happens client-side, you get instant feedback even on slow networks. It works perfectly for local Markdown files or private repositories.</p>

      <p>The checker classifies every link into clear categories:</p>
      <ul class="custom-list">
        <li><strong>Valid:</strong> Reachable and active.</li>
        <li><strong>Broken:</strong> Unreachable or 404 status.</li>
        <li><strong>Redirected:</strong> Final destination is displayed.</li>
        <li><strong>Timed Out:</strong> Due to slow server responses.</li>
      </ul>

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">Who Benefits Most?</h2>
      
      <p>Technical writers, documentation teams, and open-source contributors will find immediate value. The absence of accounts, subscriptions, or rate limits means you can run checks as often as needed without friction.</p>

      <p class="italic-note py-4 mt-5 border-top border-bottom text-center">
        "Start checking your Markdown links today with complete confidence in your data privacy."
      </p>
    </section>

    <footer class="mt-5 pt-4 d-flex justify-content-between align-items-center">
      <div class="share-links d-flex gap-2">
        <!-- svelte-ignore a11y_consider_explicit_label -->
        <!-- svelte-ignore a11y_consider_explicit_label -->
        <button class="btn btn-sm glass-card border-1 px-3"><i class="bi bi-twitter-x"></i></button>
        <!-- svelte-ignore a11y_consider_explicit_label -->
        <button class="btn btn-sm glass-card border-1 px-3"><i class="bi bi-linkedin"></i></button>
      </div>
      <a href="{base}/blog" class="btn btn-primary px-4">More Articles</a>
    </footer>
  </article>
</div>

<style>
  .post-layout {
    max-width: 900px;
  }

  /* Reading Progress */
  .progress-container {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 4px;
    background: transparent;
    z-index: 2000;
  }
  .progress-bar {
    height: 100%;
    background: var(--color-accent);
    transition: width 0.1s ease;
  }

  .breadcrumbs a {
    color: var(--color-text-muted);
    font-weight: 600;
    font-size: 0.9rem;
    transition: color 0.3s;
  }
  .breadcrumbs a:hover { color: var(--color-accent); }

  .post-tag {
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: var(--color-accent);
    background: rgba(var(--color-accent-rgb), 0.1);
    padding: 5px 12px;
    border-radius: 6px;
  }

  .prose {
    font-size: 1.15rem;
    line-height: 1.8;
    color: var(--color-text-main);
  }

  .feature-callout {
    background: var(--input-bg);
    border-left: 4px solid var(--color-accent);
  }

  .custom-list {
    padding-left: 1.2rem;
  }
  .custom-list li {
    margin-bottom: 0.5rem;
    position: relative;
    list-style: none;
  }
  .custom-list li::before {
    content: "→";
    position: absolute;
    left: -1.2rem;
    color: var(--color-accent);
  }

  .italic-note {
    font-size: 1.25rem;
    color: var(--color-text-muted);
    font-family: 'Georgia', serif;
  }

  h1, h2 {
    margin-top: 2rem;
  }
</style>
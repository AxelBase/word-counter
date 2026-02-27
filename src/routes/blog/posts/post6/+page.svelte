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
  <title>Ignoring Domains & Link Patterns | AxelBase Blog</title>
  <meta name="description" content="Configure ignore rules to skip localhost, staging sites, and private URLs in your Markdown link validation." />
</svelte:head>

<div class="progress-container">
  <div class="progress-bar" style="width: {scrollPercent}%"></div>
</div>

<div class="container py-5 post-layout">
  <nav class="breadcrumbs mb-4">
    <a href="{base}/blog" class="breadcrumb-item text-decoration-none">
      <i class="bi bi-chevron-left"></i> Back to Blog
    </a>
  </nav>

  <article class="glass-card p-4 p-md-5">
    <header class="mb-5">
      <span class="post-tag mb-2 d-inline-block">Workflow Efficiency</span>
      <h1 class="display-4 fw-bold text-gradient mb-3">Ignoring Specific Domains and Link Patterns</h1>
      
      <div class="d-flex align-items-center gap-3 text-muted small">
        <span class="d-flex align-items-center gap-1">
          <i class="bi bi-calendar3"></i> Feb 25, 2026
        </span>
        <span class="d-flex align-items-center gap-1">
          <i class="bi bi-filter"></i> Signal vs Noise
        </span>
      </div>
    </header>

    <section class="prose">
      <p class="lead fw-medium">
        The best reports are the ones that only show you what matters. Ignore rules allow you to bypass development links and private environments with surgical precision.
      </p>

      

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">Why Use Ignore Rules?</h2>
      <p>Modern documentation often contains links that are <em>technically</em> valid but practically uncheckable from a browser, such as:</p>
      
      <div class="d-flex flex-wrap gap-2 mb-4">
        <span class="badge chip">localhost:3000</span>
        <span class="badge chip">127.0.0.1</span>
        <span class="badge chip">staging.internal.net</span>
        <span class="badge chip">dev-preview.vercel.app</span>
      </div>

      <p>Without ignore rules, these would always show up as "Broken" or "Timed Out," cluttering your report and hiding actual broken production links. AxelBase applies these filters <strong>locally</strong> before any network request is even attempted.</p>

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">Excluding Staging & Private Environments</h2>
      <p>Internal company wikis or preview deployments often require VPNs or specific authentication. You can exclude these by adding specific domain patterns to your list:</p>

      <div class="feature-callout p-4 rounded-4 mb-4">
        <h6 class="fw-bold mb-3">Common Ignore Patterns:</h6>
        <ul class="list-unstyled mb-0">
          <li class="mb-2"><code>dev-</code> <span class="text-muted small">— Skips any URL containing "dev-"</span></li>
          <li class="mb-2"><code>.local</code> <span class="text-muted small">— Skips local network addresses</span></li>
          <li><code>/admin</code> <span class="text-muted small">— Skips specific path segments</span></li>
        </ul>
      </div>

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">Best Practices for Clean Reports</h2>
      <p>Start with a minimal set. Over-filtering can lead to "Silent Failures" where legitimate broken links are hidden because your rules were too broad. We recommend:</p>

      <div class="security-card p-4 rounded-4 border border-info mt-4">
        <div class="d-flex gap-3">
          <i class="bi bi-check2-square text-info fs-3"></i>
          <div>
            <h6 class="fw-bold">The Filter Strategy</h6>
            <p class="small mb-0">Run an initial check without rules. Identify which domains are causing "false positives," then add them to your session's ignore list. This keeps your signal-to-noise ratio high.</p>
          </div>
        </div>
      </div>

      <p class="italic-note py-4 mt-5 border-top border-bottom text-center">
        The final article in this series explores handling relative paths, internal references, and anchor links for complete local documentation validation.
      </p>
    </section>

    <footer class="mt-5 pt-4 d-flex justify-content-between align-items-center">
      <div class="share-links d-flex gap-2">
        <!-- svelte-ignore a11y_consider_explicit_label -->
        <button class="btn btn-sm glass-card border-1 px-3"><i class="bi bi-share"></i></button>
      </div>
      <a href="{base}/blog/posts/post7" class="btn btn-primary px-4">Next: Relative Paths & Anchors →</a>
    </footer>
  </article>
</div>

<style>
  /* Standard layouts */
  .post-layout { max-width: 900px; }
  
  .progress-container {
    position: fixed;
    top: 0; left: 0; width: 100%; height: 4px;
    background: transparent; z-index: 2000;
  }
  .progress-bar {
    height: 100%; background: var(--color-accent);
    transition: width 0.1s ease;
  }

  .chip {
    background: rgba(var(--color-accent-rgb), 0.1);
    color: var(--color-accent);
    border: 1px solid rgba(var(--color-accent-rgb), 0.2);
    font-weight: 500;
    padding: 6px 12px;
  }

  .post-tag {
    font-size: 0.75rem; font-weight: 700; text-transform: uppercase;
    letter-spacing: 1px; color: var(--color-accent);
    background: rgba(var(--color-accent-rgb), 0.1);
    padding: 5px 12px; border-radius: 6px;
  }

  .prose { font-size: 1.15rem; line-height: 1.8; color: var(--color-text-main); }

  .feature-callout {
    background: var(--input-bg);
    border-left: 4px solid var(--color-accent);
  }

  code {
    background: rgba(var(--color-accent-rgb), 0.1);
    color: var(--color-accent);
    padding: 2px 6px;
    border-radius: 4px;
  }

  .security-card { background: rgba(13, 202, 240, 0.05); }

  .italic-note { font-size: 1.25rem; color: var(--color-text-muted); font-family: 'Georgia', serif; }
</style>
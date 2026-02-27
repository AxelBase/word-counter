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
  <title>Understanding Link Status Categories | AxelBase Blog</title>
  <meta name="description" content="A guide to interpreting valid, broken, redirected, and timed-out link statuses in your Markdown reports." />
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
      <span class="post-tag mb-2 d-inline-block">Data Interpretation</span>
      <h1 class="display-4 fw-bold text-gradient mb-3">Understanding Link Status Categories and Results</h1>
      
      <div class="d-flex align-items-center gap-3 text-muted small">
        <span class="d-flex align-items-center gap-1">
          <i class="bi bi-calendar3"></i> Feb 23, 2026
        </span>
        <span class="d-flex align-items-center gap-1">
          <i class="bi bi-bar-chart-steps"></i> Results Guide
        </span>
      </div>
    </header>

    <section class="prose">
      <p class="lead fw-medium">
        AxelBase presents results in clear, actionable categories. Knowing exactly what each status means helps you focus your energy where it matters most.
      </p>

      

      <div class="row g-4 my-4">
        <div class="col-md-6">
          <div class="status-card h-100 p-4 rounded-4 border-success">
            <h5 class="fw-bold text-success"><i class="bi bi-check-circle-fill me-2"></i> Valid (2xx)</h5>
            <p class="small mb-0 text-muted">The resource exists and is fully accessible. Green lights mean you can move on with confidence.</p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="status-card h-100 p-4 rounded-4 border-danger">
            <h5 class="fw-bold text-danger"><i class="bi bi-x-circle-fill me-2"></i> Broken (4xx)</h5>
            <p class="small mb-0 text-muted">Client errors, usually 404 (Not Found). These indicate mistyped URLs or deleted content that needs immediate fixing.</p>
          </div>
        </div>
      </div>

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">Redirected and Timeout Behaviors</h2>
      <p>Not every non-green status is a failure. Understanding the nuance of 3xx and timeouts prevents unnecessary panic:</p>

      <ul class="custom-list">
        <li><strong>Redirects (3xx):</strong> We follow the chain to the final destination. A permanent <code>301</code> is usually safe, but a <code>302</code> temporary redirect might be worth a look.</li>
        <li><strong>Timeouts:</strong> This occurs when a server takes too long to respond. It's a "yellow flag"—the link might be fine, but the server is currently under heavy load or slow.</li>
      </ul>

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">Skipped and Ignored Links</h2>
      <p>To keep your reports clean, AxelBase distinguishes between what it <em>can't</em> check and what you <em>won't</em> let it check:</p>

      <div class="feature-callout p-4 rounded-4 mb-4">
        <p class="mb-2"><strong>Skipped:</strong> Links that hit your <strong>Ignore Rules</strong> (e.g., <code>localhost</code>, internal staging IPs, or specific domains you've blacklisted).</p>
        <p class="mb-0"><strong>Ignored:</strong> Non-HTTP protocols like <code>mailto:</code>, <code>tel:</code>, or <code>data:</code> URIs. These are listed for completeness but aren't pinged over the network.</p>
      </div>

      <div class="security-card p-4 rounded-4 border border-info mt-5">
        <div class="d-flex gap-3">
          <i class="bi bi-info-circle-fill text-info fs-3"></i>
          <div>
            <h6 class="fw-bold">Pro Tip: Actionable Line Numbers</h6>
            <p class="small mb-0">Every result entry includes the exact line number from your original Markdown. You can jump straight to the source in your editor to make corrections without searching.</p>
          </div>
        </div>
      </div>

      <p class="italic-note py-4 mt-5 border-top border-bottom text-center">
        With these explanations in mind, the next article covers fine-tuning performance settings for even better results on large documents.
      </p>
    </section>

    <footer class="mt-5 pt-4 d-flex justify-content-between align-items-center">
      <div class="share-links d-flex gap-2">
        <button class="btn btn-sm glass-card border-1 px-3" title="Share"><i class="bi bi-share"></i></button>
        <button class="btn btn-sm glass-card border-1 px-3" title="Copy link"><i class="bi bi-link-45deg"></i></button>
      </div>
      <a href="{base}/blog/posts/post5" class="btn btn-primary px-4">Next: Performance Tuning →</a>
    </footer>
  </article>
</div>

<style>
  /* Standard blog layouts */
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

  .post-tag {
    font-size: 0.75rem; font-weight: 700; text-transform: uppercase;
    letter-spacing: 1px; color: var(--color-accent);
    background: rgba(var(--color-accent-rgb), 0.1);
    padding: 5px 12px; border-radius: 6px;
  }

  .prose { font-size: 1.15rem; line-height: 1.8; color: var(--color-text-main); }

  /* Status Cards Styles */
  .status-card {
    background: var(--input-bg);
    border: 1px solid var(--glass-border);
    border-top-width: 4px;
    transition: var(--transition-bubbly);
  }
  .status-card:hover { transform: translateY(-5px); }
  
  .border-success { border-top-color: #198754 !important; }
  .border-danger { border-top-color: #dc3545 !important; }

  .feature-callout {
    background: var(--input-bg);
    border-left: 4px solid var(--color-accent);
  }

  .security-card { background: rgba(13, 202, 240, 0.05); }

  .custom-list { padding-left: 1.2rem; }
  .custom-list li { margin-bottom: 0.5rem; position: relative; list-style: none; }
  .custom-list li::before {
    content: "→"; position: absolute; left: -1.2rem; color: var(--color-accent);
  }

  code {
    background: rgba(var(--color-accent-rgb), 0.1);
    color: var(--color-accent);
    padding: 0.1rem 0.3rem;
    border-radius: 4px;
  }

  .italic-note { font-size: 1.25rem; color: var(--color-text-muted); font-family: 'Georgia', serif; }
</style>
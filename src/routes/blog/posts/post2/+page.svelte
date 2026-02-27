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
  <title>How Browser-Based Link Validation Works | AxelBase Blog</title>
  <meta name="description" content="Technical breakdown of client-side Markdown validation using native JavaScript APIs." />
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
      <span class="post-tag mb-2 d-inline-block">Technical Deep Dive</span>
      <h1 class="display-4 fw-bold text-gradient mb-3">How Browser-Based Link Validation Actually Works</h1>
      
      <div class="d-flex align-items-center gap-3 text-muted small">
        <span class="d-flex align-items-center gap-1">
          <i class="bi bi-calendar3"></i> Feb 21, 2026
        </span>
        <span class="d-flex align-items-center gap-1">
          <i class="bi bi-code-slash"></i> Web APIs
        </span>
      </div>
    </header>

    <section class="prose">
      <p class="lead fw-medium">
        AxelBase operates completely within your browser, leveraging native web APIs to parse content and test links without any server involvement. 
      </p>

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">1. Local Parsing & Extraction</h2>
      <p>First, the tool reads your input as plain text. It uses a lightweight parser to scan for patterns defined in the <code>CommonMark</code> specification. This includes:</p>
      
      <ul class="custom-list">
        <li>Standard <strong>inline links</strong> <code>[text](url)</code></li>
        <li><strong>Reference-style</strong> definitions <code>[id]: url</code></li>
        <li><strong>Autolinks</strong> wrapped in <code>&lt;brackets&gt;</code></li>
        <li><strong>Image sources</strong> inside <code>![]()</code> tags</li>
      </ul>

      

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">2. The Validation Engine</h2>
      <p>Once URLs are extracted, the checker sends HTTP requests directly from your browser using the native <code class="api-code">fetch()</code> API. To optimize speed and save your bandwidth, the engine follows a specific hierarchy:</p>

      <div class="feature-callout my-4 p-4 rounded-4">
        <ol class="mb-0">
          <li class="mb-2"><strong>HEAD Request:</strong> We first ask the server for <em>headers only</em>. This is ultra-fast as it doesn't download the whole page.</li>
          <li><strong>GET Fallback:</strong> If a server blocks HEAD requests, we gracefully switch to a GET request, often with a <code>Range</code> header to stop after the first few bytes.</li>
        </ol>
      </div>

      <p>During this phase, redirects are followed automatically up to a configurable limit, and <strong>timeouts</strong> are enforced to ensure one slow website doesn't hang your entire scan.</p>

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">3. Handling Edge Cases & Privacy</h2>
      <p>Relative paths and internal anchors (<code>#heading-name</code>) are handled by simulating a virtual project structure. You can define a "Base Path" so the tool knows how to resolve links like <code>./docs/setup.md</code> just like GitHub or your production site would.</p>

      <div class="security-card mt-5 p-4 rounded-4 border border-info d-flex align-items-start gap-3">
        <i class="bi bi-shield-lock-fill fs-2 text-info"></i>
        <div>
          <h5 class="fw-bold text-info">Privacy by Design</h5>
          <p class="small mb-0 text-muted">No request is ever sent to an AxelBase server. No analytics endpoints are pinged. Your documentation remains strictly between your browser and the target links you are checking.</p>
        </div>
      </div>

      <p class="italic-note py-4 mt-5 border-top border-bottom text-center">
        Next we will cover practical steps to get your first validation results quickly and accurately.
      </p>
    </section>

    <footer class="mt-5 pt-4 d-flex justify-content-between align-items-center">
      <div class="share-links d-flex gap-2">
        <button class="btn btn-sm glass-card border-1 px-3" title="Share on X"><i class="bi bi-twitter-x"></i></button>
        <button class="btn btn-sm glass-card border-1 px-3" title="Copy Link"><i class="bi bi-link-45deg"></i></button>
      </div>
      <a href="{base}/blog/posts/post3" class="btn btn-primary px-4">Next: Getting Started →</a>
    </footer>
  </article>
</div>

<style>
  /* Reuse standard post styles from post1 */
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

  code {
    background: rgba(var(--color-accent-rgb), 0.1);
    color: var(--color-accent);
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
    font-size: 0.9em;
  }

  .api-code {
    font-weight: 700;
    border: 1px solid rgba(var(--color-accent-rgb), 0.2);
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

  .security-card {
    background: rgba(13, 202, 240, 0.05);
  }

  .custom-list { padding-left: 1.2rem; }
  .custom-list li { margin-bottom: 0.5rem; position: relative; list-style: none; }
  .custom-list li::before {
    content: "→"; position: absolute; left: -1.2rem; color: var(--color-accent);
  }

  .italic-note { font-size: 1.25rem; color: var(--color-text-muted); font-family: 'Georgia', serif; }
</style>
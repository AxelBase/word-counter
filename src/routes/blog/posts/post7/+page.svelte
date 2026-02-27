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
  <title>Relative Paths & Anchors | AxelBase Blog</title>
  <meta name="description" content="How to validate internal file references and in-page anchors using a virtual project structure." />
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
      <span class="post-tag mb-2 d-inline-block">Series Finale</span>
      <h1 class="display-4 fw-bold text-gradient mb-3">Handling Relative Paths, Internal Links, and Anchors</h1>
      
      <div class="d-flex align-items-center gap-3 text-muted small">
        <span class="d-flex align-items-center gap-1">
          <i class="bi bi-calendar3"></i> Feb 26, 2026
        </span>
        <span class="d-flex align-items-center gap-1">
          <i class="bi bi-folder2-open"></i> Local Context
        </span>
      </div>
    </header>

    <section class="prose">
      <p class="lead fw-medium">
        Markdown documents rarely exist in isolation. AxelBase simulates a virtual project structure to validate internal references without requiring a live web server.
      </p>

      

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">Simulating the Virtual File Tree</h2>
      <p>Relative paths like <code>../images/logo.png</code> or <code>./setup.md</code> are resolved against a <strong>Base Directory</strong> you specify. This allows the tool to verify structural integrity as if it were running inside your terminal.</p>
      
      <div class="feature-callout p-4 rounded-4 my-4">
        <h6 class="fw-bold mb-2"><i class="bi bi-diagram-3 me-2 text-accent"></i> Logic Preview:</h6>
        <div class="small font-monospace text-muted">
          Input: [Setup Guide](./docs/setup.md)<br>
          Virtual Base: /project/root<br>
          <span class="text-accent">→ Resolved: /project/root/docs/setup.md</span>
        </div>
      </div>

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">Cross-Document and Anchor Validation</h2>
      <p>The checker doesn't just look for files; it looks <em>inside</em> them for navigation markers. In-page anchors (e.g., <code>#installation-steps</code>) are validated by scanning the document for matching Heading IDs.</p>

      <div class="security-card p-4 rounded-4 border border-info mt-4">
        <div class="d-flex gap-3">
          <i class="bi bi-hash text-info fs-3"></i>
          <div>
            <h6 class="fw-bold">Anchor Awareness</h6>
            <p class="small mb-0">Missing anchors appear as warnings with the exact line number of the linking text. This ensures your "Jump to Section" links never leave a reader stranded at the top of a page.</p>
          </div>
        </div>
      </div>

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">Simulating Deployment Environments</h2>
      <p>Working on a project for GitHub Pages or a custom domain? You can set a <strong>Virtual Base URL</strong>. This mimics how links will behave after deployment, ensuring your relative paths resolve correctly whether viewed locally or on the web.</p>

      <div class="table-responsive my-4">
        <table class="table table-dark glass-card border-0">
          <thead>
            <tr class="text-accent small text-uppercase">
              <th>Link Type</th>
              <th>Validation Method</th>
              <th>Requirement</th>
            </tr>
          </thead>
          <tbody class="text-muted small">
            <tr>
              <td>External URL</td>
              <td>Network Request (Fetch)</td>
              <td>Internet Connection</td>
            </tr>
            <tr>
              <td>Relative Path</td>
              <td>Logical Path Resolution</td>
              <td>Base Directory Set</td>
            </tr>
            <tr>
              <td>Internal Anchor</td>
              <td>DOM ID Matching</td>
              <td>Heading with ID</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="italic-note py-4 mt-5 border-top border-bottom text-center">
        Thank you for following this series—happy validating and keep your Markdown links trustworthy and private.
      </p>
    </section>

    <footer class="mt-5 pt-4 d-flex flex-column align-items-center">
      <div class="text-muted small mb-3 text-uppercase fw-bold letter-spacing-1">Share the Series</div>
      <div class="share-links d-flex gap-3 mb-4">
        <!-- svelte-ignore a11y_consider_explicit_label -->
        <button class="btn btn-outline-light rounded-circle"><i class="bi bi-twitter-x"></i></button>
        <!-- svelte-ignore a11y_consider_explicit_label -->
        <!-- svelte-ignore a11y_consider_explicit_label -->
        <button class="btn btn-outline-light rounded-circle"><i class="bi bi-linkedin"></i></button>
        <!-- svelte-ignore a11y_consider_explicit_label -->
        <button class="btn btn-outline-light rounded-circle"><i class="bi bi-envelope"></i></button>
      </div>
      <a href="{base}/" class="btn btn-primary px-5 py-2 fw-bold">Try the Tool Now</a>
    </footer>
  </article>
</div>

<style>
  /* Standard Series Layouts */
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

  .feature-callout {
    background: var(--input-bg);
    border: 1px solid var(--glass-border);
  }

  .security-card { background: rgba(13, 202, 240, 0.05); }

  .table { --bs-table-bg: transparent; }
  .text-accent { color: var(--color-accent); }
  
  code {
    background: rgba(var(--color-accent-rgb), 0.1);
    color: var(--color-accent);
    padding: 2px 6px; border-radius: 4px;
  }

  .italic-note { font-size: 1.25rem; color: var(--color-text-muted); font-family: 'Georgia', serif; }

  .letter-spacing-1 { letter-spacing: 1px; }
</style>
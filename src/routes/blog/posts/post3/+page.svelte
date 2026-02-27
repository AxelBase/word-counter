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
  <title>Getting Started: Validate Your First Markdown File | AxelBase</title>
  <meta name="description" content="A beginner's guide to browser-based Markdown link validation. Learn to paste, upload, and analyze results." />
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
      <span class="post-tag mb-2 d-inline-block">Step-by-Step Guide</span>
      <h1 class="display-4 fw-bold text-gradient mb-3">Getting Started: Validate Your First Markdown File</h1>
      
      <div class="d-flex align-items-center gap-3 text-muted small">
        <span class="d-flex align-items-center gap-1">
          <i class="bi bi-calendar3"></i> Feb 22, 2026
        </span>
        <span class="d-flex align-items-center gap-1">
          <i class="bi bi-lightning-charge"></i> Quick Start
        </span>
      </div>
    </header>

    <section class="prose">
      <p class="lead fw-medium">
        AxelBase requires no installation, no registration, and no API keys. You can begin validating links immediately after opening the page. 
      </p>

      <h2 class="h3 fw-bold mt-5 mb-4 text-primary">Two Ways to Provide Content</h2>
      
      <div class="row g-4 mb-5">
        <div class="col-md-6">
          <div class="feature-callout h-100 p-4 rounded-4">
            <h5 class="fw-bold"><i class="bi bi-clipboard-check me-2"></i> Fast Paste</h5>
            <p class="small mb-0 text-muted">Copy content from your editor and paste it directly into the textarea. Perfect for READMEs or single blog posts.</p>
          </div>
        </div>
        <div class="col-md-6">
          <div class="feature-callout h-100 p-4 rounded-4">
            <h5 class="fw-bold"><i class="bi bi-file-earmark-arrow-up me-2"></i> Local Upload</h5>
            <p class="small mb-0 text-muted">Select a <code>.md</code> file from your device. The tool reads it locally via the browser—no data is uploaded to a server.</p>
          </div>
        </div>
      </div>

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">What Happens After You Click Start?</h2>
      <p>The tool begins a two-phase process that keeps you informed in real-time:</p>

      

      <ul class="custom-list">
        <li><strong>Discovery:</strong> The engine scans for every possible link (inline, reference, and autolink).</li>
        <li><strong>Validation:</strong> Progress is shown as a percentage bar while URLs are tested in parallel.</li>
      </ul>

      <p>When complete, you'll see a <strong>Summary Dashboard</strong> at the top. This gives you a high-level view of your document's health, followed by a detailed table listing every link, its status, and the exact line number where it was found.</p>

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">Pro Tips for Your First Run</h2>
      
      <div class="security-card p-4 rounded-4 border border-info mb-4">
        <div class="d-flex gap-3">
          <i class="bi bi-lightbulb-fill text-info fs-3"></i>
          <div>
            <p class="mb-2"><strong>Check your Ignore Rules:</strong> If you see "Skipped" links, it's likely because <code>localhost</code> or internal domains are excluded by default in the settings.</p>
            <p class="mb-0"><strong>Export Early:</strong> Use the <strong>CSV</strong> or <strong>JSON</strong> buttons to save your results for team review without needing to re-run the check.</p>
          </div>
        </div>
      </div>

      <p class="italic-note py-4 mt-5 border-top border-bottom text-center">
        Continue to the next article for a deeper look at interpreting the different status categories and what they mean for your content quality.
      </p>
    </section>

    <footer class="mt-5 pt-4 d-flex justify-content-between align-items-center">
      <div class="share-links d-flex gap-2">
        <button class="btn btn-sm glass-card border-1 px-3" title="Share"><i class="bi bi-share"></i></button>
        <button class="btn btn-sm glass-card border-1 px-3" title="Bookmark"><i class="bi bi-bookmark"></i></button>
      </div>
      <a href="{base}/blog/posts/post4" class="btn btn-primary px-4">Next: Understanding Statuses →</a>
    </footer>
  </article>
</div>

<style>
  /* Standarized Blog Post Styles */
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
    transition: var(--transition-bubbly);
  }
  .feature-callout:hover {
    transform: translateY(-5px);
    border-color: var(--color-accent);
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
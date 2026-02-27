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
  <title>Performance Tuning: Timeout & Concurrency | AxelBase Blog</title>
  <meta name="description" content="Balance speed and reliability by fine-tuning parallel requests and timeout limits in your browser-based link checker." />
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
      <span class="post-tag mb-2 d-inline-block">Optimization Guide</span>
      <h1 class="display-4 fw-bold text-gradient mb-3">Optimizing Performance: Timeout and Concurrency Controls</h1>
      
      <div class="d-flex align-items-center gap-3 text-muted small">
        <span class="d-flex align-items-center gap-1">
          <i class="bi bi-calendar3"></i> Feb 24, 2026
        </span>
        <span class="d-flex align-items-center gap-1">
          <i class="bi bi-speedometer2"></i> Advanced User
        </span>
      </div>
    </header>

    <section class="prose">
      <p class="lead fw-medium">
        AxelBase handles thousands of links with ease, but the right configuration can turn a 5-minute scan into a 30-second breeze. 
      </p>

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">Understanding the Core Controls</h2>
      <p>Two key settings determine how the tool interacts with the web. Finding the right balance is key to accurate results:</p>

      <div class="table-responsive my-4">
        <table class="table table-dark glass-card border-0">
          <thead>
            <tr class="text-accent">
              <th>Setting</th>
              <th>What it does</th>
              <th>Effect of Increasing</th>
            </tr>
          </thead>
          <tbody class="text-muted small">
            <tr>
              <td class="text-white fw-bold">Timeout</td>
              <td>Wait time for server response</td>
              <td>Fewer "false" timeouts, but slower overall scan.</td>
            </tr>
            <tr>
              <td class="text-white fw-bold">Concurrency</td>
              <td>Number of parallel requests</td>
              <td>Much faster scans, but risks rate-limiting/CPU lag.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">Concurrency: The Power of Parallelism</h2>
      <p>Concurrency controls how many links are tested at the exact same time. Modern browsers support several simultaneous connections per domain. By raising this setting, you can validate massive documentation sets in a fraction of the time.</p>

      

      <div class="security-card p-4 rounded-4 border border-warning my-4">
        <div class="d-flex gap-3">
          <i class="bi bi-exclamation-triangle-fill text-warning fs-3"></i>
          <div>
            <h6 class="fw-bold">The "Sweet Spot"</h6>
            <p class="small mb-0">Extremely high concurrency (50+) can cause some servers to view your browser as a bot and block your IP. If you see a sudden spike in 429 (Too Many Requests) errors, lower your concurrency immediately.</p>
          </div>
        </div>
      </div>

      <h2 class="h3 fw-bold mt-5 mb-3 text-primary">Practical Tuning Strategies</h2>
      <p>Depending on your hardware and network, try these common configurations:</p>

      <div class="row g-4 mt-2">
        <div class="col-md-6">
          <div class="feature-callout p-4 h-100 rounded-4">
            <h6 class="fw-bold"><i class="bi bi-wifi me-2 text-accent"></i> Fast Office Fiber</h6>
            <ul class="small text-muted mb-0">
              <li><strong>Concurrency:</strong> 25-35</li>
              <li><strong>Timeout:</strong> 5,000ms</li>
              <li><em>Result:</em> Lightning speed for huge files.</li>
            </ul>
          </div>
        </div>
        <div class="col-md-6">
          <div class="feature-callout p-4 h-100 rounded-4">
            <h6 class="fw-bold"><i class="bi bi-reception-2 me-2 text-accent"></i> Public Wi-Fi / Mobile</h6>
            <ul class="small text-muted mb-0">
              <li><strong>Concurrency:</strong> 5-10</li>
              <li><strong>Timeout:</strong> 15,000ms</li>
              <li><em>Result:</em> Higher reliability on unstable links.</li>
            </ul>
          </div>
        </div>
      </div>

      <p class="italic-note py-4 mt-5 border-top border-bottom text-center">
        The following article explains how to exclude unwanted domains and patterns so checks stay focused and efficient.
      </p>
    </section>

    <footer class="mt-5 pt-4 d-flex justify-content-between align-items-center">
      <div class="share-links d-flex gap-2">
        <button class="btn btn-sm glass-card border-1 px-3" title="Share"><i class="bi bi-share"></i></button>
      </div>
      <a href="{base}/blog/posts/post6" class="btn btn-primary px-4">Next: Ignoring Domains →</a>
    </footer>
  </article>
</div>

<style>
  /* Reuse standard post layouts */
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

  .table { --bs-table-bg: transparent; }
  .text-accent { color: var(--color-accent); }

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

  .security-card { background: rgba(255, 193, 7, 0.05); }

  .italic-note { font-size: 1.25rem; color: var(--color-text-muted); font-family: 'Georgia', serif; }
</style>
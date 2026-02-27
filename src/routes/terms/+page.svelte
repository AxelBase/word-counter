<!-- src/routes/terms/+page.svelte -->
<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | Client-Side Markdown Link Checker</title>
  <meta name="description" content="Terms of use for the fully client-side Markdown Link Checker — no accounts, no data collection, simple rules for fair and lawful usage." />
  <meta name="robots" content="index, follow" />
  <meta property="og:title" content="Terms and Conditions | Client-Side Markdown Link Checker" />
  <meta property="og:description" content="Terms of use for the fully client-side Markdown Link Checker — no accounts, no data collection, simple rules for fair and lawful usage." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container py-5 fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms and Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>

    <p class="post-meta">Effective Date: February 27, 2026</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using the <strong>Client-Side Markdown Link Checker</strong> (the “Tool”), you agree to be bound by these Terms and Conditions (“Terms”). If you do not agree, you must not use the Tool. These Terms form a legally binding agreement between you and AxelBase (“we,” “us,” or “our”).</p>

    <h2>2. Description of the Service</h2>
    <p>The Tool is a <strong>free, client-side web utility</strong> that allows you to parse Markdown text, extract and validate hyperlinks, and view results entirely within your web browser. No account, login, or personal information is required. All processing occurs locally — we do not host, store, or transmit your content.</p>

    <h2>3. Permitted Use</h2>
    <p>You may use the Tool for:</p>
    <ul>
      <li>Personal, educational, or non-commercial purposes</li>
      <li>Validating links in your own Markdown documents, README files, documentation, or notes</li>
      <li>Testing public URLs that you have the right to access</li>
    </ul>

    <h2>4. Prohibited Use</h2>
    <p>You agree <strong>not</strong> to:</p>
    <ul>
      <li>Use the Tool to perform denial-of-service attacks, stress-test servers, or send excessive requests to any host</li>
      <li>Attempt to reverse-engineer, decompile, or extract source logic beyond what is visible in browser developer tools</li>
      <li>Use automated scripts or bots to interact with the Tool in a way that simulates human usage beyond normal operation</li>
      <li>Use the Tool to validate links you do not have permission to access or that violate third-party terms of service</li>
      <li>Remove or obscure any copyright, trademark, or attribution notices (if present)</li>
    </ul>

    <h2>5. No Warranty – As-Is Basis</h2>
    <p>The Tool is provided <strong>“as is”</strong> and <strong>“as available”</strong> without any warranties of any kind, express or implied, including but not limited to accuracy, reliability, fitness for a particular purpose, or non-infringement. We do not guarantee that all links will be correctly classified, that timeouts will never occur, or that the Tool will function without interruption.</p>

    <h2>6. Limitation of Liability</h2>
    <p>To the maximum extent permitted by law, AxelBase shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of (or inability to use) the Tool, even if advised of the possibility of such damages. Our total liability shall not exceed <strong>zero dollars ($0.00)</strong>, as no fees are charged for use.</p>

    <h2>7. Intellectual Property</h2>
    <p>The Tool’s interface, design, and any original text are owned by AxelBase. You may not copy, reproduce, or distribute the Tool for commercial purposes without written permission. Open-source components retain their respective licenses.</p>

    <h2>8. Changes to the Terms</h2>
    <p>We may update these Terms at any time. The revised version will be posted on this page with a new effective date. Your continued use after changes constitutes acceptance of the updated Terms.</p>

    <h2>9. Governing Law</h2>
    <p>These Terms are governed by the laws of the jurisdiction where AxelBase is established, without regard to conflict-of-law principles.</p>

    <h2>10. Contact</h2>
    <p>For questions about these Terms, please reach out via the channels listed on our main site.</p>

    <p class="italic-note">Thank you for using a privacy-respecting tool. We aim to keep these rules <strong>clear, fair, and minimal</strong> — just enough to protect everyone involved.</p>
  </article>
</div>

<style>
  /* Identical style as Privacy page */
  .post-layout {
    max-width: 800px;
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
    color: var(--text-secondary);
  }
  .breadcrumbs a {
    color: var(--accent-secondary);
  }
  .breadcrumbs a:hover {
    text-decoration: underline;
  }
  .breadcrumbs p {
    margin: 0;
  }

  .prose {
    line-height: 1.8;
  }

  .prose .post-meta {
    color: var(--text-secondary);
    font-size: 0.9rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 1rem;
  }

  .prose h1, .prose h2 {
    color: var(--accent-secondary);
  }

  .prose h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }

  .prose h2 {
    margin-top: 2.5rem;
    border-bottom: 1px solid var(--secondary-bg);
    padding-bottom: 0.5rem;
  }

  .prose p {
    color: var(--text-primary);
  }

  .prose ul {
    list-style-type: '→ ';
    padding-left: 1.5rem;
    color: var(--text-primary);
  }
  .prose ul li::marker {
    color: var(--accent-primary);
  }
  .prose ul li {
    padding-left: 0.5rem;
    margin-bottom: 0.5rem;
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--text-secondary);
    text-align: center;
    margin-top: 3rem;
  }
</style>
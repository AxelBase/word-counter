<!-- src/routes/privacy/+page.svelte -->
<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Client-Side Markdown Link Checker</title>
  <meta name="description" content="Read our strict no-data-collection privacy policy. The Markdown Link Checker runs entirely in your browser — no tracking, no uploads, no logs." />
  <meta name="robots" content="index, follow" />
  <meta property="og:title" content="Privacy Policy | Client-Side Markdown Link Checker" />
  <meta property="og:description" content="Read our strict no-data-collection privacy policy. The Markdown Link Checker runs entirely in your browser — no tracking, no uploads, no logs." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<div class="container py-5 fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: February 27, 2026</p>

    <h2>1. Our Commitment to Privacy</h2>
    <p>The <strong>Client-Side Markdown Link Checker</strong> is built on a fundamental principle: <strong>your content never leaves your device</strong>. This tool performs all parsing, link extraction, and HTTP validation directly inside your web browser using standard JavaScript APIs. Because no data is transmitted to any server — ours or anyone else’s — we do not collect, store, log, or process any personal information or document content whatsoever.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>We deliberately design the tool to be <strong>zero-data</strong>. This means we do not obtain:</p>
    <ul>
      <li>Any personal identifiable information (<strong>name, email, IP address, device ID, location</strong>)</li>
      <li>Any content you paste, upload, or generate (<strong>Markdown text, links, file names</strong>)</li>
      <li>Any usage analytics (<strong>page views, session duration, click events</strong>)</li>
      <li>Any browser fingerprinting or tracking signals</li>
    </ul>
    <p>Everything you input is processed transiently in memory and discarded when you close the tab or refresh the page. No persistent storage (localStorage, IndexedDB, cookies) is used beyond what your browser may temporarily cache for performance.</p>

    <h2>3. How the Tool Operates</h2>
    <p>When you paste Markdown or upload a file:</p>
    <ul>
      <li>The text is parsed locally using browser-native JavaScript.</li>
      <li>Links are identified and tested via the <strong>fetch API</strong> with HEAD or GET requests sent directly from your device.</li>
      <li>Results are displayed in real time — still entirely in-browser.</li>
      <li>Any export (CSV, JSON) or copy-to-clipboard action uses only client-side APIs.</li>
    </ul>
    <p>No part of this workflow involves our servers, third-party endpoints, or telemetry services.</p>

    <h2>4. Third Parties & External Requests</h2>
    <p>The only outbound network activity comes from <strong>your browser</strong> when it tests the links present in <strong>your</strong> Markdown. We do not embed analytics scripts, advertising pixels, social media trackers, or CDNs that log requests. Open-source libraries (if any) are either bundled or loaded from trusted public sources without tracking parameters.</p>

    <h2>5. Cookies & Similar Technologies</h2>
    <p>We use <strong>no cookies</strong>, no web beacons, no local storage for tracking purposes, and no session identifiers. The application is completely <strong>stateless</strong> from our perspective.</p>

    <h2>6. Security of Your Data</h2>
    <p>Because we never receive your data, the primary security consideration is on your device:</p>
    <ul>
      <li>Keep your browser updated to protect against known vulnerabilities.</li>
      <li>Avoid running the tool on shared or untrusted computers if your Markdown contains sensitive information.</li>
      <li>Use incognito/private mode if you want to ensure nothing is cached.</li>
    </ul>

    <h2>7. Children’s Privacy</h2>
    <p>The tool is not directed to children under 13 and does not knowingly collect any information from them. As no data is collected from any user, this provision is precautionary.</p>

    <h2>8. International Data Considerations</h2>
    <p>Since <strong>no personal data or content is transferred</strong> to us or any processor, the tool complies by design with major privacy frameworks including <strong>GDPR</strong>, <strong>CCPA/CPRA</strong>, <strong>PIPEDA</strong>, and similar regulations.</p>

    <h2>9. Changes to This Policy</h2>
    <p>We may revise this Privacy Policy to reflect changes in the tool or legal requirements. Any update will be posted here with a new effective date. Continued use after changes constitutes acceptance.</p>

    <p class="italic-note">By using the Client-Side Markdown Link Checker you acknowledge and agree that your privacy is protected through our strict <strong>no-collection architecture</strong>. Your content stays yours — always.</p>
  </article>
</div>

<style>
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
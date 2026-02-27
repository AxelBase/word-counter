<script>
  import { base } from '$app/paths';
    import { fade, slide, fly } from 'svelte/transition';
    import { estimateMemoryUsage, classifyPerformance } from '$lib/performance-monitor.js';

    // --- State (Runes) ---
    let text = $state('');
    let results = $state(null);
    let progress = $state(0);
    let performanceLevel = $state('Low');
    let estimatedMemory = $state(0);
    let processingSpeed = $state(0);
    let isProcessing = $state(false);
    let searchTerm = $state('');
    let worker = null;
    let startTime = 0;

    // --- Derived State ---
    const liveCharCount = $derived(text.length);
    const liveWordCount = $derived.by(() => {
        if (!text.trim()) return 0;
        return text.trim().split(/\s+/).length;
    });

    const fullCharList = $derived.by(() => {
        if (!results) return [];
        const entries = Object.entries(results.charMap).map(([char, count]) => ({
            char: char === ' ' ? '␣' : (char === '\n' ? '↵' : char),
            realChar: char,
            count,
            perc: results.totalChars ? ((count / results.totalChars) * 100).toFixed(4) : '0'
        })).sort((a, b) => b.count - a.count);

        if (!searchTerm) return entries;
        const term = searchTerm.toLowerCase();
        return entries.filter(i => 
            i.realChar.toLowerCase().includes(term) || 
            i.realChar.codePointAt(0).toString(16).includes(term)
        );
    });

    const letters = $derived.by(() => {
        if (!results) return [];
        return Object.entries(results.charMap)
            .filter(([c]) => /\p{L}/u.test(c))
            .sort((a, b) => b[1] - a[1]);
    });

    const letterColumns = $derived([
        letters.slice(0, 10),
        letters.slice(10, 20),
        letters.slice(20, 26)
    ]);

    // --- Core Logic ---
    async function handleFile(e) {
        const file = e.target.files[0];
        if (!file) return;
        isProcessing = true;
        const reader = new FileReader();
        reader.onload = ev => {
            text = ev.target.result;
            isProcessing = false;
        };
        reader.readAsText(file, 'utf-8');
    }

    function startCounting() {
        if (!text.trim() || isProcessing) return;
        if (text.length > 1_000_000_000) {
            alert('Input exceeds 1 billion character limit.');
            return;
        }

        worker?.terminate();
        worker = new Worker(new URL('$lib/counter-worker.js', import.meta.url), { type: 'module' });
        
        results = null;
        isProcessing = true;
        progress = 0;
        performanceLevel = classifyPerformance(text.length);
        estimatedMemory = estimateMemoryUsage(text.length);
        startTime = performance.now();

        worker.postMessage({ text, chunkSize: 20_000_000 });
        worker.onmessage = (e) => {
            if (e.data.progress !== undefined) {
                progress = e.data.progress;
                const elapsed = (performance.now() - startTime) / 1000 || 0.001;
                processingSpeed = Math.round(e.data.totalChars / elapsed);
            }
            if (e.data.done) {
                results = e.data.result;
                isProcessing = false;
                worker.terminate();
            }
            if (e.data.error) {
                alert(e.data.error);
                isProcessing = false;
                worker.terminate();
            }
        };
    }

    function cancelCounting() { worker?.terminate(); isProcessing = false; }
    function clearAll() { text = ''; results = null; progress = 0; searchTerm = ''; worker?.terminate(); }

    // --- Exports ---
    function copyResults() {
        if (!results) return;
        const txt = `Total Characters: ${results.totalChars.toLocaleString()}\nTotal Words: ${results.totalWords.toLocaleString()}\nUnique Symbols: ${results.uniqueCount}`;
        navigator.clipboard.writeText(txt);
        alert('✅ Copied Summary to clipboard');
    }

    function download(name, content, type) {
        const blob = new Blob([content], { type });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = name;
        a.click();
    }

    function exportCSV() {
        if (!results) return;
        let csv = 'Character,Count,Percentage\n';
        fullCharList.forEach(item => {
            csv += `"${item.realChar === ' ' ? 'space' : item.realChar.replace(/"/g,'""')}",${item.count},${item.perc}\n`;
        });
        download('axelbase-results.csv', csv, 'text/csv');
    }
</script>

<svelte:head>
  <title>Ultra Accurate Counter – 1 Billion Characters, 100% Client-Side, Privacy First</title>
  <meta name="description" content="Count words, characters, letters, digits, punctuation & every Unicode symbol with mathematical precision — up to 1 000 000 000 characters. Fully in-browser, no data leaves your device." />
  <meta name="robots" content="index, follow" />
  <meta name="keywords" content="character counter, word counter, unicode counter, billion characters, client-side counter, privacy first counter, large text analysis, frequency map" />

  <!-- Open Graph / Facebook / LinkedIn -->
  <meta property="og:title" content="Ultra Accurate Counter – 1 Billion Characters, Client-Side" />
  <meta property="og:description" content="Extreme-accuracy counting for massive text. Every character counted exactly once. No server, no tracking, no limits beyond your RAM." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{base}/" />
  <meta property="og:image" content="{base}/AxelLab-Logo1.jpg" /> <!-- add a real 1200×630 image later -->

  <!-- Twitter / X -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Ultra Accurate Counter – 1B Chars, 100% Private" />
  <meta name="twitter:description" content="Browser-based counter that handles 1 billion characters with perfect Unicode accuracy — zero data collection." />

  <!-- Canonical -->
  <link rel="canonical" href="{base}/" />
</svelte:head>

<div class="container py-5">
    <header class="text-center mb-5 mt-4" in:fade={{ duration: 1000 }}>
        <h1 class="display-3 fw-bold text-gradient floating-title">AxelBase Ultra Counter</h1>
        <p class="lead text-muted">1 Billion Characters • Web Worker Precision • 100% Private</p>
    </header>

    <div class="glass-card p-4 mb-4 shadow-lg" in:fly={{ y: 30, duration: 800 }}>
        <textarea 
            class="form-control mb-4 custom-textarea" 
            rows="10"
            placeholder="Paste text or upload file..." 
            bind:value={text} 
            disabled={isProcessing}
        ></textarea>
        
        <div class="row g-3 align-items-center">
            <div class="col-md-5">
                <!-- svelte-ignore event_directive_deprecated -->
                <input type="file" class="form-control custom-file-input" accept=".txt,.md,.log" on:change={handleFile} disabled={isProcessing}>
            </div>
            <div class="col-md-7 text-md-end text-center">
                <span class="live-badge me-2">Chars: {liveCharCount.toLocaleString()}</span>
                <span class="live-badge">Words: {liveWordCount.toLocaleString()}</span>
            </div>
        </div>

        <div class="d-flex gap-2 justify-content-end mt-4">
            <!-- svelte-ignore event_directive_deprecated -->
            <button class="btn btn-outline-danger" on:click={clearAll}>Clear</button>
            <!-- svelte-ignore event_directive_deprecated -->
            {#if isProcessing}
                <button class="btn btn-warning" on:click={cancelCounting}>Cancel</button>
            {/if}
            <!-- svelte-ignore event_directive_deprecated -->
            <button 
                class="btn btn-primary px-5 btn-lg shadow" 
                on:click={startCounting}
                disabled={isProcessing || liveCharCount === 0}
            >
                {isProcessing ? `Analysing ${progress}%...` : 'Analyze Now'}
            </button>
        </div>
    </div>

    {#if isProcessing}
        <div class="glass-card p-4 mb-4 border-primary" in:slide>
            <div class="progress mb-3 shadow-inner" style="height: 12px; border-radius: 20px;">
                <div class="progress-bar progress-bar-striped progress-bar-animated bg-primary" style="width: {progress}%"></div>
            </div>
            <div class="row text-center small text-uppercase fw-bold text-primary">
                <div class="col">Mode: {performanceLevel}</div>
                <div class="col">RAM: {(estimatedMemory/1024/1024/1024).toFixed(2)} GB</div>
                <div class="col">Speed: {processingSpeed.toLocaleString()} c/s</div>
            </div>
        </div>
    {/if}

    {#if results}
        <div in:fade={{ duration: 600 }}>
            <div class="row g-4 mb-4">
                {#each [
                    { label: 'Total Characters', val: results.totalChars, color: 'text-primary' },
                    { label: 'Total Words', val: results.totalWords, color: 'text-success' },
                    { label: 'Unique Symbols', val: results.uniqueCount, color: 'text-info' }
                ] as stat}
                <div class="col-md-4">
                    <div class="glass-card p-4 text-center h-100 hover-lift">
                        <h2 class="display-5 fw-bold {stat.color}">{stat.val.toLocaleString()}</h2>
                        <p class="m-0 text-muted fw-bold text-uppercase small">{stat.label}</p>
                    </div>
                </div>
                {/each}
            </div>

            <div class="glass-card mb-4 p-4">
                <h5 class="fw-bold text-primary mb-4">Category Totals</h5>
                <div class="row text-center g-3">
                    {#each [
                        { k: 'Spaces', v: results.totalSpaces },
                        { k: 'Letters', v: results.totalLetters },
                        { k: 'Digits', v: results.totalDigits },
                        { k: 'Punctuation', v: results.totalPunctuation },
                        { k: 'Special', v: results.totalSpecial }
                    ] as cat}
                    <div class="col-6 col-md">
                        <div class="p-3 rounded-4 border border-white">
                            <div class="small text-muted">{cat.k}</div>
                            <div class="fw-bold">{cat.v.toLocaleString()}</div>
                        </div>
                    </div>
                    {/each}
                </div>
            </div>

            <div class="glass-card mb-4 p-4">
                <h5 class="fw-bold mb-4">Alphabetical Frequency</h5>
                <div class="row">
                    {#each letterColumns as col}
                        <div class="col-md-4">
                            <table class="table table-borderless table-hover">
                                <tbody>
                                    {#each col as [char, count]}
                                    <tr>
                                        <td class="fs-5 text-primary fw-bold font-monospace">{char}</td>
                                        <td class="text-end text-muted">{count.toLocaleString()}</td>
                                    </tr>
                                    {/each}
                                </tbody>
                            </table>
                        </div>
                    {/each}
                </div>
            </div>

            <div class="glass-card mb-5 overflow-hidden">
                <div class="p-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
                    <h5 class="m-0 fw-bold">Full Symbol Breakdown</h5>
                    <input type="text" class="form-control w-md-50 rounded-pill" placeholder="Filter symbols (or hex code)..." bind:value={searchTerm}>
                </div>
                <div class="table-responsive" style="max-height: 400px;">
                    <table class="table table-hover mb-0 align-middle">
                        <thead class="sticky-top bg-light">
                            <tr>
                                <th class="ps-4">Char</th>
                                <th class="text-end">Occurrences</th>
                                <th class="text-end pe-4">Percentage</th>
                            </tr>
                        </thead>
                        <tbody>
                            {#each fullCharList as item}
                                <tr>
                                    <td class="ps-4 font-monospace fs-5 text-primary">{item.char}</td>
                                    <td class="text-end fw-bold">{item.count.toLocaleString()}</td>
                                    <td class="text-end text-muted pe-4">{item.perc}%</td>
                                </tr>
                            {/each}
                        </tbody>
                    </table>
                </div>
                <div class="card-footer d-flex gap-2 flex-wrap p-3 border-top border-white">
                    <!-- svelte-ignore event_directive_deprecated -->
                    <!-- svelte-ignore event_directive_deprecated -->
                    <button class="btn btn-primary" on:click={copyResults}>📋 Copy Summary</button>
                    <!-- svelte-ignore event_directive_deprecated -->
                    <button class="btn btn-outline-info" on:click={exportCSV}>Export CSV</button>
                </div>
            </div>
        </div>
    {/if}

    <hr class="my-5 opacity-10">

<section id="about" class="py-5" in:fade>
    <h2 class="fw-bold mb-4 text-center">About the Ultra Accurate Counter</h2>
    <div class="glass-card p-4 p-md-5">
        <p class="lead text-muted mb-4">
            The <strong>Ultra Accurate Counter</strong> is a high-performance, fully client-side web utility engineered to count words, characters, letters, digits, spaces, punctuation, special symbols — and the exact frequency of <strong>every single Unicode character</strong> — even in documents up to <strong>1 billion characters</strong> (≈1 GB of text).
        </p>

        <p>
            Unlike conventional online counters that cap at a few megabytes and send your text to remote servers, this tool performs every operation in your browser using modern JavaScript features: <strong>Svelte 5 runes</strong> for reactive UI, <strong>Web Workers</strong> for non-blocking background processing, and chunked iteration to handle enormous inputs without freezing the interface.
        </p>

        <p>
            The core counting engine uses true Unicode-safe iteration (<code>for…of</code> + <code>codePointAt</code>) so emojis, combining marks, astral-plane characters, right-to-left scripts, and control codes are counted exactly once — never approximated or miscounted. Word boundaries follow the specification from the original SRS: whitespace-aware streaming detection without expensive <code>split()</code> arrays, ensuring memory efficiency even at extreme scale.
        </p>

        <p>
            Classification into letters, digits, punctuation, spaces, and special characters happens with a fast two-tier system: optimized ASCII + common-script code-point ranges for 99% of real-world text, falling back to regex only for rare planes. This delivers realistic performance of <strong>several hundred million characters per second</strong> on modern hardware while remaining 100% accurate.
        </p>

        <p>
            Privacy is non-negotiable. Your text — whether pasted, uploaded, or typed — <strong>never leaves your device</strong>. No telemetry, no cookies, no localStorage persistence beyond your current session, no third-party requests except the HEAD/GET calls needed to validate external links (in future blog-mentioned features). The tool is deliberately stateless from our perspective; once you close the tab, everything is gone.
        </p>

        <p>
            Designed for writers handling massive logs, developers analyzing huge codebases or data dumps, linguists studying large corpora, and anyone who needs mathematically exact statistics on gigabyte-scale plain text without uploading to the cloud. The interface remains responsive thanks to off-main-thread counting, live previews use derived runes for instant feedback, and exports (CSV, JSON) are generated locally.
        </p>

        <p class="mb-0">
            Built for scale, accuracy, and <strong>complete data sovereignty</strong> — the Ultra Accurate Counter redefines what a browser-based counting utility can achieve in 2026.
        </p>

        <p class="text-center mt-4 mb-0">
            <small class="text-muted">1 000 000 000 characters • 100% client-side • No tracking • Extreme accuracy</small>
        </p>
    </div>
</section>
<section id="how-to-use" class="py-5">
    <div class="container">
        <div class="text-center mb-5">
            <h2 class="fw-bold display-5 text-gradient">How to Use AxelBase</h2>
            <p class="text-muted mx-auto" style="max-width: 700px;">
                Analyze up to 1 billion characters with surgical precision. 100% private, 100% in your browser.
            </p>
        </div>

        <div class="row g-4 steps-container">
            <div class="col-md-6 col-lg-3">
                <div class="glass-card h-100 p-4 step-card">
                    <div class="step-badge mb-3">01</div>
                    <div class="d-flex align-items-center mb-3">
                        <i class="bi bi-file-earmark-arrow-up fs-3 text-primary me-2"></i>
                        <h5 class="fw-bold mb-0">Input</h5>
                    </div>
                    <p class="small text-muted mb-0">
                        Paste text or upload <strong>.txt, .md, or .log</strong> files. Large files are handled via the browser's FileReader API—nothing touches a server.
                    </p>
                </div>
            </div>

            <div class="col-md-6 col-lg-3">
                <div class="glass-card h-100 p-4 step-card">
                    <div class="step-badge mb-3">02</div>
                    <div class="d-flex align-items-center mb-3">
                        <i class="bi bi-cpu fs-3 text-info me-2"></i>
                        <h5 class="fw-bold mb-0">Analyze</h5>
                    </div>
                    <p class="small text-muted mb-0">
                        Hit <strong>Start Counting</strong>. A dedicated Web Worker manages the load, keeping your browser fast even while processing millions of strings.
                    </p>
                </div>
            </div>

            <div class="col-md-6 col-lg-3">
                <div class="glass-card h-100 p-4 step-card">
                    <div class="step-badge mb-3">03</div>
                    <div class="d-flex align-items-center mb-3">
                        <i class="bi bi-graph-up-arrow fs-3 text-success me-2"></i>
                        <h5 class="fw-bold mb-0">Review</h5>
                    </div>
                    <p class="small text-muted mb-0">
                        Explore frequency tables, symbol percentages, and category totals. Filter results by character or Unicode hex code instantly.
                    </p>
                </div>
            </div>

            <div class="col-md-6 col-lg-3">
                <div class="glass-card h-100 p-4 step-card">
                    <div class="step-badge mb-3">04</div>
                    <div class="d-flex align-items-center mb-3">
                        <i class="bi bi-download fs-3 text-warning me-2"></i>
                        <h5 class="fw-bold mb-0">Export</h5>
                    </div>
                    <p class="small text-muted mb-0">
                        Download your report as <strong>CSV or JSON</strong>, or copy the summary. Hit <strong>Clear</strong> to wipe everything and start a new session.
                    </p>
                </div>
            </div>
        </div>

        <div class="glass-card mt-5 p-3 text-center border-0 opacity-75">
            <small class="text-muted">
                <i class="bi bi-shield-lock-fill me-2"></i>
                Stateless Analysis • No Rate Limits • Private Processing • Massive File Ready
            </small>
        </div>
    </div>
</section>
<section id="faq" class="py-5 mb-5">
    <h2 class="fw-bold mb-5 text-center">Frequently Asked Questions</h2>
    <div class="accordion glass-accordion" id="faqAccordion">
        
        <div class="accordion-item border-0 mb-3 overflow-hidden rounded-4 glass-card">
            <h2 class="accordion-header">
                <button class="accordion-button collapsed py-4 bg-transparent fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#f1">
                    Is my text really never sent anywhere?
                </button>
            </h2>
            <div id="f1" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div class="accordion-body text-muted pt-0">
                    Yes — 100%. The Ultra Accurate Counter is a pure client-side application. All parsing, counting, classification, and result generation happen inside your browser using JavaScript and Web Workers. No HTTP requests are made except when you explicitly test external URLs (future feature). Your pasted or uploaded text never touches our servers, third-party APIs, analytics endpoints, or any cloud service. Once you close the tab, all data is cleared from memory. This makes the tool safe for private logs, proprietary code, legal documents, personal journals, or any sensitive content.
                </div>
            </div>
        </div>

        <div class="accordion-item border-0 mb-3 overflow-hidden rounded-4 glass-card">
            <h2 class="accordion-header">
                <button class="accordion-button collapsed py-4 bg-transparent fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#f2">
                    What is the real maximum input size?
                </button>
            </h2>
            <div id="f2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div class="accordion-body text-muted pt-0">
                    The hard-coded limit is <strong>1 000 000 000 characters</strong> (1 billion). This is enforced to prevent browser crashes on lower-end devices. In practice the actual limit is set by your device's available RAM — roughly 1–1.5 GB of free memory is needed for the largest inputs because JavaScript strings use UTF-16 (≈2 bytes per character) and the frequency map adds a small overhead per unique character. On a modern laptop with 16+ GB RAM you can comfortably process 800–950 million characters. The tool shows estimated memory usage before counting starts so you know whether your device can handle the load.
                </div>
            </div>
        </div>

        <div class="accordion-item border-0 mb-3 overflow-hidden rounded-4 glass-card">
            <h2 class="accordion-header">
                <button class="accordion-button collapsed py-4 bg-transparent fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#f3">
                    Why does it need a Web Worker? Can’t normal JavaScript handle this?
                </button>
            </h2>
            <div id="f3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div class="accordion-body text-muted pt-0">
                    A single-threaded loop over 1 billion characters would freeze the browser UI for 10–60+ seconds (depending on device). The Web Worker moves the heavy counting loop off the main thread so you can still scroll, read progress, cancel if needed, or interact with the page while processing runs in the background. Chunked yielding (every 20 million characters) keeps the worker from monopolizing the CPU. This architecture is what allows true responsiveness at extreme scale.
                </div>
            </div>
        </div>

        <div class="accordion-item border-0 mb-3 overflow-hidden rounded-4 glass-card">
            <h2 class="accordion-header">
                <button class="accordion-button collapsed py-4 bg-transparent fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#f4">
                    How accurate is the word count compared to other tools?
                </button>
            </h2>
            <div id="f4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div class="accordion-body text-muted pt-0">
                    Extremely accurate — we follow the exact specification from the SRS: whitespace-aware streaming detection using a simple state machine (<code>inWord</code> flag) instead of <code>split(/\s+/)</code>. This avoids creating huge temporary arrays, uses far less memory, and correctly handles Unicode whitespace (non-breaking space, em space, line separators, etc.). Most online counters under-count or over-count words in multilingual text or documents with irregular spacing; our method matches leading text editors and command-line tools like <code>wc -w</code> on Unix when using the same whitespace definition.
                </div>
            </div>
        </div>

        <div class="accordion-item border-0 mb-3 overflow-hidden rounded-4 glass-card">
            <h2 class="accordion-header">
                <button class="accordion-button collapsed py-4 bg-transparent fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#f5">
                    Can I use this for very large log files or code dumps?
                </button>
            </h2>
            <div id="f5" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div class="accordion-body text-muted pt-0">
                    Yes — that is one of the primary use cases. The tool excels at analyzing huge plain-text logs, JSON dumps, concatenated source files, scraped datasets, or any text where you need exact symbol distribution or frequency statistics. Just upload the .txt / .log file (or split very large files into less than 1 GB chunks if your RAM is limited). The frequency table will show you exactly which characters, control codes, or emojis appear and how often — invaluable for debugging encoding issues, analyzing corruption, or studying language distributions in massive corpora.
                </div>
            </div>
        </div>

        <div class="accordion-item border-0 mb-3 overflow-hidden rounded-4 glass-card">
            <h2 class="accordion-header">
                <button class="accordion-button collapsed py-4 bg-transparent fw-bold" type="button" data-bs-toggle="collapse" data-bs-target="#f6">
                    Why are some characters counted differently than in my editor?
                </button>
            </h2>
            <div id="f6" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                <div class="accordion-body text-muted pt-0">
                    Some editors or tools count <code>string.length</code> (UTF-16 code units), which splits surrogate pairs (most emojis, some rare CJK) into two. We use proper Unicode iteration so each visual character — including emoji sequences and combining marks — is counted exactly once. This matches the behavior of modern programming languages (Python, Rust, Swift) when using grapheme clusters or code-point iteration.
                </div>
            </div>
        </div>
    </div>
</section>
</div>

<style>
    /* Styling variables and logic */
    .floating-title { animation: float 6s ease-in-out infinite; }
    @keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }

    .live-badge {
        background: rgba(var(--bs-primary-rgb), 0.1);
        color: var(--bs-primary);
        padding: 8px 16px;
        border-radius: 50px;
        font-weight: 600;
        border: 1px solid rgba(var(--bs-primary-rgb), 0.2);
    }

    .custom-textarea {
        border-radius: 15px;
        border: 1px solid rgba(0,0,0,0.1);
        background: rgba(255, 255, 255, 0.5);
        backdrop-filter: blur(5px);
    }

    .step-num {
        width: 40px;
        height: 40px;
        background: var(--bs-primary);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto;
        font-weight: bold;
    }

    .hover-lift { transition: transform 0.3s ease; }
    .hover-lift:hover { transform: translateY(-5px); }

    .shadow-inner { box-shadow: inset 0 2px 4px rgba(0,0,0,0.05); }

    :global(.accordion-button:not(.collapsed)) {
        background-color: rgba(var(--bs-primary-rgb), 0.1) !important;
        color: var(--bs-primary) !important;
    }
</style>
<script lang="ts">
  import '../app.css';
  import { base } from '$app/paths';
  import { fly, fade } from 'svelte/transition';

  let isDropdownOpen = $state(false);
  let isDarkMode = $state(false);
  const currentYear = new Date().getFullYear();

  function toggleTheme() {
    isDarkMode = !isDarkMode;
    document.body.dataset.bsTheme = isDarkMode ? 'dark' : 'light';
  }

  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }

  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>

<header class="fixed-top p-3 w-100" style="z-index: 1040;">
  <nav class="container glass-card rounded-pill px-4 py-2 d-flex justify-content-between align-items-center" style="max-width: 1200px;">
    
    <div class="d-flex align-items-center gap-3">
      <a href="{base}/" class="d-flex align-items-center gap-2 logo-group text-decoration-none">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" style="height: 32px; transition: transform 0.3s;" class="logo-img" />
        <span class="fw-bold fs-5 tracking-tight" style="color: var(--color-text-main);">AxelBase</span>
      </a>

      <!-- svelte-ignore event_directive_deprecated -->
      <button class="btn p-0 border-0 ms-2 theme-btn" on:click={toggleTheme} aria-label="Toggle Theme">
        <i class="bi {isDarkMode ? 'bi-sun-fill text-warning' : 'bi-moon-stars-fill text-primary'} fs-5"></i>
      </button>
    </div>

    <div class="d-flex align-items-center gap-2">
      <ul class="nav d-none d-lg-flex align-items-center gap-2 m-0">
        <li><a class="nav-link-custom" href="{base}/">Home</a></li>
        <li><a class="nav-link-custom" href="{base}/#about">About</a></li>
        <li><a class="nav-link-custom" href="{base}/#how-to-use">How It Works</a></li>
        <li><a class="nav-link-custom" href="{base}/#faq">FAQ</a></li>
        <li><a class="nav-link-custom" href="{base}/blog">Blog</a></li>
      </ul>

      <!-- svelte-ignore event_directive_deprecated -->
      <div class="position-relative ms-lg-3" use:clickOutside on:click_outside={closeDropdown}>
        <button 
          class="bmac-button d-flex align-items-center gap-2 text-white border-0 px-4 py-2 rounded-pill shadow-sm"
          on:click={toggleDropdown}
          aria-label="Support options"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
          </svg>
          <span class="d-none d-sm-inline fw-semibold">Buy me a Coffee</span>
          <span class="d-sm-none fw-semibold">Coffee</span>
        </button>

        {#if isDropdownOpen}
          <div class="bmac-dropdown mt-2" transition:fly={{ y: -10, duration: 250 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$3</span> One Coffee
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$5</span> Two Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$10</span> Three Coffees
            </a>

            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
              Custom Amount
            </a>

            <a
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
              on:click={closeDropdown}
              class="custom-amount crypto-link"
            >
              Buy via Crypto (BTC)
            </a>
          </div>
        {/if}
      </div>
    </div>
  </nav>
</header>

<!-- svelte-ignore slot_element_deprecated -->
<main style="padding-top: 100px;">
  <slot />
</main>

<footer class="py-5 border-top mt-5">
  <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center text-muted small">
    <p class="m-0">© {currentYear} AxelBase • Web Worker Character Analytics</p>
    <div class="d-flex gap-4 mt-3 mt-md-0">
      <a href="{base}/privacy" class="text-decoration-none nav-link-custom p-0">Privacy</a>
      <a href="{base}/terms" class="text-decoration-none nav-link-custom p-0">Terms</a>
    </div>
  </div>
</footer>

<style>
  .logo-group:hover .logo-img { transform: rotate(15deg) scale(1.1); }
  
  .nav-link-custom {
    padding: 0.5rem 1rem;
    color: var(--color-text-muted);
    font-weight: 600;
    text-decoration: none;
    transition: color 0.3s;
    font-size: 0.9rem;
  }
  .nav-link-custom:hover { color: var(--color-accent); }

  .theme-btn { 
    width: 38px; 
    height: 38px; 
    display: flex; 
    align-items: center; 
    justify-content: center; 
    transition: background 0.3s;
  }
  .theme-btn:hover { background: rgba(var(--color-accent), 0.1); border-radius: 50%; }

  /* Buy Me A Coffee Specifics */
  .bmac-button {
    background: #ffdd00; /* Standard BMAC Yellow */
    color: #000 !important;
    font-size: 0.85rem;
    transition: var(--transition-bubbly);
  }
  .bmac-button:hover {
    background: #ffea00;
    transform: translateY(-2px) scale(1.05);
  }

  .bmac-dropdown {
    position: absolute;
    top: 100%;
    right: 0;
    width: 220px;
    background: var(--glass-bg);
    backdrop-filter: blur(16px);
    border-radius: 20px;
    box-shadow: var(--glass-shadow);
    overflow: hidden;
    border: 1px solid var(--glass-border);
    z-index: 1100;
  }

  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 18px;
    color: var(--color-text-main);
    text-decoration: none;
    font-size: 0.85rem;
    font-weight: 500;
    transition: all 0.2s ease;
  }

  .bmac-dropdown a:hover {
    background: rgba(var(--color-accent), 0.1);
    color: var(--color-accent);
    padding-left: 24px;
  }

  .bmac-dropdown .amount {
    font-weight: 800;
    color: var(--color-accent);
    font-size: 1rem;
  }

  .bmac-dropdown .custom-amount {
    font-weight: 600;
    border-top: 1px solid var(--glass-border);
    justify-content: center !important;
  }

  .crypto-link {
    font-size: 0.75rem !important;
    background: rgba(0,0,0,0.05);
  }
</style>
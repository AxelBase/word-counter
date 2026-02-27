<script lang="ts">
    import { base } from '$app/paths';
    import { fly } from 'svelte/transition';

    const posts = [
        {
            href: '/blog/posts/post1',
            tag: 'News',
            title: 'Introducing the Client-Side Markdown Link Checker',
            description: 'Discover a fully private, browser-based tool that validates links in Markdown files without ever sending your content to any server.'
        },
        {
            href: '/blog/posts/post2',
            tag: 'Technical',
            title: 'How Browser-Based Link Validation Actually Works',
            description: 'Learn the technical flow: how the tool parses Markdown locally, extracts URLs, and performs requests directly from your browser.'
        },
        {
            href: '/blog/posts/post3',
            tag: 'Guide',
            title: 'Getting Started: Validate Your First Markdown File',
            description: 'A simple walkthrough — paste Markdown content or upload a file and instantly see results including line numbers for broken links.'
        },
        {
            href: '/blog/posts/post4',
            tag: 'Reference',
            title: 'Understanding Link Status Categories and Results',
            description: 'Breakdown of what Valid, Broken, Redirected, Timeout, and Ignored mean — including how resolved URLs are shown.'
        },
        {
            href: '/blog/posts/post5',
            tag: 'Optimization',
            title: 'Performance: Timeout and Concurrency Controls',
            description: 'Adjust request timeouts and the number of parallel checks to balance speed and reliability for large documentation sets.'
        },
        {
            href: '/blog/posts/post6',
            tag: 'Config',
            title: 'Ignoring Specific Domains and Link Patterns',
            description: 'Best practices for excluding localhost, internal staging URLs, or private networks so the checker focuses on public links.'
        },
        {
            href: '/blog/posts/post7',
            tag: 'Deep Dive',
            title: 'Handling Relative Paths and Internal Anchors',
            description: 'How the tool simulates a virtual project structure to accurately validate relative file links and intra-document anchors.'
        }
    ];
</script>

<svelte:head>
    <title>Blog | AxelBase Link Checker</title>
</svelte:head>

<div class="container py-5">
    <header class="text-center mb-5 pb-4">
        <h1 class="display-4 fw-bold text-gradient mb-3">
            Insights & Guides
        </h1>
        <p class="lead text-muted mx-auto" style="max-width: 700px;">
            Deep dives into privacy-first Markdown validation. All tools and insights are 100% client-side.
            <br />
            <a href="https://github.com/axelbase/markdown-link-checker" target="_blank" class="github-link">
                <i class="bi bi-github"></i> View on GitHub
            </a>
        </p>
    </header>

    <div class="posts-grid">
        {#each posts as post, i}
            <div in:fly={{ y: 20, delay: i * 100, duration: 800 }}>
                <a href="{base}{post.href}" class="glass-card post-card text-decoration-none h-100 d-flex flex-column p-4">
                    <div class="d-flex justify-content-between align-items-start mb-3">
                        <span class="post-tag">{post.tag}</span>
                        <i class="bi bi-arrow-up-right text-muted icon-arrow"></i>
                    </div>
                    
                    <h2 class="h5 fw-bold mb-3 post-title">{post.title}</h2>
                    <p class="small text-muted flex-grow-1">{post.description}</p>
                    
                    <div class="pt-3 mt-3 border-top border-light opacity-50 d-flex align-items-center">
                        <span class="read-more-text">Read Article</span>
                    </div>
                </a>
            </div>
        {/each}
    </div>
</div>

<style>
    .posts-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        gap: 2rem;
    }

    .post-card {
        border: 1px solid var(--glass-border);
        transition: var(--transition-bubbly);
    }

    .post-card:hover {
        transform: translateY(-10px) scale(1.02);
        background: var(--input-bg);
    }

    .post-card:hover .post-title {
        color: var(--color-accent);
    }

    .post-card:hover .icon-arrow {
        color: var(--color-accent) !important;
        transform: translate(3px, -3px);
    }

    .post-title {
        color: var(--color-text-main);
        transition: color 0.3s ease;
        line-height: 1.4;
    }

    .post-tag {
        font-size: 0.7rem;
        text-transform: uppercase;
        letter-spacing: 1px;
        font-weight: 700;
        color: var(--color-accent);
        background: rgba(var(--color-accent-rgb, 3, 169, 244), 0.1);
        padding: 4px 10px;
        border-radius: 6px;
    }

    .read-more-text {
        font-size: 0.85rem;
        font-weight: 600;
        color: var(--color-text-main);
    }

    .github-link {
        color: var(--color-accent);
        text-decoration: none;
        font-weight: 600;
        font-size: 0.9rem;
        border-bottom: 2px solid transparent;
        transition: all 0.3s ease;
    }

    .github-link:hover {
        border-bottom-color: var(--color-accent);
        opacity: 0.8;
    }

    .icon-arrow {
        transition: all 0.3s ease;
    }
</style>
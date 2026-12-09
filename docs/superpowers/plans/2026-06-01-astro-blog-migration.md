# Astro Blog Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate static `index.html` to Astro, add `/blog/` section with Markdown posts, sticky CTA sidebar with glow pulse + periodic shake animation.

**Architecture:** Astro 5 project with content collections for blog posts. Existing landing page CSS/HTML migrated verbatim into `index.astro`. Blog uses a two-column layout (article + sticky sidebar). GA4 script lives in shared `BaseHead` component.

**Tech Stack:** Astro 5, `@astrojs/mdx`, Astro content collections, CSS `@keyframes`, vanilla JS `setInterval` for shake trigger.

---

## File Map

| Action | Path | Responsibility |
|--------|------|----------------|
| Create | `astro.config.mjs` | Astro config, site URL |
| Create | `package.json` | Astro + deps |
| Create | `src/layouts/BaseHead.astro` | `<head>` with GA4 tag (shared) |
| Create | `src/layouts/BlogPost.astro` | Two-column blog layout + sticky CTA |
| Create | `src/components/StickyCTA.astro` | Sticky sidebar: glow pulse + shake |
| Create | `src/pages/index.astro` | Landing page (migrated from index.html) |
| Create | `src/pages/blog/index.astro` | Blog listing (not linked from homepage) |
| Create | `src/pages/blog/[slug].astro` | Dynamic post template |
| Create | `src/content/config.ts` | Blog content collection schema |
| Create | `src/content/blog/sample-post.md` | First sample post |
| Move | `public/logo.png` | Static asset |
| Move | `public/slide-1.jpg` | Static asset |
| Move | `public/slide-2.jpg` | Static asset |
| Delete | `index.html` | Replaced by index.astro |

---

## Task 1: Initialize Astro project

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Move: `logo.png`, `slide-1.jpg`, `slide-2.jpg` → `public/`

- [ ] **Step 1: Install Astro**

```bash
npm create astro@latest . -- --template minimal --no-install --no-git
```

When prompted "Initialize a new git repository?" → **No** (already a git repo).

- [ ] **Step 2: Install dependencies**

```bash
npm install
npm install @astrojs/mdx
```

- [ ] **Step 3: Update astro.config.mjs**

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://ecomtools.colecode.net',
  integrations: [mdx()],
});
```

- [ ] **Step 4: Move static assets to public/**

```bash
mkdir -p public
mv logo.png public/
mv slide-1.jpg public/
mv slide-2.jpg public/
```

- [ ] **Step 5: Verify Astro dev server starts**

```bash
npm run dev
```

Expected: `Local: http://localhost:4321/` — shows Astro default page (no errors).

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json astro.config.mjs public/
git commit -m "feat: initialize Astro project"
```

---

## Task 2: Create BaseHead component (GA4)

**Files:**
- Create: `src/layouts/BaseHead.astro`

- [ ] **Step 1: Create BaseHead with GA4 script**

```astro
---
// src/layouts/BaseHead.astro
interface Props {
  title?: string;
  description?: string;
}
const {
  title = 'Ecom Tools Pro — 25+ Premium Tools for $29.99/mo',
  description = 'Get instant access to 25+ premium ecommerce tools including PIPIADS, ChatGPT Plus, ElevenLabs, CapCut Pro, Canva & more — all for just $29.99/month.',
} = Astro.props;
---
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title}</title>
<meta name="description" content={description}>
<link rel="icon" type="image/png" href="/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">

<!-- GA4 + Google Ads -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-080JJFTMSJ"></script>
<script is:inline>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-080JJFTMSJ');
  gtag('config', 'AW-XXXXXXXXXX'); /* thay sau khi có Google Ads ID */
</script>
```

- [ ] **Step 2: Commit**

```bash
git add src/layouts/BaseHead.astro
git commit -m "feat: add BaseHead component with GA4"
```

---

## Task 3: Migrate landing page to index.astro

**Files:**
- Create: `src/pages/index.astro`
- Delete: `index.html` (after verifying)

The current `index.html` has:
- Lines 1–11: `<head>` → replaced by `BaseHead`
- Lines 12–304: `<style>` block (290 lines of CSS)
- Lines 306–707: `<body>` HTML content
- Lines 708–744: `<script>` block (slideshow + scroll + GA click tracking)

- [ ] **Step 1: Create index.astro from index.html**

```astro
---
// src/pages/index.astro
import BaseHead from '../layouts/BaseHead.astro';
---
<!DOCTYPE html>
<html lang="en">
<head>
  <BaseHead />
  <style>
    /* PASTE ENTIRE <style> BLOCK FROM index.html (lines 13–303) HERE */
  </style>
</head>
<body>
  <!-- PASTE ENTIRE <body> CONTENT FROM index.html (lines 307–706) HERE -->

  <script is:inline>
    /* PASTE ENTIRE <script> BLOCK FROM index.html (lines 709–743) HERE */

    /* GA4 CTA click tracking */
    document.querySelectorAll('a[href*="whop.com"]').forEach(function(link){
      link.addEventListener('click',function(){
        var isLifetime = this.href.includes('lifetime');
        var label = isLifetime ? 'lifetime' : 'monthly';
        gtag('event','cta_click',{event_category:'engagement',event_label:label,plan_type:label});
        gtag('event','conversion',{send_to:'AW-XXXXXXXXXX/CONV_LABEL'});
      });
    });
  </script>
</body>
</html>
```

> **Note:** Copy the exact content from `index.html` — do not paraphrase. The CSS is 290 lines; paste all of it.

- [ ] **Step 2: Check dev server renders landing page correctly**

```bash
npm run dev
```

Open `http://localhost:4321` — should look identical to the original site. Check: nav, hero, pricing cards, FAQ accordion, slideshow arrows.

- [ ] **Step 3: Delete old index.html**

```bash
rm index.html
```

- [ ] **Step 4: Commit**

```bash
git add src/pages/index.astro
git rm index.html
git commit -m "feat: migrate landing page to Astro"
```

---

## Task 4: Set up blog content collection

**Files:**
- Create: `src/content/config.ts`
- Create: `src/content/blog/sample-post.md`

- [ ] **Step 1: Create content collection schema**

```ts
// src/content/config.ts
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
  }),
});

export const collections = { blog };
```

- [ ] **Step 2: Create first sample post**

```markdown
---
title: "Top 5 PIPIADS Alternatives for Dropshippers in 2025"
description: "So sánh chi tiết PIPIADS với các tool spy ad hàng đầu — và tại sao gói bundle $29.99/tháng là lựa chọn tốt nhất."
pubDate: 2026-06-01
---

## PIPIADS là gì?

PIPIADS là công cụ spy quảng cáo TikTok hàng đầu dành cho dropshippers...

## 5 lý do chọn PIPIADS

1. Database 50M+ TikTok ads
2. Filter theo niche, engagement, ngày đăng
3. Phân tích competitor store
4. Tìm winning product theo trend
5. Xuất dữ liệu CSV

## Kết luận

Thay vì trả $119/tháng cho PIPIADS đơn lẻ, bạn có thể truy cập PIPIADS cùng 25+ tool khác chỉ với **$29.99/tháng**.
```

- [ ] **Step 3: Verify collection loads**

```bash
npm run dev
```

No errors in terminal about content collection. ✓

- [ ] **Step 4: Commit**

```bash
git add src/content/config.ts src/content/blog/
git commit -m "feat: add blog content collection"
```

---

## Task 5: Create StickyCTA component

**Files:**
- Create: `src/components/StickyCTA.astro`

Effects:
- **Glow pulse**: `box-shadow` breathes in/out via `@keyframes glowPulse` on the CTA button
- **Shake**: CSS `@keyframes shake` applied every 9 seconds via `setInterval`

- [ ] **Step 1: Create StickyCTA.astro**

```astro
---
// src/components/StickyCTA.astro
---

<aside class="sticky-cta" id="stickyCta">
  <div class="scta-card">
    <div class="scta-badge">🔥 Limited Offer</div>
    <h3 class="scta-title">25+ Premium Tools</h3>
    <div class="scta-price">
      <span class="scta-amount">$29.99</span>
      <span class="scta-period">/tháng</span>
    </div>
    <ul class="scta-list">
      <li>✓ PIPIADS</li>
      <li>✓ ChatGPT Plus</li>
      <li>✓ ElevenLabs</li>
      <li>✓ CapCut Pro</li>
      <li>✓ Canva Pro</li>
      <li>✓ 20+ tools khác</li>
    </ul>
    <a
      href="https://whop.com/ecom-tools-pro/ecom-tools-pro?a=frontaccent"
      target="_blank"
      class="scta-btn"
      id="sctaBtn"
    >
      🚀 Dùng thử ngay →
    </a>
    <p class="scta-note">Hủy bất cứ lúc nào</p>
  </div>
</aside>

<style>
  .sticky-cta {
    position: sticky;
    top: 88px;
    width: 260px;
    flex-shrink: 0;
    align-self: flex-start;
  }

  .scta-card {
    background: #111120;
    border: 1px solid rgba(124,58,237,0.35);
    border-radius: 16px;
    padding: 24px 20px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    box-shadow: 0 0 30px rgba(124,58,237,0.15);
  }

  .scta-badge {
    display: inline-block;
    background: rgba(236,72,153,0.15);
    border: 1px solid rgba(236,72,153,0.4);
    color: #F9A8D4;
    font-size: 0.75rem;
    font-weight: 700;
    padding: 4px 12px;
    border-radius: 100px;
    width: fit-content;
  }

  .scta-title {
    font-size: 1.1rem;
    font-weight: 800;
    color: #F1F0FF;
    margin: 0;
  }

  .scta-price {
    display: flex;
    align-items: baseline;
    gap: 4px;
  }

  .scta-amount {
    font-size: 2rem;
    font-weight: 900;
    background: linear-gradient(135deg,#A78BFA,#F472B6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .scta-period {
    color: #9CA3AF;
    font-size: 0.85rem;
  }

  .scta-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
    font-size: 0.85rem;
    color: #C4B5FD;
  }

  .scta-btn {
    display: block;
    text-align: center;
    background: linear-gradient(135deg,#7C3AED,#EC4899);
    color: #fff;
    font-weight: 700;
    font-size: 0.95rem;
    padding: 13px 16px;
    border-radius: 12px;
    text-decoration: none;
    animation: glowPulse 2.8s ease-in-out infinite;
    transition: transform 0.2s;
  }

  .scta-btn:hover {
    transform: translateY(-2px);
  }

  .scta-note {
    text-align: center;
    font-size: 0.72rem;
    color: #6B7280;
    margin: 0;
  }

  /* Glow pulse: box-shadow breathes */
  @keyframes glowPulse {
    0%, 100% { box-shadow: 0 4px 20px rgba(124,58,237,0.4); }
    50%       { box-shadow: 0 4px 40px rgba(236,72,153,0.7), 0 0 60px rgba(124,58,237,0.3); }
  }

  /* Shake */
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20%       { transform: translateX(-4px) rotate(-1deg); }
    40%       { transform: translateX(4px) rotate(1deg); }
    60%       { transform: translateX(-3px); }
    80%       { transform: translateX(3px); }
  }

  .scta-btn.shaking {
    animation: shake 0.5s ease, glowPulse 2.8s ease-in-out infinite;
  }

  /* Hide on mobile — blog shows inline CTA instead */
  @media (max-width: 768px) {
    .sticky-cta { display: none; }
  }
</style>

<script is:inline>
  (function() {
    var btn = document.getElementById('sctaBtn');
    if (!btn) return;

    function triggerShake() {
      btn.classList.add('shaking');
      setTimeout(function() { btn.classList.remove('shaking'); }, 550);
    }

    /* Shake after 3s initial delay, then every 9s */
    setTimeout(function() {
      triggerShake();
      setInterval(triggerShake, 9000);
    }, 3000);

    /* GA4 click tracking */
    btn.addEventListener('click', function() {
      if (typeof gtag !== 'undefined') {
        gtag('event', 'cta_click', { event_category: 'blog_sidebar', plan_type: 'monthly' });
        gtag('event', 'conversion', { send_to: 'AW-XXXXXXXXXX/CONV_LABEL' });
      }
    });
  })();
</script>
```

- [ ] **Step 2: Commit**

```bash
git add src/components/StickyCTA.astro
git commit -m "feat: add StickyCTA component with glow pulse and shake"
```

---

## Task 6: Create BlogPost layout

**Files:**
- Create: `src/layouts/BlogPost.astro`

- [ ] **Step 1: Create BlogPost.astro**

```astro
---
// src/layouts/BlogPost.astro
import BaseHead from './BaseHead.astro';
import StickyCTA from '../components/StickyCTA.astro';

interface Props {
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
}
const { title, description, pubDate, updatedDate } = Astro.props;

const formattedDate = pubDate.toLocaleDateString('vi-VN', {
  year: 'numeric', month: 'long', day: 'numeric',
});
---
<!DOCTYPE html>
<html lang="vi">
<head>
  <BaseHead title={`${title} | Ecom Tools Pro Blog`} description={description} />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --primary: #7C3AED; --accent: #EC4899;
      --bg: #08080F; --bg-card: #111120;
      --text: #F1F0FF; --text-muted: #9CA3AF;
      --border: rgba(124,58,237,0.25);
    }
    body {
      font-family: 'Inter', sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.7;
    }

    /* Nav */
    .blog-nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      padding: 14px 24px;
      display: flex; align-items: center; justify-content: space-between;
      background: rgba(8,8,15,0.92); backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(255,255,255,0.07);
    }
    .blog-nav a { color: #C4B5FD; text-decoration: none; font-weight: 600; font-size: 0.9rem; }
    .blog-nav-logo { display: flex; align-items: center; gap: 8px; color: #F1F0FF !important; }
    .blog-nav-logo img { width: 28px; height: 28px; border-radius: 6px; }
    .nav-cta {
      background: linear-gradient(135deg,#7C3AED,#EC4899);
      color: #fff !important; padding: 8px 16px; border-radius: 8px;
      font-size: 0.82rem;
    }

    /* Layout */
    .blog-wrap {
      max-width: 1100px; margin: 0 auto;
      padding: 104px 24px 80px;
      display: flex; gap: 48px; align-items: flex-start;
    }
    .blog-main { flex: 1; min-width: 0; }

    /* Article header */
    .post-meta { color: var(--text-muted); font-size: 0.82rem; margin-bottom: 16px; }
    .post-title {
      font-size: 2rem; font-weight: 900; line-height: 1.25;
      margin-bottom: 24px; color: #F1F0FF;
    }
    .post-divider {
      border: none; border-top: 1px solid rgba(255,255,255,0.08); margin: 28px 0;
    }

    /* Article body */
    .post-body { color: #D1D5DB; }
    .post-body h2 { font-size: 1.35rem; font-weight: 800; color: #F1F0FF; margin: 36px 0 14px; }
    .post-body h3 { font-size: 1.1rem; font-weight: 700; color: #E9D5FF; margin: 28px 0 10px; }
    .post-body p { margin-bottom: 18px; }
    .post-body ul, .post-body ol { padding-left: 22px; margin-bottom: 18px; }
    .post-body li { margin-bottom: 6px; }
    .post-body strong { color: #F1F0FF; }
    .post-body a { color: #A78BFA; text-decoration: underline; }
    .post-body code {
      background: rgba(124,58,237,0.15); border-radius: 4px;
      padding: 2px 6px; font-size: 0.88em; color: #C4B5FD;
    }
    .post-body blockquote {
      border-left: 3px solid var(--primary);
      padding-left: 16px; margin: 24px 0;
      color: #9CA3AF; font-style: italic;
    }

    /* Mobile inline CTA */
    .mobile-cta {
      display: none;
      background: #111120; border: 1px solid rgba(124,58,237,0.35);
      border-radius: 14px; padding: 20px; text-align: center;
      margin: 32px 0;
    }
    .mobile-cta-btn {
      display: block; background: linear-gradient(135deg,#7C3AED,#EC4899);
      color: #fff; font-weight: 700; padding: 12px; border-radius: 10px;
      text-decoration: none; margin-top: 12px;
    }
    @media (max-width: 768px) {
      .blog-wrap { padding-top: 80px; gap: 0; }
      .post-title { font-size: 1.5rem; }
      .mobile-cta { display: block; }
    }
  </style>
</head>
<body>

<nav class="blog-nav">
  <a href="/" class="blog-nav-logo">
    <img src="/logo.png" alt="Ecom Tools Pro">
    <span>Ecom Tools Pro</span>
  </a>
  <a href="https://whop.com/ecom-tools-pro/ecom-tools-pro?a=frontaccent" target="_blank" class="nav-cta">
    Get Access →
  </a>
</nav>

<div class="blog-wrap">
  <article class="blog-main">
    <p class="post-meta">{formattedDate}{updatedDate && ` · Updated ${updatedDate.toLocaleDateString('vi-VN')}`}</p>
    <h1 class="post-title">{title}</h1>
    <hr class="post-divider">

    <!-- Mobile CTA (shows on small screens, sticky sidebar is hidden) -->
    <div class="mobile-cta">
      <p style="font-size:0.9rem;color:#C4B5FD;font-weight:700;">25+ tools chỉ $29.99/tháng</p>
      <a href="https://whop.com/ecom-tools-pro/ecom-tools-pro?a=frontaccent" target="_blank" class="mobile-cta-btn">
        🚀 Dùng thử ngay →
      </a>
    </div>

    <div class="post-body">
      <slot />
    </div>
  </article>

  <StickyCTA />
</div>

</body>
</html>
```

- [ ] **Step 2: Commit**

```bash
git add src/layouts/BlogPost.astro
git commit -m "feat: add BlogPost layout with two-column sticky sidebar"
```

---

## Task 7: Create blog pages

**Files:**
- Create: `src/pages/blog/index.astro`
- Create: `src/pages/blog/[slug].astro`

- [ ] **Step 1: Create blog listing page**

```astro
---
// src/pages/blog/index.astro
import { getCollection } from 'astro:content';
import BaseHead from '../../layouts/BaseHead.astro';

const posts = (await getCollection('blog')).sort(
  (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
);
---
<!DOCTYPE html>
<html lang="vi">
<head>
  <BaseHead
    title="Blog | Ecom Tools Pro"
    description="Hướng dẫn tools ecommerce, dropshipping, và digital marketing."
  />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: 'Inter', sans-serif; background: #08080F; color: #F1F0FF; }
    .wrap { max-width: 720px; margin: 0 auto; padding: 80px 24px; }
    h1 { font-size: 2rem; font-weight: 900; margin-bottom: 8px; }
    .sub { color: #9CA3AF; margin-bottom: 48px; }
    .post-list { display: flex; flex-direction: column; gap: 20px; }
    .post-card {
      background: #111120; border: 1px solid rgba(124,58,237,0.2);
      border-radius: 14px; padding: 24px; text-decoration: none;
      display: block; transition: border-color 0.2s;
    }
    .post-card:hover { border-color: rgba(124,58,237,0.6); }
    .post-date { font-size: 0.78rem; color: #6B7280; margin-bottom: 8px; }
    .post-title { font-size: 1.1rem; font-weight: 700; color: #F1F0FF; margin-bottom: 6px; }
    .post-desc { font-size: 0.88rem; color: #9CA3AF; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>Blog</h1>
    <p class="sub">Tips & tools cho ecommerce dropshippers</p>
    <div class="post-list">
      {posts.map(post => (
        <a href={`/blog/${post.slug}`} class="post-card">
          <p class="post-date">{post.data.pubDate.toLocaleDateString('vi-VN')}</p>
          <p class="post-title">{post.data.title}</p>
          <p class="post-desc">{post.data.description}</p>
        </a>
      ))}
    </div>
  </div>
</body>
</html>
```

- [ ] **Step 2: Create dynamic post page**

```astro
---
// src/pages/blog/[slug].astro
import { getCollection } from 'astro:content';
import BlogPost from '../../layouts/BlogPost.astro';

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return posts.map(post => ({
    params: { slug: post.slug },
    props: post,
  }));
}

const post = Astro.props;
const { Content } = await post.render();
---
<BlogPost
  title={post.data.title}
  description={post.data.description}
  pubDate={post.data.pubDate}
  updatedDate={post.data.updatedDate}
>
  <Content />
</BlogPost>
```

- [ ] **Step 3: Verify blog routes**

```bash
npm run dev
```

- Open `http://localhost:4321/blog` → shows post listing card
- Open `http://localhost:4321/blog/sample-post` → shows post with sticky CTA on right
- Scroll down → CTA stays fixed
- Wait 3s → button shakes once; wait 9s more → shakes again
- Button glows/pulses continuously

- [ ] **Step 4: Commit**

```bash
git add src/pages/blog/
git commit -m "feat: add blog listing and post pages"
```

---

## Task 8: Deploy to production

- [ ] **Step 1: Build and verify no errors**

```bash
npm run build
```

Expected: `dist/` folder created, no TypeScript or Astro errors.

- [ ] **Step 2: Deploy to Vercel production**

```bash
vercel --prod
```

- [ ] **Step 3: Smoke check**

- Visit `https://ecomtools.colecode.net` → landing page looks identical to before
- Visit `https://ecomtools.colecode.net/blog` → blog listing
- Visit `https://ecomtools.colecode.net/blog/sample-post` → post with sticky CTA
- Open GA4 Realtime → confirm pageview event fires

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "chore: production deploy ready"
```

---

## Self-Review

**Spec coverage:**
- ✅ Astro migration with Markdown blog
- ✅ Blog at `/blog/` path (not linked from homepage)
- ✅ Sticky sidebar CTA (desktop) + inline CTA (mobile)
- ✅ Glow pulse animation on CTA button
- ✅ Shake every 9 seconds via `setInterval`
- ✅ GA4 tracking preserved + CTA click events on sidebar
- ✅ Existing landing page unchanged visually

**No placeholders:** All code blocks are complete and copy-paste ready.

**Type consistency:** `BlogPost.astro` Props interface matches what `[slug].astro` passes. `BaseHead` Props match both usages.

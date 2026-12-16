# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

amritghimire.com is a personal hub with no single primary audience. Four groups use it, and none of them outranks the others:

- **App users and prospects.** People who arrive from search, the App Store or a finance guide and want to trust, download or get support for Finrup, BizNava or Biblioform.
- **Engineering peers and hiring.** Recruiters, collaborators and engineers who check Amrit's experience, open source projects and way of working.
- **Readers of the writing.** People who come for the Nepali and English poetry, and for the essays.
- **Subscribers.** People who follow new tech posts, literature or both, through follow.it or RSS.

When their needs conflict, design work should make the trade-off explicit, not quietly favor one group.

## Product Purpose

One home for everything Amrit Ghimire makes: software, apps and writing. It is a success when a visitor does one or more of these:

- reads something and comes back for more;
- downloads one of the apps from the App Store;
- subscribes to a feed or newsletter;
- gets in touch by email, LinkedIn or GitHub.

## Positioning

It is one person's site, and that person is both a working software engineer and someone who dabbles in Nepali and English literature as "Ranjit". App guides, engineering history and Devanagari verse sit side by side under one name. A portfolio template, an app landing page or a poetry blog could each copy one part, but not all of them together.

## Operating Context

- Visitors land on deep pages from search (finance guides, app comparisons), from App Store listings (support, privacy and terms pages), from feed readers, and from LinkedIn or GitHub profiles.
- Routes: `/`, `/apps/` and one page per app, `/posts/`, `/category/<category>/`, `/tag/<tag>/`, `/<category>/<slug>/`, `/about/`, `/search/`, the 404 page, and the standalone `.html` pages listed below.
- Content categories: `Tech`, `Literature` (Nepali) and `English_Literature`. Posts live in `contents/` and are listed in `contents/metadata.json`. Profile, experience and project data live in `contents/personal.json`.
- Subscriptions: three follow.it forms (all posts, tech, literature) and three RSS feeds (`feed.xml`, `feed-tech.xml`, `feed-literature.xml`).

## Capabilities and Constraints

- **Stack (decided 2026-12-15):** moved from Rust + Yew 0.20 (client-side WASM, Trunk, Bulma) to **Astro**, output as fully static HTML with no client JS by default, deployed to GitHub Pages at the custom domain `amritghimire.com`. Why: the Yew build serves the same empty shell (home title, no content) for every deep link until a multi-MB WASM bundle loads, which hurts speed, SEO and link previews.
- **Content stays as is:** markdown in `contents/`, post metadata in `contents/metadata.json` and profile data in `contents/personal.json` remain the source of truth, so Astro reads them rather than rewriting them.
- **URLs to preserve (binding):**
  - `/` (and `/home` as an alias of the home page);
  - posts at `/<category>/<slug>/` with lowercase categories: `/tech/…`, `/literature/…`, `/english_literature/…`;
  - legacy `/posts/<slug>` redirects to the post's category URL;
  - `/posts/`, `/category/<category>/` and `/tag/<tag>/`;
  - feeds `/feed.xml`, `/feed-tech.xml` and `/feed-literature.xml`, plus `/sitemap.xml`, `/sitemap.txt` and `/robots.txt`;
  - the standalone files `/privacy.html`, `/terms.html`, `/support.html`, `/finrup.html`, `/biznava.html`, `/biblioform.html`, `/finrup-budgeting-tips.html` and `/flowers.html`, plus the three follow.it verification files and `CNAME`. App Store listings link to the app pages, so their paths must not change. They may be restyled.
- **Known URL change:** list pagination moves from `?page=N` to path-based pages. Old `?page=` links fall back to page 1.

## Brand Commitments

- The name is shown as **"Amrit Ghimire, Ranjit"**. "Ranjit" (रञ्जित) is the pen name and is part of the identity.
- **Devanagari poetry must render well:** use proper Nepali glyph support, keep authored line breaks and verse structure, and keep the byline. This is binding.
- Voice: calm, plain and first person. Work leads. Literature is introduced lightly ("I dabble a little in literature"), the apps are not counted, and the pen name does not need explaining in introductions.

## Evidence on Hand

- Portrait: `public/img/amrit.webp`. Employer logos: `public/img/experiences/`.
- Apps with live App Store links: Finrup (iOS, iPadOS, macOS, visionOS), BizNava and Biblioform. Finrup has screenshots and imagery in `public/img/posts/tech/finrup/`, and current app screenshots are in `public/img/apps/`.
- Open source projects listed in `contents/personal.json`, including Jira Terminal (Rust) and Django Page Hits.
- Experience history: Iterative.ai, Johnson Care Group and Leapfrog Technology.
- Writing: 28 Nepali poems, 7 English poems and 15 tech posts.
- Not on hand: testimonials, user counts, download numbers, ratings or press. Do not invent them.

## Product Principles

1. **One person, many rooms.** Each body of work (apps, engineering, writing) gets its own clear place, and the site still reads as one author.
2. **Every entry point is a front door.** Deep links from search, the App Store and feeds must make sense on their own and offer a path to the rest of the site.
3. **The writing is first-class.** Poetry and prose get a reading experience as careful as any app page, in both scripts.
4. **Stable promises.** URLs that apps and stores depend on, and feeds that subscribers depend on, do not break.
5. **Fast and obvious.** Every page is real HTML that reads instantly, and a visitor can always tell where they are and how to reach the other rooms.
6. **Honest proof.** Show real work and real links, never claims the evidence can't back.

## Accessibility & Inclusion

The content is bilingual (Nepali in Devanagari, and English). Pages and posts should declare the correct language for Nepali content, and the type must render Devanagari legibly at reading sizes.

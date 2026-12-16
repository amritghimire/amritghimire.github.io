---
name: Amrit Ghimire, Ranjit
description: A résumé that opens like a letter, in one ink on a pale blue sheet.
colors:
  ink: "#16294a"
  ink-soft: "#3b5578"
  rule: "#8fa9bf"
  sheet: "#d6e4ec"
typography:
  title:
    fontFamily: "'Tiro Devanagari Hindi', serif"
    fontSize: "clamp(1.875rem, 1.45rem + 1.7vw, 2.75rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  letter:
    fontFamily: "'Tiro Devanagari Hindi', serif"
    fontSize: "clamp(1.4375rem, 1.15rem + 1.1vw, 1.875rem)"
    fontWeight: 400
    lineHeight: 1.45
  entry:
    fontFamily: "'Tiro Devanagari Hindi', serif"
    fontSize: "clamp(1.375rem, 1.2rem + 0.5vw, 1.625rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "'Tiro Devanagari Hindi', serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.45
  small:
    fontFamily: "'Tiro Devanagari Hindi', serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.45
  heading:
    fontFamily: "'Tiro Devanagari Hindi', serif"
    fontSize: "clamp(1.625rem, 1.5rem + 0.5vw, 1.875rem)"
    fontWeight: 400
    lineHeight: 1.3
  reading:
    fontFamily: "'Tiro Devanagari Hindi', serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.6
  poem:
    fontFamily: "'Tiro Devanagari Hindi', serif"
    fontSize: "clamp(1.1875rem, 1rem + 0.9vw, 1.625rem)"
    fontWeight: 400
    lineHeight: 1.9
  code:
    fontFamily: "ui-monospace, 'SF Mono', Menlo, Consolas, monospace"
    fontSize: "0.85em"
    fontWeight: 400
    lineHeight: 1.6
  header-phone:
    fontFamily: "'Tiro Devanagari Hindi', serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
  header-phone-narrow:
    fontFamily: "'Tiro Devanagari Hindi', serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  none: "0"
spacing:
  page-margin: "clamp(1rem, 4.5vw, 4rem)"
  side-column: "clamp(6.25rem, 10vw, 8.5rem)"
  row-top: "1.125rem"
  row-bottom: "1.375rem"
  row-column-gap: "clamp(1.5rem, 3vw, 3rem)"
  list-item-gap: "0.875rem"
  paragraph-gap: "1.25rem"
  links-gap: "0.25rem 1.5rem"
  tag-gap: "0.25rem 1.25rem"
  control-gap: "0.5rem"
  footer-top: "clamp(4rem, 9vw, 7rem)"
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    rounded: "{rounded.none}"
    padding: "0.5rem 0.75rem"
  button-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet}"
  input:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    rounded: "{rounded.none}"
    padding: "0.5rem 0.75rem"
    width: "100%"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    padding: "0.625rem 0"
  row-title:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  entry-link:
    textColor: "{colors.ink}"
    typography: "{typography.entry}"
  filter-link:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  tag-link:
    textColor: "{colors.ink}"
    typography: "{typography.small}"
  code-block:
    textColor: "{colors.ink}"
    typography: "{typography.code}"
    rounded: "{rounded.none}"
    padding: "1rem"
---

# Design System: Amrit Ghimire, Ranjit

## Overview

**Creative North Star: "A Résumé That Opens Like a Letter"**

The material is airmail stationery: a pale blue sheet, one ink blue for the writing, a softer ink for detail, and thin ruled lines between entries. One typeface sets both English and Nepali. It should feel calm and made by a person.

Work leads. Employers sit in ruled rows with large names. On home, apps, open source and writing share one quieter block below, so they do not read as more employers. Hierarchy comes from size, ink strength and position. There are no cards, shadows, gradients or second accent color.

This record covers every page that uses the shared layout: home, Apps, Writing, Search, About and 404. Items marked **Open** have not been decided.

**Key Characteristics:**
- One sheet color, one ink, one softer ink, one rule color
- One typeface at one weight, for Latin and Devanagari
- Full-width ruled rows: large name, detail, narrow side column
- Square, outlined controls; buttons fill with ink on hover
- Underlined links, not buttons, for calls to action
- One motion: the ruled lines draw across once on load

## Colors

A single blue, from pale paper to dark ink. The site ships this light palette only.

### Primary
- **Airmail Ink** (`ink`): main text, links, control borders, focus outlines and the stronger dividing lines. It also fills hovered buttons and selected text. Contrast on the sheet is about 11:1.

### Neutral
- **Faded Ink** (`ink-soft`): supporting detail such as dates under entries, bylines, quotes, list markers and search excerpts. Contrast is about 5.9:1, so it is safe for small text.
- **Ruled Line** (`rule`): the line above a row, table row lines, the code block border and the scrollbar thumb. Contrast is about 1.9:1, so it only decorates.
- **Pale Blue Sheet** (`sheet`): the page background, the browser theme color, and text on an ink fill.

### Named Rules
**The One Ink Rule.** Text uses ink or faded ink, on the sheet. Emphasis never comes from a new hue. Code has no syntax colors.

**The Decorative Rule Line.** The ruled-line color never carries text, a control border or a state. Those use ink.

**Open:** a dark theme, and error and success colors.

## Typography

**Display and Body Font:** Tiro Devanagari Hindi (with serif)
**Code Font:** the system monospace stack (`code`)

**Character:** A literary serif whose Latin and Devanagari were drawn together, so both scripts read as the same hand. It ships in regular and italic, at weight 400 only. Browser-made bold and italic are turned off.

### Hierarchy
- **Title** (`title`; 30px to 44px): the name that leads each row, such as an employer, an app, a year or the page's `h1`. Devanagari titles use line height 1.4 and no tightened tracking, so stacked marks have room.
- **Letter** (`letter`; 23px to 30px): the home page greeting, and the headings of the lists below the jobs. Its `h1` runs inline into the paragraph. Maximum measure is 34em.
- **Heading** (`heading`; 26px to 30px): `h2` inside a post. `h3` and `h4` use the entry size; `h4` is italic.
- **Entry** (`entry`; 22px to 26px): titles in lists and search results, a page's lead links, and the subscribe heading.
- **Body** (`body`; 20px): roles, descriptions, filters and search text. Posts use the same size with more line height (`reading`).
- **Poem** (`poem`; 19px to 26px): verse, with 1.5em between stanzas.
- **Small** (`small`; 17px): header, footer, the italic side column, tags, tables, bylines and detail lines. On phones the header alone drops to 15px (`header-phone`), then 14px on the narrowest (`header-phone-narrow`), to stay on one line.

### Named Rules
**The One Weight Rule.** Everything is weight 400. Use size, full ink or italic for emphasis, never bold.

**The Italic Strong Rule.** The typeface has no bold, so strong text is italic. In Nepali verse it stays upright, because slanted Devanagari reads badly and some poems are marked strong throughout. Bylines are upright too.

**The Same Hand Rule.** Nepali and English use the same typeface and the same size in the same role. Nepali text always carries `lang="ne"`.

**The System Code Rule.** Code uses the reader's own monospace font on purpose, to avoid another font download. A detector finding for SF Mono here is expected. Use this stack for code only.

## Layout

Content sits in one container up to 96rem wide, including a fluid page margin (`page-margin`, 16px to 64px).

**Rows.** A row has three columns: name (5 parts), detail (7 parts), and a side column as wide as the portrait (`side-column`, 100px to 136px). Items align on their first baseline.

**Page types.** Every page is a stack of rows, and only home opens with a greeting instead. The first row holds the page title and its introduction. The detail column sets the reading measure; there is no separate limit.

**Narrow screens.** At 52rem and below, a row becomes one column: name, side text, detail. At 60rem and below, the subscribe form takes a full line and the footer lists wrap beneath it. At 30rem and below, the portrait moves above the greeting and the header tightens. At 23rem and below, only the header text shrinks again.

**Rhythm.** Rows sit directly against each other, separated by a line and their own padding (`row-top`, `row-bottom`). Larger space appears around the greeting and above the footer (`footer-top`). In posts, blocks are 1.25rem apart, with 2.75rem above an `h2` and 2rem above an `h3` or `h4`.

### Named Rules
**The Shared Edge Rule.** On wide screens, dates, platforms and section links go in the narrow right column. On the home page it lines up with the portrait's left edge.

**Policy and help pages** (`finrup.html`, `privacy.html` and the others in `contents/pages/`) use one row: title, then the text in post styles, with a link to the app in the side column. Their wording is legal text and stays as published.

## Elevation & Depth

The system is flat. It uses no shadows and no layered surfaces. Search is a normal page, not an overlay. The only filled surface is a hovered or pressed button, or selected text.

## Shapes

Every corner is square (`none`). Controls have a 1px ink border.

Dividing lines are 1px. The ruled-line color separates entries of the same kind. Ink marks a bigger change: from jobs to Amrit's own work, from a page to its "More" or "Guides" row, and above pagination and the footer.

The portrait is a small upright rectangle (4:5) with no frame. A filter maps its tones from ink to sheet, so it looks printed on the same paper. The filter and the browser theme color hold their own copies of the palette. Update them if ink or sheet changes.

Post images keep their own colors and proportions, with no frame or crop. App pages show three iPhone screenshots, side by side in the detail column, with the screen's own rounded corners, no device frame and a small caption. At 40rem and below they become a strip that scrolls sideways, each 62vw wide. **Open:** employer logos, which are not shown yet.

## Components

### Buttons
- **Shape:** square, 1px ink border, no fill, with compact padding (`button`).
- **Hover / Active:** fills with ink and the text turns sheet-colored, with no transition.
- **Focus:** 2px ink outline, offset 4px, shared by all focusable elements. Header links use no offset.
- **Use:** actions in a form: the three subscribe choices, with equal weight, and Search on the 404 page. Text matches the form around it. There is no primary button.

### Links
- **Default:** inherits the text color, with a 1px underline set 0.2em below the text.
- **Hover:** the underline thickens to 2px.
- **Link rows:** related links sit side by side and wrap (`links-gap`). They serve filters, pagination and the links under an app.
- **Lead links:** the main action of a page is a link row at entry size, 1rem below the introduction, such as "Get Finrup on the App Store". It is never a button.

### Inputs / Fields
- **Style:** square, 1px ink border, no fill, with a visible label above. Text is small in the footer and body size on the search and 404 pages.
- **Focus:** the shared 2px ink outline.
- **Open:** custom error and disabled states. The form uses the browser's own validation.

### Navigation
- **Header:** the name links home. Apps, Writing, About and Search sit on the right.
- **States:** no underline at rest. A 1px underline appears on hover and marks the current section.
- **Phone:** one line, no hamburger menu. Links have 0.75rem padding above and below, so they are easier to tap. Search becomes an 18px outlined magnifier labelled "Search", in a tap area about 44px wide. A 1px line under the icon marks the search page.
- **Skip link:** hidden above the page until focused.

### Ruled Row
The signature pattern: a line on top, a large name, the detail, and a short italic note at the side. The name is an underlined link when the row stands for a page of its own, as on Apps.

The detail is usually a short paragraph or one of two lists:
- **Entries:** an entry-size title with a small faded line below. The title is plain text when there is nothing to link to, such as a degree.
- **Lines:** short body-size lines 0.5rem apart, with no bullets. Used for app features and help links.

On load, each line draws from left to right once, as if by pen (900ms, `cubic-bezier(0.16, 1, 0.3, 1)`). Each row starts 90ms after the one before, up to 360ms. The text does not move. With reduced motion, the lines are simply there.

### Home
The greeting and portrait, then the jobs as ruled rows. Below a wider space and one ink line, "My own apps", "Open source" (two projects) and "Writing" (the newest post from each of the three categories) stand side by side. Their headings use `letter` size and their entries `body` size. The second list starts on the detail column edge. Each ends with an italic link to the full list. At 52rem and below the lists stack.

### Apps
- **List page:** one row per app: linked name, description, then a link row with App Store and help. Platforms sit at the side.
- **App page:** four rows. The name with a lead link to the App Store; "What it does", with the price in faded ink; "Help", with support, email and policies; and "Guides", below an ink line, left out when there are none.

### About
An introduction with lead links for contact, then jobs in more detail than on home, "Open source" below an ink line, and "Education", which includes certificates.

### 404
A plain sentence, a search field with its button beside it, then links to the main sections.

### Writing Lists
- **Entries:** grouped in one row per year, newest first, with the date below each title. Verse says "Poem" before the date.
- **Filters:** All, Tech, Nepali poems, English poems, always in English. The current one is italic with no underline.
- **Pagination:** 20 entries a page. Below an ink line: Newer, "Page 2 of 3" in faded ink, Older. It is left out when there is one page.
- **Tags:** small underlined links that wrap under a post, with no boxes or `#`. A tag page is the same list, titled "Posts about Finrup".

### Posts
- **Side column:** date, then a link to the category.
- **Cover:** up to 32rem tall, above the text, only if the post does not already show that image. Images in the text stop at 34rem.
- **Tables:** small type, ruled lines between rows, an ink line under italic headings, and no vertical lines. At 30rem and below, cells sit closer together. Wide tables scroll sideways.
- **Code:** inline code changes only the font and size. Blocks add a ruled-line border and 1rem padding, and scroll sideways.
- **Quotes:** faded ink, indented 1.5rem, with no side bar.
- **After the text:** a link to the app's page for tagged apps, then tags.
- **More row:** an ink line, then the Newer and Older posts in the same category. "See all" and "RSS feed" sit at the side.

### Poems
- **Lines:** each authored line is its own block with a 2em hanging indent, so a wrapped line does not look like a new one.
- **Byline:** small, faded and upright, as the first line of the piece.
- **Prose pieces:** prose in the poem categories uses the post text style and has no "Poem" label in lists.

### Search
- **Page:** a labelled field, focused on load, with results as you type.
- **Status:** a plain line such as "1 result" or "The closest 20 of 34 results".
- **Results:** an entry-size title and a small faded excerpt, each marked with the page's language. Matches are underlined in full ink, with no highlight color.
- **Empty states:** no query shows only the field. No match, a failed load and no JavaScript each get one plain sentence with a link to all writing.

### Footer
An ink line, then the subscribe form and four plain link lists: contact, app help, RSS feeds and policies. App help links go to the "Help" row of each app page.

## Do's and Don'ts

### Do:
- **Do** lead with the work. Use plain, large names and short facts.
- **Do** use the ruled row for any page or list before inventing another pattern.
- **Do** set Nepali and English in the same typeface and mark Nepali with `lang="ne"`.
- **Do** keep authored line breaks and the byline in poems.
- **Do** keep links underlined outside the header, except the current filter.
- **Do** keep the header to one line on phones.
- **Do** honor reduced motion.

### Don't:
- **Don't** add cards, shadows, gradients, rounded corners or a second accent color.
- **Don't** use bold, or let the browser fake bold or italic.
- **Don't** slant Nepali verse to show emphasis.
- **Don't** use the ruled-line color for text or control borders.
- **Don't** animate text or add more entrance effects around the drawn lines.
- **Don't** use a hamburger menu.
- **Don't** treat an item marked Open as decided.

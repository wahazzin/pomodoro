# Pomodoro – how the code works

This file explains the site to the teacher: every technique, every animation,
and a few sentences I can say about each one.

---

## 1. File structure

| File | What it is |
|---|---|
| `Pizza.html` | Home page: loading screen, video header, hero, big photo, "experience" section |
| `PizzaMenu.html` | The menu, styled like a printed menu card |
| `PizzaAbout.html` | "Our Story" – story, three facts and a quote |
| `PizzaKontakt.html` | Contact details, opening hours and a map |
| `Layout.css` | All styling, in one file, split into 18 numbered parts |
| `script.js` | The loading screen counter + the video that starts on scroll |
| `images/` | All photos and videos |

**Fix:** the images were in the main folder, but the HTML looked for them in
`images/`. On GitHub nothing loaded. They are now in the `images/` folder.
The wordmark file was renamed to `images/wordmark.png`, because spaces in a
file name break web addresses.

---

## 2. CSS variables (the design system)

**File:** `Layout.css`, part 1 (`:root`)

All colours, fonts, spaces and text sizes are stored once as variables, for
example `--red: #932B2B;` and `--space-section`. Everywhere else I write
`var(--red)`.

> "I put all my colours, fonts and sizes in CSS variables at the top. That way
> the site is consistent – every section uses the same spacing – and if I want
> to change the red, I change it in one place."

### Spacing scale
`--space-2xs` (4px) up to `--space-section`. Every section has the same space
above and below (`.section { padding-block: var(--space-section); }`), so the
rhythm down the page is the same on every page.

### Type scale with clamp()
`--step--1` (small labels) up to `--step-5` (page titles).
`clamp(smallest, preferred, largest)` – the middle value uses `vw` (percent of
screen width), so the text grows with the screen but never goes below the
smallest or above the largest size.

> "I use clamp() for the text sizes, so the headings are big on a desktop and
> smaller on a phone, without needing a media query for every size."

### Line length (measure)
`p { max-width: 62ch; }` – `ch` is the width of one letter, so a line is never
longer than about 62 letters. Long lines are hard to read.

---

## 3. The container

**File:** `Layout.css`, part 3

```css
.container {
    width: min(100% - 2 * var(--gutter), var(--container));
    margin-inline: auto;
}
```
`min()` picks the smaller value. On a big screen the content is 1180px wide
and centred. On a phone it is the screen width minus space on both sides.

> "Every section puts its content in a `.container`, so all text lines up on
> the same left edge on every page. min() means I do not need a media query
> for it."

---

## 4. Semantic HTML

- `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` for the page parts.
- `<figure>` + `<figcaption>` for the big pasta photo and the quote.
- `<blockquote>` for the quote on Our Story.
- `<address>` for the address and contact details.
- The opening hours are a `<table>` with `<th scope="row">` for the days.
- Each dish name is an `<h3>` under the category `<h2>`, so the headings go in order.
- `aria-current="page"` on the navbar link of the page you are on.
- Informative images have alt text. Decorative ones (loader pizza, footer pizza) have `alt=""`.

> "I used semantic tags so a screen reader or Google understands what each part
> is. For example the opening hours are a real table, and the navbar link for
> the current page has aria-current, so a screen reader says 'current page'."

---

## 5. Navbar

**File:** `Layout.css`, part 7 (desktop) and part 17 (phone)

The navbar is a **grid** with three columns: `1fr var(--logo-size) 1fr` –
links | logo | links. The logo is `position: absolute` so it can hang below
the bar.

The two link lists are also small grids. `grid-auto-flow: column` puts the
links side by side. On a phone I only change it to `grid-auto-flow: row`, so
the links stack on each side of a smaller logo.

**Hover line:** each link has a `::after` line with `transform: scaleX(0)`.
On hover it becomes `scaleX(1)`, so the line grows from the middle. The current
page always shows the line.

> "The navbar is a CSS grid, so on mobile I change grid properties, not flex
> properties. The links switch from columns to rows with grid-auto-flow. The
> underline is animated with transform, which is smooth because the browser
> does not have to re-calculate the layout."

---

## 6. Loading screen (unchanged mechanism)

**Files:** `script.js` part 1, `Layout.css` part 6

JavaScript counts 0 → 100 and stores the number in the CSS variable `--p`
(0 to 1):
```js
count.innerHTML = Math.round(part * 100) + "<small>%</small>";
line.style.setProperty("--p", part);
```
CSS reads it: `transform: scaleX(var(--p, 0));` – the red line grows.
When it reaches 100, JS adds `.done` and `clip-path: inset(0 0 100% 0)` cuts
the screen away from the bottom, so it slides off the top.

- `@keyframes slowSpin` – the faint pizza behind turns slowly.
- `@keyframes logoBreathe` – the logo grows a tiny bit and back.

Only spacing and text sizes were changed here, to use the variables.

> "JavaScript only does the counting. It gives the number to CSS through a
> variable, and CSS draws the line. When it is done, clip-path hides the screen
> from the bottom up, so it looks like it slides away."

---

## 7. Every animation on the site

### Time-based animations and transitions (work in all browsers)

| Name | File / where | What it does | What I can say |
|---|---|---|---|
| `fadeUp` | `Layout.css` part 7, `.header-caption` | The text at the bottom of the home video fades up after the loading screen. | "script.js already adds the class `loaded` to body when the loader is gone. I use that class to start this animation, so it starts at the right moment." |
| `scrollLine` | part 7, `.scroll-cue span` | The little line under "Scroll" grows down and shrinks away, again and again. | "It only animates transform: scaleY. I change transform-origin from top to bottom in the middle, so the line grows down and then disappears downwards." |
| `slowSpin`, `logoBreathe` | part 6 | Loading screen pizza and logo. | See above. |
| Button hover | part 5, `.menu-button` | Button lifts 3px, gets darker, the arrow slides right. | "I use transition on transform and background-color. The arrow is in its own span so it can move by itself." |
| Text link hover | part 5, `.text-link` | The line under "Read our story" grows from 30% to 100%. | "The line is a background gradient. On hover I change background-size, so the line gets longer." |
| Nav link hover | part 7 | Line grows under the link. | See section 5. |
| Logo hover | part 7 | Logo grows a little and tilts. | "scale() and rotate() together in one transform." |
| Dish hover | part 10, `.dish:hover .dish-name` | The dish name turns red and slides 6px right. | "I move it with translateX instead of padding, because changing padding makes the browser re-calculate the whole layout." |
| Footer pizza | part 14 | The faint pizza in the footer corner turns 40° when you hover the footer. | "A transition on transform: rotate, started by :hover on the footer." |

### Scroll-driven animations (Chrome and Edge)

**File:** `Layout.css`, part 15

`animation-timeline` connects an animation to scrolling instead of time.
- `scroll(root)` = how far the whole page is scrolled (0% at the top, 100% at the bottom).
- `view()` = how far one element has come through the screen.
- `animation-range: entry 5% entry 60%` = the animation runs while the element is entering the screen.

| Name | Element | What it does |
|---|---|---|
| `pizzaRotation` | `.scroll-pizza` (home hero) | The pizza turns one full round from the top to the bottom of the page. |
| `revealOnScroll` | everything with `class="reveal"` | Fades in and slides up 40px when it comes into view (menu categories, story text, facts, CTA cards, contact details...). |
| `headingWave` | `.heading-line` ("Where Italy / meets the table.") | Each line slides up. The second line has a later range, so it comes after the first. |
| `zoomOut` | `.big-image img` (pasta photo) | The photo zooms out slowly from 115% to 100% while you scroll past it. |
| `slideInOnScroll` | `.animative-video` | The video slides up into place. |

> "These animations are scroll-driven: they follow the scrollbar instead of a
> clock. If you scroll back up, they play backwards. I only animate transform
> and opacity, because those are cheap for the browser."

**Browser support:** scroll-driven animations work in **Chrome and Edge**.
All of them are inside `@supports (animation-timeline: view()) { ... }`.
In browsers that do not support it (Firefox, Safari) the browser skips the
whole block, so nothing is hidden – the page just has no scroll animation.

> "I wrapped them in @supports. That is called graceful degradation: in Chrome
> and Edge you get the animation, and in other browsers you get the normal,
> finished page, so nothing breaks."

---

## 8. Reduced motion

**File:** `Layout.css`, part 18

```css
@media (prefers-reduced-motion: reduce) { ... }
```
If the visitor has turned on "reduce motion" in their system, all animations
and transitions become 0.01ms long, and endless animations only run once.
Scroll-driven animations follow the scrollbar and not time, so a short
duration does not stop them – I turn them off with `animation: none`.
`script.js` also checks the same setting and makes the loader almost instant.

> "Some people get dizzy from motion. The site respects their system setting
> and turns all motion off. Scroll animations need animation: none, because
> they do not care about duration."

---

## 9. The menu

**File:** `Layout.css`, part 10

Each dish is a small grid with **named areas**:
```css
.dish {
    display: grid;
    grid-template-columns: auto 1fr auto;
    grid-template-areas:
        "name dots price"
        "desc desc desc";
}
```
The middle column is `1fr`, so the dotted line takes all the space that is
left and pushes the price to the right edge – like a printed menu. The
description goes on the second row, across all three columns.

- Category headers: an Italian name in italic red (`lang="it"` tells screen
  readers it is Italian), the English name in Georgia, and a `3px double` line
  under it, like an old menu card.
- Tags: small outlined "stamps". `dish-tag--spicy` = red outline with a red
  dot. `dish-tag--popular` = dark with a ★ star (added with `content: "\2605"`).
  The tag is inside the `<h3>`, so a long name and its tag can wrap together
  on a phone.

**To add a dish:** copy one whole `<div class="dish">` block and change the text.

> "I changed the dish from flexbox to a grid with named areas, because then I
> can see the layout right in the CSS: name, dots, price on top and the
> description under. The tags are inside the heading, so they never push the
> price out of the box on a small screen."

---

## 10. Other techniques

| Technique | Where | Explanation |
|---|---|---|
| `aspect-ratio` | hero pizza, video, story photo, logo | Keeps a fixed shape (1 = square, 4/5 = tall) whatever the width. |
| `object-fit: cover` | video, photos | Fills the box like a photo, cutting the edges instead of stretching. |
| `100svh` | home header | "Small viewport height" – does not jump when the phone address bar hides. `100vh` is written first as a fallback. |
| `.framed::before` | video, story photo, map | A thin red frame moved 18px down and right behind the picture. `isolation: isolate` keeps it behind the picture but in front of the page. |
| `.ornament` | page intros | Two lines (drawn with `linear-gradient`) and a diamond (a square turned 45°). Pure CSS, no image. |
| `::first-letter` | Our Story | The first letter of the story is a big red "drop cap", like in an old book. |
| `outline-offset: -14px` | red CTA card | Draws a thin frame *inside* the card, like a menu card. |
| `filter: brightness(0) invert(1) sepia(0.25)` | footer wordmark | Makes the red logo black, then white, then warm cream, so it can be read on the dark footer. |
| `filter: sepia() saturate()` | map | Gives the Google map a warm tone. |
| `:focus-visible` | everywhere | A clear outline when you use the Tab key (red on cream, cream on dark/red). |
| Skip link | first link on every page | Hidden until you press Tab. Lets keyboard users jump past the navbar to `<main id="main">`. |
| `--red-light` | text on dark backgrounds | The brand red is too dark to read on the dark brown, so text there uses a lighter red. |
| `text-wrap: balance` / `pretty` | headings / paragraphs | Newer browsers spread words more evenly over the lines. Older browsers ignore it. |

---

## 11. Responsive design

| Breakpoint | What changes |
|---|---|
| 900px and smaller | All two-column grids (hero, experience, menu, story, contact) become one column. Footer goes to two columns. |
| 768px and smaller | Smaller navbar and logo, links stack (`grid-auto-flow: row`). Facts and contact details in one column. |
| 480px and smaller | Smaller gaps in the hero notes, the footer's bottom row is centred. |

Tested at **390px** (phone) and **1440px** (desktop): nothing overlaps and
nothing scrolls sideways.

---

## 12. Things to do yourself

1. Change the address, phone and email on `PizzaKontakt.html` and in the
   footer on all four pages, if you want different ones.
2. Write where your photos and videos came from (there is a comment in the
   footer's bottom row showing where).

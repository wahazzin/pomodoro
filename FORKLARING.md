# Pomodoro – what was added and how it works

## New / changed files

| File | What happened |
|---|---|
| `script.js` | **New.** The loading screen counter + the video that starts on scroll |
| `PizzaMenu.html` | Rebuilt – full menu in 4 categories |
| `PizzaAbout.html` | Was only a navbar, now a real "Our Story" page |
| `PizzaKontakt.html` | Was only a navbar, now a real "Contact" page with map |
| `Pizza.html` | Loading screen added, broken links fixed |
| `Layout.css` | Syntax error fixed + styles for the new sections |

## Bugs that were fixed

1. **Layout.css ended with broken text** (`}dow: 0 10px 25px...`). Everything after it was dead.
2. **Links pointed to files that do not exist** – `index.html` and `MenuKontakt.html`. Now they point to `Pizza.html` and `PizzaKontakt.html`.
3. **`images/bottom-pizza.png` did not exist** – the footer now uses `pizza-spin.png`.
4. **`Pizza.html` had two `</body></html>`** and the script was *after* `</html>`. The script now lives in `script.js`.
5. **`.animative-video` was written twice** in the CSS – merged into one rule.
6. **The menu page used class names the CSS did not have** (`.menu-item`), so it was unstyled.
7. **The navbar broke on a phone** – it is a `grid`, but the mobile rule used `flex-wrap`, which does nothing on a grid.

## The loading screen

**The idea:** JavaScript counts 0 → 100 and stores the number in a CSS variable called `--p` (0 to 1). CSS reads it and fills the red line. When it hits 100, the screen is cut away upwards.

**JavaScript** (`script.js`, part 1) – the only two lines that matter:
```js
count.innerHTML = Math.round(part * 100) + "<small>%</small>";
line.style.setProperty("--p", part);
```

**CSS** (`Layout.css`, LOADING SCREEN):
```css
.loader-line {
    transform-origin: left;
    transform: scaleX(var(--p, 0));   /* 0 = invisible, 1 = full width */
}

.loader { clip-path: inset(0 0 0 0); transition: clip-path 1s ...; }
.loader.done { clip-path: inset(0 0 100% 0); }   /* cut away from the bottom up */
```

`clip-path: inset(top right bottom left)` cuts a box out of an element. Going from `0` to `100%` on the bottom value hides the whole thing from below, so it looks like it slides off the top.

The faint pizza behind it turns with `@keyframes slowSpin`, and the logo breathes with `@keyframes logoBreathe`.

## The menu page

One dish is a flex row: **name → dotted line → price**, with the description wrapping to the next line.

```css
.dish { display: flex; flex-wrap: wrap; }
.dish-dots { flex: 1; border-bottom: 1px dotted ...; }
.dish-desc { flex-basis: 100%; }
```

- `flex: 1` makes the dotted line grow and eat all the empty space, so the price is pushed to the right edge. That is how a printed menu looks.
- `flex-basis: 100%` forces the description onto its own row.

**To add a dish:** copy one whole `<div class="dish">` block and change the text.

## Things to do yourself

1. Change the address, phone and email on `PizzaKontakt.html` to whatever you want.
2. Write where your photos and videos came from in the footer (the rule for the assignment).
3. `images/Pomodoro italiensk pizzerialogotyp.png` is not used anywhere – delete it or use it.

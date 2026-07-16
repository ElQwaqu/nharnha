# Dear, You ❤️

A small, handcrafted single-page website built as a gift. No frameworks — just
HTML, CSS, and vanilla JavaScript. Open `index.html` in a browser and it just
works; there's no build step, no dependencies, nothing to install.

## Project structure

```
/
├── index.html      structure & content
├── style.css       all styling, animations, responsive rules
├── script.js       all behavior, organized into small feature functions
├── assets/         icons / images / fonts (empty — currently using emoji
│                   and Google Fonts, no local assets needed yet)
└── README.md       this file
```

All configurable content lives at the top of `script.js`, under the
`Config` comment block. You should only ever need to edit that section for
day-to-day updates.

---

## How to customize the reunion date

Open `script.js` and find:

```js
const reunionDate = new Date("2027-09-30T00:00:00");
```

Change the date/time to whatever you'd like. Use the format
`"YYYY-MM-DDTHH:MM:SS"` (24-hour clock, local time). The countdown updates
itself automatically — no other code needs to change.

---

## How to replace the letter

Open `script.js` and find the `letterPlaceholder` constant:

```js
const letterPlaceholder =
  "Dear " + herName + ",\n\n" +
  "This is just a placeholder for now...";
```

Replace the whole string with your real letter. Use `"\n\n"` inside the
string wherever you want a paragraph break — the typewriter effect and the
paper card both respect line breaks automatically. The letter plays its
typewriter animation the first time someone scrolls it into view, not on
page load, so it feels intentional rather than automatic.

---

## How to add more smile messages

Open `script.js` and find the `smileMessages` array:

```js
const smileMessages = [
  "You're my favorite notification.",
  "Drink some water.",
  // ...
];
```

Just add more strings to the array (keep them wholesome — no pickup lines,
per the original brief). The "Need a Smile?" button always picks a random
message and avoids repeating the same one twice in a row.

---

## How to change the YouTube song URL

Open `script.js` and find:

```js
const youtubeSongUrl = "https://www.youtube.com/watch?v=nSDgHBxUbVQ";
```

Replace it with any YouTube URL. The "Listen on YouTube" button always opens
this link in a new tab — no audio is embedded or hosted on the page itself,
by design.

If you also change the song, update the displayed title/artist in
`index.html` inside the `<section id="music">` block:

```html
<p class="album-card__song">Photograph</p>
<p class="album-card__artist">by Ed Sheeran</p>
```

---

## How to add new sections later

The site is built so new sections follow one consistent, three-part pattern.
To add a section (e.g. a "memory gallery" or "mood tracker"):

1. **HTML** — add a new `<section class="section your-section fade-in" id="your-section">`
   inside `<main class="page">` in `index.html`. The `fade-in` class gives it
   the scroll-reveal animation automatically — no extra JS wiring needed for
   that part.
2. **CSS** — add a matching block in `style.css` (there's already a clear
   section-by-section structure with big comment headers — drop your new
   block in near the bottom, above the background-decoration and responsive
   sections).
3. **JavaScript** — if the section needs behavior, write a new
   `initYourSection()` function in `script.js` following the pattern of the
   existing `init*` functions (grab elements by id, guard against them not
   existing, attach listeners), then call it once inside the
   `DOMContentLoaded` listener at the bottom of the file.

This keeps every feature self-contained: one function per feature, one
listener registration at the bottom, nothing shared or entangled.

### Ideas for future features (from the original concept)

- Daily letters (a new letter unlocked once per day)
- A memory gallery (photo grid with captions)
- A mood tracker (simple daily check-in, stored in `localStorage`)
- Shared photos
- Small mini-games
- Turning this into an installable PWA (add a manifest + service worker)

Each of these fits the same pattern above: a `fade-in` section in the HTML,
matching styles in the CSS, and one `init*` function in the JS.

---

## Notes on accessibility & motion

- Every interactive element is a real `<button>` or `<a>`, reachable and
  operable by keyboard alone.
- The secret button and modal both support keyboard use (`Escape` closes the
  modal, focus returns to the button that opened it).
- All animations respect `prefers-reduced-motion`: if a visitor has that
  setting enabled, the typewriter, floating background decorations, and
  progress-bar animations play instantly instead of animating.

# Dear, You ❤️
## Project Overview

Build a single-page web application as a thoughtful gift for my long-distance talking stage.

This should not feel like a commercial website. It should feel warm, personal, cozy, cute, and handcrafted.

The website is intentionally built using only:

- HTML
- CSS
- Vanilla JavaScript

No frameworks.

The code should be clean, well-commented, and organized so I can easily add new features later.

---

# Design Style

Overall feeling:

- Soft
- Cute
- Cozy
- Minimal
- Romantic without being over-the-top
- Calm

Inspired by:

- handwritten letters
- warm evenings
- cozy coffee shops
- soft pastel colors
- subtle animations

Color palette should use:

- cream
- warm white
- blush pink
- light peach
- soft lavender
- muted brown text

Avoid flashy colors.

---

# Fonts

Use Google Fonts.

Suggested:

Headings:
- Caveat
or
- Patrick Hand

Body:
- Poppins
or
- Nunito

---

# General Layout

The page should be vertically scrollable.

Maximum width around 900px.

Everything centered.

Sections should have plenty of spacing.

Each section should appear with fade-in animations while scrolling.

---

# Landing Section

Display:

Hello, [Her Name].

You made it.

I know work can be exhausting sometimes.

So instead of sending another text...

I made you a tiny place on the internet.

Take your time.

Everything here was made for you.

Large button:

💌 Open My Letter

When clicked, smoothly scroll to the letter section.

---

# Letter Section

Create a beautiful paper/card.

The text should appear using a typewriter animation.

Use placeholder text.

I will replace it later.

Do NOT hardcode my personal letter.

The paper should have:

- rounded corners
- subtle shadow
- handwritten title

---

# Music Section

Title:

Our Song

Display:

Photograph
by Ed Sheeran

IMPORTANT:

Do NOT illegally embed copyrighted audio.

Instead provide a button that opens the official YouTube version in a new tab.

Include a nice music card with album-style styling.

---

# Countdown Section

Title:

✨ Next Chapter

Live countdown timer.

Display:

Days

Hours

Minutes

Seconds

The target date should be configurable inside JavaScript.

Example:

const reunionDate = new Date("2026-12-25T12:00:00");

When countdown reaches zero display:

Today's the day ❤️

Below countdown display:

Every second is one second closer.

---

# Smile Generator

Section title:

Need a Smile?

Large button.

Each click randomly shows one message.

Create an array of at least 40 cute messages.

Examples:

You're my favorite notification.

Drink some water.

Production survived because of engineers like you.

You're stronger than today's bugs.

I hope today was kinder than production.

I believe in you.

Messages should be wholesome.

No cheesy pickup lines.

---

# Developer Recovery

Create a fake terminal.

Example:

$ system-status

Energy
██░░░░░░░░

Stress
██████████

Coffee
██████░░░░

Recommendation

sudo take-a-break

Button:

Run Recovery

When clicked animate fake terminal output.

Example:

Installing hugs...

██████

Downloading smiles...

██████████

Done.

Mood increased +12

---

# Secret Section

Very tiny button.

Almost hidden.

Maybe:

?

When clicked show a cute modal saying:

You found the secret.

I knew you'd click everything.

❤️

---

# Footer

Display:

Made with

HTML
CSS
JavaScript

and quite a lot of thinking about you.

---

# Easter Eggs

Console message:

If DevTools is opened and someone checks the console, display:

Hey.

I knew you'd inspect the code.

That's one of the reasons I like you.

❤️

Optional:

Konami code triggers:

Developer Mode Enabled ❤️

---

# Animations

Use only CSS and JavaScript.

Include:

- fade in
- floating hearts in background
- button hover effects
- smooth scrolling
- typewriter animation
- countdown updates every second
- modal animation

Animations should be subtle.

---

# Responsiveness

Must work perfectly on:

Desktop

Tablet

Mobile

Use responsive CSS.

---

# Accessibility

Use semantic HTML.

Proper button elements.

Keyboard navigation.

ARIA labels where appropriate.

---

# Folder Structure

/
│
├── index.html
├── style.css
├── script.js
├── assets/
│   ├── icons/
│   ├── images/
│   └── fonts/
└── README.md

---

# Code Quality

Separate CSS and JavaScript.

Avoid inline styles.

Avoid inline JavaScript.

Comment major sections.

Readable variable names.

No duplicated code.

---

# Future Expandability

Organize the JavaScript so future features can be easily added:

- daily letters
- memory gallery
- mood tracker
- shared photos
- mini games
- installable PWA

---

# Final Goal

When she opens the website after work, it should make her smile within the first 30 seconds.

It should feel like someone spent time making something specifically for her rather than simply downloading a template.
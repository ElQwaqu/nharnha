/* ==========================================================================
   Dear, You ❤️ — Script
   Organized into small, self-contained functions grouped by feature.
   Each init function wires up one section; add new features by writing a
   new init function below and calling it from the DOMContentLoaded listener
   at the bottom of this file. See README.md for the customization guide.
   ========================================================================== */

/* ------------------------------ Config ---------------------------------- */
/* Edit these values to personalize the site. See README.md for details. */

const herName = "Nhanha";

// Countdown target. Format: new Date("YYYY-MM-DDTHH:MM:SS")
const reunionDate = new Date("2027-09-30T00:00:00");

// Official YouTube video for "Photograph" by Ed Sheeran.
const youtubeSongUrl = "https://www.youtube.com/watch?v=nSDgHBxUbVQ";

// Placeholder letter text — replace with the real letter whenever you're ready.
const letterPlaceholder =
  "Dear " +
  herName +
  ",\n\n" +
  "I know work can be really exhausting sometimes, especially when you've spent the whole day solving problems and staring at a screen.\n"+
  "So instead of sending another \"How was your day?\" text, I thought I'd make you a tiny place on the internet that you can come back to whenever you need a little smile.\n"+
  "There's nothing special here just a few little things I made with you in mind.\n"+
  "I hope this reminds you to take a break, drink some water, and be proud of yourself. I know how hard you work, and I hope you never forget that you're doing better than you think.\n"+
  "Thank you for making my days a little brighter, even from far away.\n"+
  "I can't wait for the day we don't have to count down the days anymore.\n"+
  "Until then, I hope this little website can make at least one of your days a little better.\n"+
  "Take care of yourself, okay? ❤️";
  
// At least 40 wholesome smile messages. Add more anytime — see README.md.
const smileMessages = [
  "You're my favorite notification.",
  "Drink some water.",
  "Production survived because of engineers like you.",
  "You're stronger than today's bugs.",
  "I hope today was kinder than production.",
  "I believe in you.",
  "You make ordinary days feel a little softer.",
  "Take a deep breath. You've got this.",
  "Your hard work does not go unnoticed.",
  "You are allowed to rest without earning it first.",
  "Somewhere, someone is proud of you. That's me.",
  "You handled that better than you think you did.",
  "Your effort today mattered, even the invisible parts.",
  "You're doing great, even on the slow days.",
  "Remember to stretch. Your future self says thanks.",
  "You bring good energy into every room you enter.",
  "It's okay to close the laptop and just breathe.",
  "You are more capable than your doubts admit.",
  "Somebody out there thinks you're wonderful. Still me.",
  "You've survived 100% of your hard days so far.",
  "Small progress is still progress.",
  "You are not behind. You are exactly on your own timeline.",
  "Your kindness quietly makes things better for others.",
  "Today counts, even if it felt ordinary.",
  "You deserve softness, especially from yourself.",
  "Your patience today did not go to waste.",
  "You are someone worth rooting for.",
  "The world is a little brighter with you in it.",
  "You don't have to be perfect to be proud of yourself.",
  "That thing you're worried about? You'll handle it.",
  "You made it through today. That's enough.",
  "Your curiosity is one of your best qualities.",
  "Somewhere, a plant is growing because you watered it. Keep going.",
  "You're allowed to be a beginner at new things.",
  "Your presence makes hard days easier for people around you.",
  "You're not just surviving — you're growing.",
  "Even tired, you still showed up. That matters.",
  "Your work today mattered more than the metrics show.",
  "You're the kind of person people feel safe around.",
  "You're doing better than the voice in your head says.",
  "Go stretch your legs for five minutes. You've earned it.",
  "Your laugh is worth more than you think.",
  "You are loved on your best days and your worst ones.",
];

/* ------------------------- Smooth Scroll (CTA) --------------------------- */

function initSmoothScrollButtons() {
  const openLetterBtn = document.getElementById("open-letter-btn");
  if (!openLetterBtn) return;

  openLetterBtn.addEventListener("click", () => {
    const target = document.getElementById("letter");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

/* ------------------------------ Her Name ---------------------------------- */

function applyHerName() {
  document.querySelectorAll(".her-name").forEach((el) => {
    el.textContent = herName;
  });
}

/* -------------------------------- Music ----------------------------------- */

function applyYoutubeLink() {
  const link = document.getElementById("youtube-link");
  if (link) {
    link.href = youtubeSongUrl;
  }
}

/* ----------------------------- Typewriter ---------------------------------- */

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

/**
 * Types `text` into `el` one character at a time using recursive setTimeout,
 * with a slightly randomized delay per character for a natural feel.
 */
function typewriterEffect(el, text, baseSpeed = 32) {
  if (prefersReducedMotion) {
    el.textContent = text;
    return;
  }

  el.textContent = "";
  el.classList.add("is-typing");

  let index = 0;
  const typeNextChar = () => {
    el.textContent = text.slice(0, index + 1);
    index += 1;

    if (index >= text.length) {
      el.classList.remove("is-typing");
      return;
    }

    const jitter = Math.random() * 25;
    setTimeout(typeNextChar, baseSpeed + jitter);
  };

  typeNextChar();
}

/**
 * Plays the letter typewriter once, the first time the letter section
 * scrolls into view (rather than immediately on page load).
 */
function initLetterTypewriter() {
  const letterSection = document.getElementById("letter");
  const letterTextEl = document.getElementById("letter-text");
  if (!letterSection || !letterTextEl) return;

  let hasPlayed = false;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasPlayed) {
          hasPlayed = true;
          typewriterEffect(letterTextEl, letterPlaceholder);
          observer.unobserve(letterSection);
        }
      });
    },
    { threshold: 0.4 }
  );

  observer.observe(letterSection);
}

/* ------------------------------- Countdown ---------------------------------- */

function formatUnit(value) {
  return String(value).padStart(2, "0");
}

function updateCountdown() {
  const daysEl = document.getElementById("countdown-days");
  const hoursEl = document.getElementById("countdown-hours");
  const minutesEl = document.getElementById("countdown-minutes");
  const secondsEl = document.getElementById("countdown-seconds");
  const messageEl = document.getElementById("countdown-message");

  const diff = reunionDate.getTime() - Date.now();

  if (diff <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    messageEl.textContent = "Today's the day ❤️";
    return false; // signal: stop the interval
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  daysEl.textContent = formatUnit(days);
  hoursEl.textContent = formatUnit(hours);
  minutesEl.textContent = formatUnit(minutes);
  secondsEl.textContent = formatUnit(seconds);

  return true; // keep ticking
}

function initCountdown() {
  const grid = document.getElementById("countdown-grid");
  if (!grid) return;

  const stillCounting = updateCountdown();
  if (!stillCounting) return;

  const intervalId = setInterval(() => {
    const keepGoing = updateCountdown();
    if (!keepGoing) {
      clearInterval(intervalId);
    }
  }, 1000);
}

/* ---------------------------- Smile Generator -------------------------------- */

function initSmileGenerator() {
  const button = document.getElementById("smile-btn");
  const messageEl = document.getElementById("smile-message");
  if (!button || !messageEl) return;

  let lastIndex = -1;

  button.addEventListener("click", () => {
    let index = Math.floor(Math.random() * smileMessages.length);
    // Avoid showing the exact same message twice in a row when possible.
    if (smileMessages.length > 1) {
      while (index === lastIndex) {
        index = Math.floor(Math.random() * smileMessages.length);
      }
    }
    lastIndex = index;

    messageEl.classList.remove("is-visible");
    // Force reflow so the pop-in transition restarts on repeat clicks.
    void messageEl.offsetWidth;
    messageEl.textContent = smileMessages[index];
    messageEl.classList.add("is-visible");
  });
}

/* ------------------------- Developer Recovery Terminal ------------------------ */

/**
 * Renders a text progress bar of the given width using block characters,
 * animated smoothly via requestAnimationFrame so it stays at 60fps.
 */
function animateProgressBar(onFrame, durationMs, onDone) {
  const totalBlocks = 10;
  let startTime = null;

  function frame(timestamp) {
    if (startTime === null) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / durationMs, 1);
    const filled = Math.round(progress * totalBlocks);

    onFrame(filled, totalBlocks);

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else if (onDone) {
      onDone();
    }
  }

  if (prefersReducedMotion) {
    onFrame(totalBlocks, totalBlocks);
    if (onDone) onDone();
    return;
  }

  requestAnimationFrame(frame);
}

function renderBar(filled, total) {
  return "[" + "█".repeat(filled) + "░".repeat(total - filled) + "]";
}

function initRecoveryTerminal() {
  const button = document.getElementById("recovery-btn");
  const body = document.getElementById("terminal-body");
  if (!button || !body) return;

  const recoverySteps = [
    { label: "Installing hugs...", duration: 700 },
    { label: "Downloading smiles...", duration: 900 },
  ];

  let isRunning = false;

  function appendLine(text) {
    body.textContent += "\n" + text;
    body.scrollTop = body.scrollHeight;
  }

  function runStep(stepIndex) {
    if (stepIndex >= recoverySteps.length) {
      appendLine("Done.");
      appendLine("Mood increased +12");
      isRunning = false;
      button.disabled = false;
      return;
    }

    const step = recoverySteps[stepIndex];
    appendLine(step.label);

    // Placeholder line for the bar; we'll rewrite the terminal's last line as it fills.
    const barLineIndex = body.textContent.length;
    body.textContent += "\n" + renderBar(0, 10);

    animateProgressBar(
      (filled, total) => {
        const lines = body.textContent.split("\n");
        lines[lines.length - 1] = renderBar(filled, total);
        body.textContent = lines.join("\n");
        body.scrollTop = body.scrollHeight;
      },
      step.duration,
      () => runStep(stepIndex + 1)
    );
  }

  button.addEventListener("click", () => {
    if (isRunning) return;
    isRunning = true;
    button.disabled = true;
    body.textContent += "\n\n$ run-recovery";
    runStep(0);
  });
}

/* ------------------------------- Secret Modal --------------------------------- */

function initSecretModal() {
  const secretBtn = document.getElementById("secret-btn");
  const overlay = document.getElementById("secret-modal");
  const closeBtn = document.getElementById("secret-modal-close");
  if (!secretBtn || !overlay || !closeBtn) return;

  let lastFocusedEl = null;

  function openModal() {
    lastFocusedEl = document.activeElement;
    overlay.hidden = false;
    // Force reflow so the CSS transition plays.
    void overlay.offsetWidth;
    overlay.classList.add("is-open");
    closeBtn.focus();
    document.addEventListener("keydown", handleKeydown);
  }

  function closeModal() {
    overlay.classList.remove("is-open");
    document.removeEventListener("keydown", handleKeydown);
    setTimeout(() => {
      overlay.hidden = true;
      if (lastFocusedEl) lastFocusedEl.focus();
    }, 300);
  }

  function handleKeydown(event) {
    if (event.key === "Escape") {
      closeModal();
    }
  }

  secretBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal();
  });
}

/* ---------------------------- Scroll Reveal (IO) ------------------------------- */

function initScrollReveal() {
  const revealTargets = document.querySelectorAll(".fade-in");
  if (!revealTargets.length) return;

  if (prefersReducedMotion) {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealTargets.forEach((el) => observer.observe(el));
}

/* ------------------------------ Console Easter Egg ----------------------------- */

function printConsoleEasterEgg() {
  console.log(
    "%cHey.\nI knew you'd inspect the code.\nThat's one of the reasons I like you. ❤️",
    "font-size: 14px; color: #eeb8c1; font-family: monospace; line-height: 1.6;"
  );
}

/* -------------------------------- Konami Code ----------------------------------- */

function initKonamiCode() {
  const KONAMI_SEQUENCE = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
  ];
  const toast = document.getElementById("konami-toast");
  if (!toast) return;

  let position = 0;
  let hideTimeoutId = null;

  document.addEventListener("keydown", (event) => {
    const expectedKey = KONAMI_SEQUENCE[position];
    const pressedKey = event.key.length === 1 ? event.key.toLowerCase() : event.key;

    if (pressedKey === expectedKey) {
      position += 1;
      if (position === KONAMI_SEQUENCE.length) {
        position = 0;
        showKonamiToast();
      }
    } else {
      position = pressedKey === KONAMI_SEQUENCE[0] ? 1 : 0;
    }
  });

  function showKonamiToast() {
    toast.hidden = false;
    void toast.offsetWidth;
    toast.classList.add("is-visible");

    if (hideTimeoutId) clearTimeout(hideTimeoutId);
    hideTimeoutId = setTimeout(() => {
      toast.classList.remove("is-visible");
      setTimeout(() => {
        toast.hidden = true;
      }, 400);
    }, 3000);
  }
}

/* ---------------------------------- Init ----------------------------------------- */

document.addEventListener("DOMContentLoaded", () => {
  applyHerName();
  applyYoutubeLink();
  initSmoothScrollButtons();
  initLetterTypewriter();
  initCountdown();
  initSmileGenerator();
  initRecoveryTerminal();
  initSecretModal();
  initScrollReveal();
  printConsoleEasterEgg();
  initKonamiCode();
});

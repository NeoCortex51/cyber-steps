"use strict";

/* =========================================================
   Cyber Steps: a gentle, self-paced cybersecurity course.
   All progress stays in this browser (localStorage).
   ========================================================= */

const STORAGE_KEY = "cybersteps-v1";

/* ---------- Course content ---------- */

const LESSONS = [
  {
    id: "passwords",
    shortTitle: "Passwords",
    title: "Strong passwords and passphrases",
    intro:
      "Passwords protect almost everything you do online. This lesson is about making them hard to guess and easy for you to remember.",
    sections: [
      {
        heading: "A password is a key",
        text: "Your password is the key to your accounts: email, bank, social media. If a stranger gets a copy of the key, they can walk right in. So we want keys that are hard to copy, and a different key for every door."
      },
      {
        heading: "Long beats complicated",
        text: "A short password like P@ssw0rd! looks tricky, but computers try millions of combinations per second. A long passphrase made of a few unrelated words is much harder to guess, and easier for you to remember.",
        example: "Example: purple-tiger-happy-cloud (please don't use this exact one!)"
      },
      {
        heading: "One password per account",
        text: "If you reuse a password and one website gets hacked, criminals try the same password on your email and bank. That trick is called credential stuffing. Unique passwords stop it."
      },
      {
        heading: "Let a password manager help",
        text: "A password manager is an app that creates and remembers long, unique passwords for you. You only need to remember one strong master passphrase. Your browser can do this too."
      }
    ],
    activity: { type: "password", title: "Check a password's strength" },
    quiz: [
      {
        id: "pw1",
        prompt: "Which of these is usually the strongest password?",
        options: [
          { text: "Summer2024!", why: "Season plus year patterns are some of the first things attackers try." },
          { text: "k9#Lm2", why: "It has variety, but it is very short. Length matters a lot." },
          { text: "purple-tiger-happy-cloud", correct: true, why: "It is long, made of unrelated words, and still easy to remember." }
        ]
      },
      {
        id: "pw2",
        prompt: "Why is reusing the same password everywhere risky?",
        options: [
          { text: "If one website is breached, attackers try that password on your other accounts.", correct: true, why: "Exactly. One leak can turn into many hacked accounts." },
          { text: "Websites run slower when passwords repeat.", why: "Speed is not the issue here. The danger is the domino effect of a leak." },
          { text: "It is harder to type.", why: "It is convenient, but that convenience is exactly what makes it dangerous." }
        ]
      },
      {
        id: "pw3",
        prompt: "How does a password manager help?",
        options: [
          { text: "It creates and remembers long, unique passwords for each account.", correct: true, why: "Yes. You only need to remember your master passphrase." },
          { text: "It shares your passwords with your friends.", why: "No. It keeps them private, locked behind your master passphrase." },
          { text: "It means you never need to think about security again.", why: "It helps a lot, but you still need a strong master passphrase and a protected email account." }
        ]
      }
    ]
  },
  {
    id: "phishing",
    shortTitle: "Phishing",
    title: "Spotting phishing messages",
    intro:
      "Phishing is a fake message that pretends to be real. Learn the clues, then practice on a pretend email.",
    sections: [
      {
        heading: "Phishing is a fake message",
        text: "Phishing is when someone pretends to be a company, a bank, or even a friend to trick you into giving away information or money. It usually arrives by email, text message, or a phone call."
      },
      {
        heading: "Common clues",
        text: "Watch for a sender address that doesn't match the real company, a scary deadline, a generic greeting like 'Dear Customer', a link that leads somewhere unexpected, or a request for your password or codes. One clue alone isn't proof, but a few together are a strong warning."
      },
      {
        heading: "Slow down and check another way",
        text: "When a message pushes you to act fast, stop. Don't use its link. Open the company's official app, or type their address yourself. If you're unsure, ask someone you trust."
      }
    ],
    activity: { type: "phishing", title: "Find the clues in this email" },
    quiz: [
      {
        id: "ph1",
        prompt: "An email says your bank account will be closed in one hour unless you log in through a link. What is the best first step?",
        options: [
          { text: "Click the link quickly so nothing is lost.", why: "That link may go to a fake login page. Urgency is exactly what the sender wants you to feel." },
          { text: "Open your bank's official app or type their address yourself, then check.", correct: true, why: "Yes. Going there yourself means you know the website is real." },
          { text: "Reply asking the sender if it's real.", why: "The sender may be the attacker. Check through a channel you already trust." }
        ]
      },
      {
        id: "ph2",
        prompt: "Which of these is a classic phishing clue?",
        options: [
          { text: "The message has a company logo.", why: "Logos are easy to copy, so they prove nothing." },
          { text: "The sender's address is slightly misspelled, and the message says 'act now'.", correct: true, why: "Right. A strange address plus pressure to act quickly is a common pair." },
          { text: "The message is short.", why: "Scammers write both short and long messages. Look for a combination of clues." }
        ]
      },
      {
        id: "ph3",
        prompt: "What should you never share in an email or text reply?",
        options: [
          { text: "Your favorite color", why: "Harmless, though scammers do collect small details to guess passwords." },
          { text: "Your password, login codes, or card number", correct: true, why: "Exactly. Real companies never ask for these by email or text." },
          { text: "A link to a public article", why: "That's fine. The risky things are secrets and personal codes." }
        ]
      }
    ]
  },
  {
    id: "malware",
    shortTitle: "Malware",
    title: "Malware and safer downloads",
    intro:
      "Malware is software made to harm you. You don't need to be a technician to avoid most of it: a few habits go a long way.",
    sections: [
      {
        heading: "What is malware?",
        text: "Malware is software made to harm you or your device: stealing files, spying on you, or locking your computer until you pay (that last one is called ransomware). It often sneaks in attached to something you want."
      },
      {
        heading: "How it gets in",
        text: "Common routes: email attachments, fake download buttons, cracked software, random USB sticks, and pop-ups that look like scary warnings."
      },
      {
        heading: "Safer habits",
        text: "Download from official stores or the maker's website. Keep updates on. Don't open attachments you didn't expect, even from friends, because their account may be hacked. Close scary pop-ups with the X or your browser's close button, not the pop-up's own button."
      },
      {
        heading: "If something goes wrong",
        text: "Disconnect from the internet, tell someone who can help, run your built-in security scanner, and change important passwords from a different, clean device. Act calmly. It happens to careful people too."
      }
    ],
    activity: { type: "downloads", title: "Open it or leave it?" },
    quiz: [
      {
        id: "mw1",
        prompt: "A pop-up shouts: 'Your computer is infected! Download our cleaner NOW!' What is the safest move?",
        options: [
          { text: "Download the cleaner and run it.", why: "The pop-up itself may be the infection. Fake warnings are a classic trick." },
          { text: "Close the pop-up and use your computer's own security tool.", correct: true, why: "Yes. Trust the tool that is already on your device, not a random pop-up." },
          { text: "Give the pop-up your email to get support.", why: "That shares your details with whoever made it." }
        ]
      },
      {
        id: "mw2",
        prompt: "You get an unexpected email with the attachment 'invoice.pdf.exe'. Why is it suspicious?",
        options: [
          { text: "The .exe ending means it is a program that can run, even though it pretends to be a PDF.", correct: true, why: "Exactly. The real ending is .exe. The 'invoice.pdf' part is just a costume." },
          { text: "Because PDFs are always dangerous.", why: "PDFs can carry risks, but the real red flag here is the hidden program ending in .exe." },
          { text: "Because invoices never arrive by email.", why: "They do. The unexpected attachment and the double ending are the clues." }
        ]
      },
      {
        id: "mw3",
        prompt: "You think you just clicked something dangerous. What is a sensible first step?",
        options: [
          { text: "Keep clicking around to see what happened.", why: "That may make it worse." },
          { text: "Disconnect from the internet and ask someone knowledgeable for help.", correct: true, why: "Yes. Cutting the connection limits what the software can do, and help makes the next steps safer." },
          { text: "Post your password online and ask if it's okay.", why: "Never. That hands your account to strangers." }
        ]
      }
    ]
  },
  {
    id: "browsing",
    shortTitle: "Web & Wi-Fi",
    title: "Safer browsing and Wi-Fi",
    intro:
      "Not everything on the internet is what it looks like. Two simple habits help: read the address, and be careful with unknown Wi-Fi.",
    sections: [
      {
        heading: "The address tells the truth",
        text: "The address bar is your best clue. Read the part right before the first single slash, from right to left. In https://login.yourbank.example/secure, the real domain is yourbank.example. Words to the left of it can be chosen by anyone.",
        example: "https://yourbank.example.evil-site.example/login is NOT your bank. The real domain is evil-site.example."
      },
      {
        heading: "What the padlock means",
        text: "The padlock means your connection is encrypted. It does not mean the website is honest. Scam sites can have padlocks too. Encryption is like a sealed envelope: it hides the letter, but not who wrote it."
      },
      {
        heading: "Wi-Fi and privacy",
        text: "Public Wi-Fi is convenient but can be watched. Avoid logging into banks or email on it, or use your phone's hotspot. Turn off 'auto-connect' to networks you don't know."
      },
      {
        heading: "Think before you type",
        text: "Before typing a password, glance at the address. If anything feels off, stop and go to the site yourself."
      }
    ],
    activity: { type: "urls", title: "Which address is safer?" },
    quiz: [
      {
        id: "br1",
        prompt: "Which address is the safest place to enter your bank password?",
        options: [
          { text: "https://www.yourbank.example/login, typed by you", correct: true, why: "Right. The real domain is yourbank.example, and you got there yourself." },
          { text: "http://yourbank-login-secure.example/verify, from an email", why: "The real domain is yourbank-login-secure.example. The familiar words are just decoration, and http is not encrypted." },
          { text: "A page a stranger sent you in a chat", why: "Anyone can send you a look-alike page. Go there yourself instead." }
        ]
      },
      {
        id: "br2",
        prompt: "The padlock icon means...",
        options: [
          { text: "The site is honest and checked by experts.", why: "No. The padlock is not a trust badge." },
          { text: "Your connection to the site is encrypted.", correct: true, why: "Yes. It protects the trip, not the destination's honesty." },
          { text: "The site cannot contain malware.", why: "Encryption hides the connection, not the content." }
        ]
      },
      {
        id: "br3",
        prompt: "You must check email while using public café Wi-Fi. What helps most?",
        options: [
          { text: "Ignore the risk and log in anyway.", why: "Convenient, but risky on a network you don't know." },
          { text: "Use your phone's mobile hotspot instead.", correct: true, why: "Yes. Your own connection is much more trustworthy than unknown Wi-Fi." },
          { text: "Turn your screen brightness down.", why: "That only stops people looking over your shoulder, not network snooping." }
        ]
      }
    ]
  },
  {
    id: "social",
    shortTitle: "People tricks",
    title: "Social engineering: when the target is you",
    intro:
      "Sometimes the attack isn't on the computer. It's a person pretending to be helpful, official, or friendly. The defense is a pause and a second check.",
    sections: [
      {
        heading: "Hacking people, not computers",
        text: "Social engineering means manipulating people: pretending to be a boss, a helper, or a friend to get you to do something. It often feels urgent, flattering, or a little scary."
      },
      {
        heading: "Common tricks",
        text: "Watch for authority ('I'm from IT'), urgency ('right now'), fear ('your account is gone'), kindness ('I'll help you'), and secrecy ('don't tell anyone')."
      },
      {
        heading: "Pause. Verify. Then act.",
        text: "Say you'll check and call back on a number you find yourself. Never share one-time codes. Real helpers are happy to wait while you verify."
      }
    ],
    activity: { type: "social", title: "What would you do?" },
    quiz: [
      {
        id: "se1",
        prompt: "A caller says he is from IT and needs your password to 'fix your computer'.",
        options: [
          { text: "Give it, since he called you.", why: "Anyone can claim to be IT. Real IT never needs your password." },
          { text: "Hang up, then call IT using your workplace's official number.", correct: true, why: "Yes. You verify through a channel you found yourself." },
          { text: "Send it by email instead.", why: "Email isn't safer; it's the same secret in a different envelope." }
        ]
      },
      {
        id: "se2",
        prompt: "A message from 'your boss' asks for gift cards and says 'don't tell anyone'.",
        options: [
          { text: "Buy them quickly to look helpful.", why: "This is a very common scam. Secrecy and urgency are the giveaway." },
          { text: "Verify in person or by a known phone number before doing anything.", correct: true, why: "Exactly. Check through a channel the attacker doesn't control." },
          { text: "Ask for the request in writing from the same account.", why: "The account may be fake or hacked. Verify somewhere else." }
        ]
      },
      {
        id: "se3",
        prompt: "Why is 'don't tell anyone' a red flag?",
        options: [
          { text: "Because honest requests rarely demand secrecy.", correct: true, why: "Right. Secrecy keeps you from checking with someone who might spot the scam." },
          { text: "Because it is polite.", why: "It is the opposite: it isolates you from help." },
          { text: "Because it means the person is shy.", why: "Scammers use it on purpose to keep you quiet." }
        ]
      }
    ]
  },
  {
    id: "safety-net",
    shortTitle: "2FA & backups",
    title: "Two-factor authentication and backups",
    intro:
      "Two simple safety nets: a second lock on your accounts, and extra copies of the files you can't lose.",
    sections: [
      {
        heading: "Two locks are better",
        text: "Two-factor authentication (2FA) asks for a second proof besides your password: a code from an app, a passkey, or a security key. Even if someone steals your password, they still can't get in."
      },
      {
        heading: "Save your recovery codes",
        text: "When you turn on 2FA, you get backup codes. Store them somewhere safe and offline, like a password manager or a printed paper in a locked drawer."
      },
      {
        heading: "Backups: your safety net",
        text: "A backup is an extra copy of your important files. A simple rule: one copy on your device, one on an external drive, and one somewhere else (cloud or another location). And test that you can actually restore it!"
      }
    ],
    activity: { type: "plan", title: "Build your small safety plan" },
    quiz: [
      {
        id: "tb1",
        prompt: "What is two-factor authentication?",
        options: [
          { text: "Using two passwords.", why: "Not quite. It is a second, different kind of proof." },
          { text: "A second proof, like a code or passkey, in addition to your password.", correct: true, why: "Yes. Something you know plus something you have." },
          { text: "Logging in from two devices.", why: "That is just two logins, not 2FA." }
        ]
      },
      {
        id: "tb2",
        prompt: "Where should a copy of your important files live?",
        options: [
          { text: "Only on the same laptop.", why: "If it is stolen or breaks, both copies vanish." },
          { text: "In at least two separate places, like an external drive and a cloud account.", correct: true, why: "Yes. Separate places survive accidents." },
          { text: "In an email draft to yourself.", why: "It is a start, but if your email gets hacked, it goes too. Use proper backups." }
        ]
      },
      {
        id: "tb3",
        prompt: "Someone knows your password. How does 2FA help?",
        options: [
          { text: "It doesn't; the password is enough.", why: "Incorrect. That is exactly when 2FA shines." },
          { text: "They still need the second factor, like a code from your app.", correct: true, why: "Right. The stolen password alone stops working." },
          { text: "It automatically changes your password.", why: "Some services warn you, but the protection is the extra step." }
        ]
      }
    ]
  }
];

/* ---------- Saved state ---------- */

function defaultState() {
  return { completed: {}, solved: {}, plan: {}, name: "", textSize: 0, contrast: false };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return Object.assign(defaultState(), JSON.parse(raw));
  } catch (_) { /* private mode or broken data: start fresh */ }
  return defaultState();
}

function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) { /* ignore */ }
}

let state = loadState();
let currentLesson = null;
let speakingBtn = null;

/* ---------- Small helpers ---------- */

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}

function lessonIndex(id) {
  return LESSONS.findIndex((l) => l.id === id);
}

function completedCount() {
  return LESSONS.filter((l) => state.completed[l.id]).length;
}

function allLessonsDone() {
  return completedCount() === LESSONS.length;
}

/* ---------- Rendering: navigation & progress ---------- */

function renderNav() {
  const nav = document.getElementById("lessonNav");
  if (!nav) return;
  nav.innerHTML = LESSONS.map((lesson, i) => {
    const done = !!state.completed[lesson.id];
    const active = currentLesson === lesson.id;
    return `
      <button type="button" class="nav-chip${active ? " is-active" : ""}" data-lesson="${lesson.id}"
        aria-label="Lesson ${i + 1}: ${escapeHtml(lesson.shortTitle)}${done ? " (finished)" : ""}"
        aria-current="${active ? "step" : "false"}">
        <span class="chip-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
        <span>${escapeHtml(lesson.shortTitle)}</span>
        ${done ? '<span class="chip-check" aria-hidden="true">✓</span>' : ""}
      </button>`;
  }).join("");

  nav.querySelectorAll("[data-lesson]").forEach((btn) => {
    btn.addEventListener("click", () => openLesson(btn.dataset.lesson));
  });
}

function renderProgress() {
  const done = completedCount();
  const total = LESSONS.length;
  const fill = document.getElementById("progressFill");
  const text = document.getElementById("progressText");
  const bar = document.getElementById("progressBar");
  if (fill) fill.style.width = `${Math.round((done / total) * 100)}%`;
  if (text) text.textContent = `${done} of ${total} lessons finished`;
  if (bar) bar.setAttribute("aria-valuenow", String(done));
  renderCertificate();
}

function renderCertificate() {
  const wrap = document.getElementById("certificate");
  if (!wrap) return;
  if (!allLessonsDone()) { wrap.innerHTML = ""; return; }

  const date = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  const name = state.name || "A curious learner";
  wrap.innerHTML = `
    <div class="certificate">
      <p class="eyebrow">Certificate of completion</p>
      <h2>Cyber Safety Explorer</h2>
      <p>This certifies that</p>
      <span class="print-name">${escapeHtml(name)}</span>
      <input class="text-input name-input" id="nameInput" type="text" maxlength="60"
        placeholder="Type your name here" aria-label="Your name for the certificate"
        value="${escapeHtml(state.name)}" autocomplete="off">
      <p>has completed all six lessons in Cyber Steps: passwords, phishing, malware, safe browsing, social engineering, and backups.</p>
      <p class="cert-date">${escapeHtml(date)}</p>
      <button class="btn" id="printBtn" type="button">Print certificate</button>
    </div>`;

  const input = wrap.querySelector("#nameInput");
  const printName = wrap.querySelector(".print-name");
  input.addEventListener("input", () => {
    state.name = input.value;
    saveState();
    printName.textContent = input.value.trim() || "A curious learner";
  });
  wrap.querySelector("#printBtn").addEventListener("click", () => window.print());
}

/* ---------- Rendering: a lesson ---------- */

function openLesson(id) {
  const lesson = LESSONS.find((l) => l.id === id);
  if (!lesson) return;
  currentLesson = id;
  stopSpeaking();
  renderNav();

  const view = document.getElementById("lessonView");
  const n = lessonIndex(id) + 1;
  const total = LESSONS.length;

  view.innerHTML = `
    <article class="lesson" aria-labelledby="lesson-title">
      <header class="lesson-head">
        <p class="eyebrow">Lesson ${n} of ${total}</p>
        <h2 id="lesson-title">${escapeHtml(lesson.title)}</h2>
        <p class="lesson-intro">${escapeHtml(lesson.intro)}</p>
        <button class="btn small ghost" id="readAloud" type="button">Read aloud</button>
      </header>

      <div class="concepts">
        ${lesson.sections.map((s) => `
          <section class="concept">
            <h3>${escapeHtml(s.heading)}</h3>
            <p>${escapeHtml(s.text)}</p>
            ${s.example ? `<p class="example">${escapeHtml(s.example)}</p>` : ""}
          </section>`).join("")}
      </div>

      <section class="activity" aria-labelledby="activity-title">
        <h3 id="activity-title">Practice: ${escapeHtml(lesson.activity.title)}</h3>
        <div id="activityBody"></div>
      </section>

      <section class="quiz" aria-labelledby="quiz-title">
        <h3 id="quiz-title">Check your understanding</h3>
        <p class="muted">Wrong answers explain themselves, and you can try again as often as you like.</p>
        <div id="quizBody"></div>
      </section>

      <div id="completion"></div>
    </article>`;

  mountActivity(lesson);
  renderQuiz(lesson);
  renderCompletion(lesson, false);
  bindReadAloud(lesson);

  view.focus({ preventScroll: true });
  view.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- Read aloud ---------- */

function stopSpeaking() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  if (speakingBtn) {
    speakingBtn.textContent = "Read aloud";
    speakingBtn.classList.remove("speaking");
    speakingBtn = null;
  }
}

function bindReadAloud(lesson) {
  const btn = document.getElementById("readAloud");
  if (!btn) return;
  if (!("speechSynthesis" in window)) { btn.hidden = true; return; }

  const text = [
    lesson.title + ".",
    lesson.intro,
    ...lesson.sections.map((s) => `${s.heading}. ${s.text}${s.example ? " " + s.example : ""}`)
  ].join(" ");

  btn.addEventListener("click", () => {
    const synth = window.speechSynthesis;
    if (speakingBtn === btn && (synth.speaking || synth.pending)) { stopSpeaking(); return; }
    stopSpeaking();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.onend = () => {
      btn.textContent = "Read aloud";
      btn.classList.remove("speaking");
      if (speakingBtn === btn) speakingBtn = null;
    };
    synth.speak(utterance);
    speakingBtn = btn;
    btn.textContent = "Stop reading";
    btn.classList.add("speaking");
  });
}

/* ---------- Quiz ---------- */

function renderQuiz(lesson) {
  const body = document.getElementById("quizBody");
  if (!body) return;

  body.innerHTML = lesson.quiz.map((q) => {
    const solved = !!state.solved[q.id];
    const correct = q.options.find((o) => o.correct);
    return `
      <div class="question${solved ? " is-solved" : ""}" data-qid="${q.id}">
        <p class="q-prompt">${escapeHtml(q.prompt)}</p>
        <div class="options">
          ${q.options.map((o, i) => `
            <button type="button" class="option${solved && o.correct ? " correct" : ""}"
              data-opt="${i}" ${solved ? "disabled" : ""}>${escapeHtml(o.text)}</button>`).join("")}
        </div>
        ${solved
          ? `<p class="feedback good">✓ ${escapeHtml(correct.why)}</p>`
          : '<p class="feedback" aria-live="polite"></p>'}
      </div>`;
  }).join("");

  body.addEventListener("click", (event) => {
    const btn = event.target.closest("button.option");
    if (!btn) return;
    const card = btn.closest(".question");
    const qid = card.dataset.qid;
    const question = lesson.quiz.find((q) => q.id === qid);
    if (!question || state.solved[qid]) return;

    const option = question.options[Number(btn.dataset.opt)];
    const feedback = card.querySelector(".feedback");

    if (option.correct) {
      state.solved[qid] = true;
      saveState();
      card.classList.add("is-solved");
      card.querySelectorAll(".option").forEach((b) => { b.disabled = true; });
      btn.classList.add("correct");
      feedback.className = "feedback good";
      feedback.textContent = "Yes. " + option.why;
      completeIfReady(lesson);
    } else {
      btn.classList.add("wrong");
      btn.disabled = true;
      feedback.className = "feedback hint";
      feedback.textContent = "Not quite. " + option.why + " Try another answer.";
    }
  });
}

function quizIsDone(lesson) {
  return lesson.quiz.every((q) => state.solved[q.id]);
}

function completeIfReady(lesson) {
  if (!quizIsDone(lesson)) return;
  const wasDone = !!state.completed[lesson.id];
  state.completed[lesson.id] = true;
  saveState();
  renderNav();
  renderProgress();
  renderCompletion(lesson, !wasDone);
}

function renderCompletion(lesson, justCompleted) {
  const mount = document.getElementById("completion");
  if (!mount) return;
  if (!state.completed[lesson.id]) { mount.innerHTML = ""; return; }

  const idx = lessonIndex(lesson.id);
  const next = LESSONS[idx + 1];
  mount.innerHTML = `
    <div class="done-card">
      <div>
        <h3>${justCompleted ? "Lesson complete" : "You finished this lesson before"}</h3>
        <p>${next ? `Next: ${escapeHtml(next.title)}` : "That was the last lesson. Your certificate is at the top of the page."}</p>
      </div>
      ${next
        ? `<button class="btn" id="nextLessonBtn" type="button">Next lesson</button>`
        : `<button class="btn" id="seeCertBtn" type="button">See certificate</button>`}
    </div>`;

  const btn = mount.querySelector("button");
  if (!btn) return;
  btn.addEventListener("click", () => {
    if (next) openLesson(next.id);
    else document.getElementById("certificate").scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

/* ---------- Activities ---------- */

function mountActivity(lesson) {
  const mount = document.getElementById("activityBody");
  if (!mount) return;
  switch (lesson.activity.type) {
    case "password": mountPasswordActivity(mount); break;
    case "phishing": mountPhishingActivity(mount); break;
    case "downloads": mountDownloadsActivity(mount); break;
    case "urls": mountUrlsActivity(mount); break;
    case "social": mountSocialActivity(mount); break;
    case "plan": mountPlanActivity(mount); break;
  }
}

/* --- Password strength --- */

function passwordScore(pw) {
  if (!pw) return { level: 0, classes: 0, words: 0, common: false };
  const classes = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^a-zA-Z0-9]/].filter((re) => re.test(pw)).length;
  const words = pw.trim().split(/[\s\-_.]+/).filter((w) => w.length >= 3).length;
  const common = /password|1234|qwerty|letmein|admin|welcome|summer|winter|spring|autumn|monkey|dragon|\b(19|20)\d{2}\b/i.test(pw);

  let level = 0;
  if (pw.length >= 8) level = 1;
  if (pw.length >= 12) level = 2;
  if (pw.length >= 16) level = 3;
  if (classes >= 2 && pw.length >= 12) level = Math.min(4, level + 1);
  if (words >= 3 && pw.length >= 16) level = Math.min(4, level + 1);
  if (common) level = Math.max(0, level - 2);
  return { level, classes, words, common };
}

function mountPasswordActivity(mount) {
  mount.innerHTML = `
    <div class="activity-box">
      <h4>Type a pretend password (or a real one, if you like)</h4>
      <p class="muted">This checker runs entirely on your device. Nothing is sent anywhere or saved.</p>
      <label class="field-label" for="pwInput">Password or passphrase</label>
      <input class="text-input" id="pwInput" type="text" autocomplete="off" spellcheck="false"
        placeholder="e.g. purple-tiger-happy-cloud">
      <p class="privacy-note">Tip: it is fine to experiment. Try a short one, then a long passphrase.</p>
      <div class="meter" aria-hidden="true"><div class="meter-fill" id="pwMeter" data-level="0"></div></div>
      <p class="meter-label" id="pwLabel" aria-live="polite">Waiting for you to type…</p>
      <div class="chip-row" id="pwChips"></div>
      <p class="hint-line" id="pwHint"></p>
    </div>`;

  const input = mount.querySelector("#pwInput");
  const meter = mount.querySelector("#pwMeter");
  const label = mount.querySelector("#pwLabel");
  const chips = mount.querySelector("#pwChips");
  const hint = mount.querySelector("#pwHint");
  const names = ["Very weak", "Weak", "Getting better", "Good", "Strong"];

  function update() {
    const pw = input.value;
    const { level, words, common } = passwordScore(pw);

    meter.style.width = pw ? `${Math.max(6, level * 25)}%` : "0%";
    meter.dataset.level = String(level);
    label.textContent = pw ? `${names[level]} (${pw.length} characters)` : "Waiting for you to type…";

    chips.innerHTML = [
      { text: "12+ characters", on: pw.length >= 12 },
      { text: "16+ characters", on: pw.length >= 16 },
      { text: "lowercase", on: /[a-z]/.test(pw) },
      { text: "UPPERCASE", on: /[A-Z]/.test(pw) },
      { text: "number", on: /[0-9]/.test(pw) },
      { text: "symbol", on: /[^a-zA-Z0-9]/.test(pw) },
      { text: "3+ words", on: words >= 3 }
    ].map((c) => `<span class="chip ${c.on ? "on" : "off"}">${c.on ? "✓" : "·"} ${c.text}</span>`).join("");

    hint.className = "hint-line";
    if (!pw) {
      hint.textContent = "";
    } else if (common) {
      hint.textContent = "Watch out: that contains a very common word or year pattern, which attackers try first.";
      hint.classList.add("warn");
    } else if (pw.length < 12) {
      hint.textContent = "Try making it longer. Length matters more than symbols.";
    } else if (words >= 3 && pw.length >= 16) {
      hint.textContent = "Nice. A long passphrase is strong and memorable. Just use a different one for every account.";
      hint.classList.add("good");
    } else if (level >= 3) {
      hint.textContent = "Good length. Make sure it is unique to this account, and consider a password manager.";
      hint.classList.add("good");
    } else {
      hint.textContent = "Good start. Add another word or a few more characters.";
    }
  }

  input.addEventListener("input", update);
}

/* --- Phishing email --- */

function mountPhishingActivity(mount) {
  const tokens = [
    { id: "sender", clue: true, why: "The sender address is bank-verify-now.example. A real bank writes from its own domain, like yourbank.example." },
    { id: "subject", clue: true, why: "Urgent, scary deadlines push you to act before thinking. Slow down." },
    { id: "greeting", clue: true, why: "A generic greeting. Your real bank usually knows your name." },
    { id: "ask", clue: true, why: "No real company asks for your password or full card number by email." },
    { id: "link", clue: true, why: "The words look official, but the domain is bank-secure-login.example, not yourbank.example." },
    { id: "signature", clue: false, why: "A friendly signature is easy to fake. It is not a clue by itself, in either direction." }
  ];
  const found = new Set();

  mount.innerHTML = `
    <div class="activity-box">
      <p><strong>Someone sent you this email.</strong> Click on anything that looks like a clue that it might be a trick, then press “I'm done checking”.</p>
      <div class="email-card">
        <div class="email-meta">
          <p class="email-line"><button class="token" data-tok="sender" type="button">From: Security Team &lt;security@bank-verify-now.example&gt;</button></p>
          <p class="email-line"><button class="token" data-tok="subject" type="button">Subject: URGENT: Your account will be closed today!</button></p>
        </div>
        <div class="email-body">
          <p><button class="token" data-tok="greeting" type="button">Dear Customer,</button></p>
          <p>We noticed a problem with your account.</p>
          <p><button class="token" data-tok="ask" type="button">Please confirm your password and card number within 24 hours</button> or your account will be frozen.</p>
          <p><button class="token" data-tok="link" type="button">Click here: http://bank-secure-login.example</button></p>
          <p><button class="token" data-tok="signature" type="button">Thanks, Alex from Customer Support</button></p>
        </div>
      </div>
      <div class="choice-row">
        <button class="btn" id="phishDone" type="button">I'm done checking</button>
        <button class="btn ghost" id="phishAgain" type="button">Try again</button>
      </div>
      <p class="feedback token-feedback" id="phishFeedback" aria-live="polite"></p>
      <p class="token-legend">Clues you catch turn green. Clues you miss turn yellow when you check.</p>
    </div>`;

  const feedback = mount.querySelector("#phishFeedback");
  const email = mount.querySelector(".email-card");

  email.addEventListener("click", (event) => {
    const tok = event.target.closest(".token");
    if (!tok) return;
    const id = tok.dataset.tok;
    const info = tokens.find((t) => t.id === id);
    if (!info || tok.classList.contains("caught") || tok.classList.contains("missed") || tok.classList.contains("not-clue")) return;

    if (info.clue) {
      found.add(id);
      tok.classList.add("caught");
      feedback.className = "feedback token-feedback good";
      feedback.textContent = "Good catch! " + info.why;
    } else {
      tok.classList.add("not-clue");
      feedback.className = "feedback token-feedback hint";
      feedback.textContent = "Hmm, that part isn't a clue by itself. " + info.why;
    }
  });

  mount.querySelector("#phishDone").addEventListener("click", () => {
    const clues = tokens.filter((t) => t.clue);
    clues.forEach((t) => {
      if (found.has(t.id)) return;
      const tok = email.querySelector(`[data-tok="${t.id}"]`);
      if (tok) tok.classList.add("missed");
    });
    const missed = clues.length - found.size;
    feedback.className = "feedback token-feedback " + (missed === 0 ? "good" : "hint");
    feedback.textContent = missed === 0
      ? `You found all ${clues.length} clues! Together they are a strong warning. Don't use the link: open your bank's app instead.`
      : `You found ${found.size} of ${clues.length} clues. The yellow ones were missed. Together they are a strong warning: don't use the link, and open your bank's app instead.`;
  });

  mount.querySelector("#phishAgain").addEventListener("click", () => mountPhishingActivity(mount));
}

/* --- Downloads --- */

const DOWNLOAD_SCENARIOS = [
  { title: "An unexpected email has the attachment “invoice.pdf.exe”.", safe: false, why: "The .exe ending means it is a program, even though it pretends to be a PDF. Don't open it." },
  { title: "You searched for an app and install it from your phone's official app store.", safe: true, why: "Official stores check apps, though you should still read reviews and permissions." },
  { title: "A USB stick lies on the ground near your office.", safe: false, why: "It can plant malware as soon as you plug it in. Hand it to IT if you're curious." },
  { title: "A pop-up says “Your PC is infected! Download the cleaner now!”", safe: false, why: "The pop-up itself is often the trick. Use your own security tool instead." },
  { title: "An app you already use offers an update from inside the app.", safe: true, why: "Updates from inside an app you trust are normal. Keep them on." }
];

function mountDownloadsActivity(mount) {
  mount.innerHTML = `
    <div class="activity-box">
      <p>For each situation, choose what you would do. There is no penalty for a wrong guess: you get an explanation and another try.</p>
      <div class="scenario-list">
        ${DOWNLOAD_SCENARIOS.map((s, i) => `
          <div class="scenario" data-scenario="${i}">
            <p class="scenario-title">${escapeHtml(s.title)}</p>
            <div class="choice-row">
              <button class="choice-btn" data-safe="true" type="button">Open it</button>
              <button class="choice-btn" data-safe="false" type="button">Leave it</button>
            </div>
            <p class="feedback" aria-live="polite"></p>
          </div>`).join("")}
      </div>
    </div>`;

  mount.querySelectorAll(".scenario").forEach((card) => {
    const scenario = DOWNLOAD_SCENARIOS[Number(card.dataset.scenario)];
    const feedback = card.querySelector(".feedback");
    card.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (card.classList.contains("is-done")) return;
        const choice = btn.dataset.safe === "true";
        if (choice === scenario.safe) {
          btn.classList.add("right");
          card.classList.add("is-done");
          card.querySelectorAll(".choice-btn").forEach((b) => { b.disabled = true; });
          feedback.className = "feedback good";
          feedback.textContent = "Yes. " + scenario.why;
        } else {
          btn.classList.add("wrong");
          btn.disabled = true;
          feedback.className = "feedback hint";
          feedback.textContent = "Not quite. " + scenario.why + " Try the other choice.";
        }
      });
    });
  });
}

/* --- Safer URLs --- */

const URL_ROUNDS = [
  {
    prompt: "You want to log in to your bank. Which address is safer?",
    options: [
      { text: "https://www.yourbank.example/login", safe: true, why: "The domain is yourbank.example, and you typed it yourself. HTTPS keeps the connection private." },
      { text: "http://yourbank-login.example/verify", safe: false, why: "The domain is yourbank-login.example. The familiar words are decoration, and http is not encrypted." }
    ]
  },
  {
    prompt: "You are shopping online. Which link is safer?",
    options: [
      { text: "https://shop-example.com/deals", safe: true, why: "The domain is shop-example.com. “deals” is just a path after the slash." },
      { text: "https://shop-example.com.deals.example", safe: false, why: "The real domain is deals.example. The shop-example.com part is a trick to look familiar." }
    ]
  }
];

function mountUrlsActivity(mount) {
  mount.innerHTML = `
    <div class="activity-box">
      <p>Read each address right before the first single slash. Which one is safer?</p>
      <div class="scenario-list">
        ${URL_ROUNDS.map((round, i) => `
          <div class="scenario" data-round="${i}">
            <p class="scenario-title">${escapeHtml(round.prompt)}</p>
            <div class="choice-row stack">
              ${round.options.map((o, j) => `
                <button class="choice-btn wide" data-opt="${j}" type="button">${escapeHtml(o.text)}</button>`).join("")}
            </div>
            <p class="feedback" aria-live="polite"></p>
          </div>`).join("")}
      </div>
    </div>`;

  mount.querySelectorAll(".scenario").forEach((card) => {
    const round = URL_ROUNDS[Number(card.dataset.round)];
    const feedback = card.querySelector(".feedback");
    card.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (card.classList.contains("is-done")) return;
        const option = round.options[Number(btn.dataset.opt)];
        if (option.safe) {
          btn.classList.add("right");
          card.classList.add("is-done");
          card.querySelectorAll(".choice-btn").forEach((b) => { b.disabled = true; });
          feedback.className = "feedback good";
          feedback.textContent = "Yes. " + option.why;
        } else {
          btn.classList.add("wrong");
          btn.disabled = true;
          feedback.className = "feedback hint";
          feedback.textContent = "Careful. " + option.why + " Try the other address.";
        }
      });
    });
  });
}

/* --- Social engineering --- */

const SOCIAL_SCENARIOS = [
  {
    title: "A caller says: “Hi, I'm from IT. We're fixing your computer. What's your password?”",
    choices: [
      { text: "Give the password; they sound official.", best: false, why: "Anyone can claim to be IT. Real IT never needs your password." },
      { text: "Hang up, then call IT using the official number.", best: true, why: "Yes. Verify through a channel you found yourself." },
      { text: "Email the password instead.", best: false, why: "Email isn't safer; it's the same secret in a different envelope." }
    ]
  },
  {
    title: "“Your boss” messages you on a new number: “I'm in a meeting. Buy gift cards urgently and don't tell anyone.”",
    choices: [
      { text: "Buy them quickly; it's your boss.", best: false, why: "Urgency, secrecy and gift cards together are a classic scam." },
      { text: "Ask “is this really you?” in the same chat.", best: false, why: "Better than nothing, but the account may be hacked or fake. Use a different channel." },
      { text: "Call your boss or office on a known number to check.", best: true, why: "Exactly. Verify through a channel the attacker doesn't control." }
    ]
  },
  {
    title: "A friendly helper is fixing your laptop, then asks you to read out the 6-digit code your bank just texted you.",
    choices: [
      { text: "Read the code; they're helping you.", best: false, why: "That code is the second key to your account. The bank texts it to protect you, not to share." },
      { text: "Keep the code to yourself, even if it feels rude.", best: true, why: "Yes. One-time codes are never for someone else, no matter how kind they seem." },
      { text: "Show them your phone so they can read it.", best: false, why: "Same as reading it aloud. The code stays private." }
    ]
  }
];

function mountSocialActivity(mount) {
  mount.innerHTML = `
    <div class="activity-box">
      <p>Read each situation and pick the best response. Wrong picks get an explanation and another try.</p>
      <div class="scenario-list">
        ${SOCIAL_SCENARIOS.map((s, i) => `
          <div class="scenario" data-scenario="${i}">
            <p class="scenario-title">${escapeHtml(s.title)}</p>
            <div class="choice-row stack">
              ${s.choices.map((c, j) => `
                <button class="choice-btn wide" data-opt="${j}" type="button">${escapeHtml(c.text)}</button>`).join("")}
            </div>
            <p class="feedback" aria-live="polite"></p>
          </div>`).join("")}
      </div>
    </div>`;

  mount.querySelectorAll(".scenario").forEach((card) => {
    const scenario = SOCIAL_SCENARIOS[Number(card.dataset.scenario)];
    const feedback = card.querySelector(".feedback");
    card.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (card.classList.contains("is-done")) return;
        const choice = scenario.choices[Number(btn.dataset.opt)];
        if (choice.best) {
          btn.classList.add("right");
          card.classList.add("is-done");
          card.querySelectorAll(".choice-btn").forEach((b) => { b.disabled = true; });
          feedback.className = "feedback good";
          feedback.textContent = "Yes. " + choice.why;
        } else {
          btn.classList.add("wrong");
          btn.disabled = true;
          feedback.className = "feedback hint";
          feedback.textContent = "Hmm. " + choice.why + " Try another answer.";
        }
      });
    });
  });
}

/* --- Personal plan checklist --- */

const PLAN_ITEMS = [
  { id: "plan2fa", text: "Turn on two-factor authentication for my email" },
  { id: "planManager", text: "Start using a password manager" },
  { id: "planCodes", text: "Save my backup codes somewhere safe" },
  { id: "planBackup", text: "Make a backup of my important files" },
  { id: "planRestore", text: "Test that I can restore a backup" },
  { id: "planUpdates", text: "Install my waiting updates this week" }
];

function mountPlanActivity(mount) {
  mount.innerHTML = `
    <div class="activity-box">
      <p>Pick any that feel doable. They are saved in this browser, so you can come back later.</p>
      <ul class="plan-list">
        ${PLAN_ITEMS.map((item) => `
          <li class="plan-item">
            <label>
              <input type="checkbox" data-plan="${item.id}" ${state.plan[item.id] ? "checked" : ""}>
              <span>${escapeHtml(item.text)}</span>
            </label>
          </li>`).join("")}
      </ul>
      <p class="hint-line" id="planCount" aria-live="polite"></p>
    </div>`;

  const countEl = mount.querySelector("#planCount");
  function updateCount() {
    const n = PLAN_ITEMS.filter((item) => state.plan[item.id]).length;
    countEl.textContent = n === 0
      ? "Nothing checked yet. Pick one small thing, if you like."
      : `${n} of ${PLAN_ITEMS.length} checked. Come back and add more anytime.`;
    countEl.className = "hint-line" + (n > 0 ? " good" : "");
  }
  mount.querySelectorAll("[data-plan]").forEach((box) => {
    box.addEventListener("change", () => {
      state.plan[box.dataset.plan] = box.checked;
      saveState();
      updateCount();
    });
  });
  updateCount();
}

/* ---------- Welcome view ---------- */

function renderWelcome() {
  const view = document.getElementById("lessonView");
  view.innerHTML = `
    <article class="lesson">
      <header class="lesson-head">
        <p class="eyebrow">Before you begin</p>
        <h2>How to use this guide</h2>
      </header>
      <div class="concepts">
        <section class="concept">
          <h3>Go at your own speed</h3>
          <p>Each lesson takes about 5–10 minutes. There are no timers and no grades.</p>
        </section>
        <section class="concept">
          <h3>Mistakes are part of it</h3>
          <p>Quiz answers explain what went wrong, and you can try again as many times as you like.</p>
        </section>
        <section class="concept">
          <h3>Practice, not memorizing</h3>
          <p>Every lesson has something to try. Understanding beats remembering.</p>
        </section>
      </div>
      <button class="btn primary big" id="welcomeStart" type="button">Begin lesson 1</button>
    </article>`;
  view.querySelector("#welcomeStart").addEventListener("click", () => openLesson(LESSONS[0].id));
}

/* ---------- Comfort settings & page setup ---------- */

function applyComfort() {
  document.documentElement.classList.toggle("text-1", state.textSize === 1);
  document.documentElement.classList.toggle("text-2", state.textSize === 2);
  document.body.classList.toggle("high-contrast", !!state.contrast);

  const textBtn = document.getElementById("textSizeBtn");
  if (textBtn) {
    textBtn.textContent = state.textSize === 0 ? "A+ Larger text"
      : state.textSize === 1 ? "A++ Largest text" : "A Normal text";
  }
  const contrastBtn = document.getElementById("contrastBtn");
  if (contrastBtn) {
    contrastBtn.setAttribute("aria-pressed", String(!!state.contrast));
    contrastBtn.textContent = state.contrast ? "◑ Normal contrast" : "◐ High contrast";
  }
}

function init() {
  applyComfort();

  document.getElementById("textSizeBtn").addEventListener("click", () => {
    state.textSize = (state.textSize + 1) % 3;
    saveState();
    applyComfort();
  });

  document.getElementById("contrastBtn").addEventListener("click", () => {
    state.contrast = !state.contrast;
    saveState();
    applyComfort();
  });

  document.getElementById("startBtn").addEventListener("click", () => openLesson(LESSONS[0].id));

  document.getElementById("resetBtn").addEventListener("click", () => {
    if (!window.confirm("This clears your finished lessons and saved answers in this browser. Start over?")) return;
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) { /* ignore */ }
    window.location.reload();
  });

  renderNav();
  renderProgress();
  renderWelcome();

  const match = window.location.hash.match(/^#lesson-([a-z-]+)$/);
  if (match && LESSONS.some((l) => l.id === match[1])) openLesson(match[1]);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

/* Ekatvahum landing page */
(() => {
  const WA_NUMBER = "919821377085";

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ns = "http://www.w3.org/2000/svg";
  const wa = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(ns, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };

  // WhatsApp links
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = wa(a.dataset.wa);
    a.target = "_blank";
    a.rel = "noopener";
  });

  // Mobile menu
  const menuBtn = document.querySelector(".menu-btn");
  const menu = document.getElementById("mobile-menu");
  const setMenu = (open) => {
    menuBtn.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    document.querySelector(".nav").classList.toggle("is-open", open);
  };
  menuBtn?.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Reveal on scroll, staggered within each group
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const sibs = [...e.target.parentElement.children].filter((n) => n.classList.contains("reveal"));
      e.target.style.setProperty("--d", `${Math.min(sibs.indexOf(e.target), 6) * 0.08}s`);
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { threshold: 0, rootMargin: "0px 0px 12% 0px" });
  document.querySelectorAll(".reveal").forEach((n) => io.observe(n));

  // Count-up numbers
  const fmt = new Intl.NumberFormat("en-IN");
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const n = e.target, end = +n.dataset.count;
      countIO.unobserve(n);
      if (reduce) { n.textContent = fmt.format(end); return; }
      const t0 = performance.now(), dur = 1600;
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1);
        n.textContent = fmt.format(Math.round(end * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach((n) => countIO.observe(n));

  /* ---------- BODY, MIND, SPIRIT: four scenes that play like stories ---------- */
  const one = document.querySelector("[data-one]");
  if (one) {
    const sec = one.closest(".one"), svg = sec.querySelector(".st");
    const tabs = [...one.querySelectorAll('[role="tab"]')], panes = [...one.querySelectorAll('[role="tabpanel"]')];
    const scenes = [...svg.querySelectorAll("[data-sc]")], arcs = [...svg.querySelectorAll("[data-part]")], parts = [...one.querySelectorAll(".one__parts li")];
    const labels = [...svg.querySelectorAll(".rt")];
    const time = sec.querySelector("[data-one-time]"), pauseBtn = one.querySelector("[data-one-pause]");
    const covers = [[0], [0], [0], [0, 1, 2]], HOLD = 6500;
    let cur = 0, auto = !reduce, seen = false, timer = 0;
    const plan = () => {
      clearTimeout(timer);
      const run = auto && seen;
      one.classList.toggle("is-auto", run);
      if (reduce || !seen) svg.pauseAnimations(); else svg.unpauseAnimations();
      if (run) timer = setTimeout(() => show((cur + 1) % tabs.length), HOLD);
    };
    const show = (i) => {
      cur = i;
      tabs.forEach((t, k) => { t.setAttribute("aria-selected", String(k === i)); t.tabIndex = k === i ? 0 : -1; });
      panes.forEach((p, k) => p.classList.toggle("is-on", k === i));
      scenes.forEach((s, k) => s.classList.toggle("is-on", k === i));
      let c = 0;
      parts.forEach((li, k) => {
        const on = covers[i].includes(k);
        arcs[k].style.transitionDelay = on ? `${c++ * 0.12}s` : "0s";
        arcs[k].classList.toggle("is-on", on); labels[k].classList.toggle("is-on", on); li.classList.toggle("is-on", on);
      });
      time.textContent = tabs[i].dataset.time;
      sec.classList.toggle("is-dawn", i === 3);
      plan();
    };
    const setAuto = (v) => { auto = v; pauseBtn.classList.toggle("is-paused", !v); pauseBtn.setAttribute("aria-label", v ? "Pause the animation" : "Play the animation"); plan(); };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => { setAuto(false); show(i); });
      t.addEventListener("keydown", (e) => {
        const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return;
        const n = (i + d + tabs.length) % tabs.length; setAuto(false); show(n); tabs[n].focus();
      });
    });
    pauseBtn.addEventListener("click", () => setAuto(!auto));
    if (reduce) pauseBtn.hidden = true;
    new IntersectionObserver((en) => { seen = en[0].isIntersecting; plan(); }, { threshold: 0.25 }).observe(svg);
    show(0);
  }

  /* ---------- STATS: flip tiles with a little tilt ---------- */
  const flips = [...document.querySelectorAll(".flip")];
  flips.forEach((f) => {
    const inner = f.querySelector(".flip__in");
    f.addEventListener("click", () => f.setAttribute("aria-pressed", f.getAttribute("aria-pressed") === "true" ? "false" : "true"));
    if (reduce || !matchMedia("(hover:hover)").matches) return;
    f.addEventListener("pointermove", (e) => {
      const r = f.getBoundingClientRect();
      inner.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - .5) * 16}deg`);
      inner.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - .5) * 12}deg`);
    });
    f.addEventListener("pointerleave", () => { inner.style.setProperty("--rx", "0deg"); inner.style.setProperty("--ry", "0deg"); });
  });
  if (flips.length && !reduce) new IntersectionObserver((en, o) => {
    if (!en[0].isIntersecting) return;
    o.disconnect();
    flips.forEach((f, i) => setTimeout(() => { f.classList.add("is-hint"); setTimeout(() => f.classList.remove("is-hint"), 1500); }, 900 + i * 220));
  }, { threshold: 0.6 }).observe(flips[0].parentElement);

  /* ---------- HOME WORKOUTS: live call, coach checks each person's form ---------- */
  const call = document.querySelector(".call");
  if (call && !reduce) {
    const tiles = [...call.querySelectorAll(".call__tile")];
    const tEl = call.querySelector("[data-time]"), sEl = call.querySelector("[data-set]");
    const chat = call.querySelector("[data-chat]");
    const lines = ["Good, knees pushing out. Keep that.", "Nice pace. Two more.", "Elbows in on the press.", "Lovely depth. Hold one second.", "Breathe out as you push up."];
    let k = 0, sec = 42, set = 2, callOn = false;
    new IntersectionObserver((en) => { callOn = en[0].isIntersecting; }).observe(call);
    setInterval(() => {
      if (!callOn) return;
      sec++; if (sec >= 60) { sec = 0; set = set % 3 + 1; sEl.textContent = set; }
      tEl.textContent = `00:${String(sec).padStart(2, "0")}`;
      if (sec % 2 === 0) {
        tiles.forEach((t) => t.classList.remove("is-cue"));
        tiles[k].classList.add("is-cue");
        chat.textContent = lines[k]; chat.classList.remove("is-new"); void chat.offsetWidth; chat.classList.add("is-new");
        k = (k + 1) % tiles.length;
      }
    }, 1000);
  }

  /* ---------- PROGRAMME SHEETS ---------- */
  const openSheet = (id) => {
    const d = document.getElementById(id);
    if (!d || typeof d.showModal !== "function") return false;
    d.showModal();
    document.documentElement.style.overflow = "hidden";
    history.replaceState(null, "", `#${id}`);
    return true;
  };
  document.querySelectorAll("[data-open]").forEach((b) => b.addEventListener("click", (e) => {
    if (openSheet(b.dataset.open)) e.preventDefault();
  }));
  document.querySelectorAll("dialog.sheet").forEach((d) => {
    d.addEventListener("close", () => {
      document.documentElement.style.overflow = "";
      if (location.hash === `#${d.id}`) history.replaceState(null, "", "#programmes");
    });
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
    d.querySelectorAll("[data-close]").forEach((c) => c.addEventListener("click", () => d.close()));
  });
  if (/^#(lifestyle-reset|home-workouts)$/.test(location.hash)) {
    document.getElementById("programmes")?.scrollIntoView();
    openSheet(location.hash.slice(1));
  }

  /* ---------- TABS (Lifestyle Reset levels) ---------- */
  document.querySelectorAll('[role="tablist"]:not(.one__tabs)').forEach((list) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const select = (i, focus) => {
      tabs.forEach((t, k) => {
        const on = k === i;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      list.dataset.sel = i;
      if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(i));
      t.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") select((i + 1) % tabs.length, true);
        if (e.key === "ArrowLeft") select((i - 1 + tabs.length) % tabs.length, true);
      });
    });
    select(0);
  });

  // Scroll-linked effects
  const nav = document.querySelector(".nav");
  const bar = document.querySelector(".progress span");
  const heroImg = document.querySelector(".hero__img img");
  const heroSec = document.querySelector(".hero");
  const sticky = document.querySelector(".sticky-cta");
  const finalSec = document.querySelector(".final");
  const webSec = document.getElementById("why");
  const quizSec = document.getElementById("quiz");
  const workSec = document.querySelector(".work");
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    const heroEnd = heroSec ? heroSec.offsetTop + heroSec.offsetHeight - 160 - nav.offsetHeight : 40;
    nav.classList.toggle("is-solid", y > heroEnd);
    nav.classList.toggle("is-glass", y > 40 && y <= heroEnd);
    bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    if (!reduce && heroImg && y < innerHeight * 1.2) heroImg.style.setProperty("--py", `${y * 0.12}px`);
    if (sticky) {
      const nearEnd = finalSec && finalSec.getBoundingClientRect().top < innerHeight;
      const qr = quizSec && quizSec.getBoundingClientRect();
      const inQuiz = qr && qr.top < innerHeight * 0.85 && qr.bottom > innerHeight * 0.15;
      const wr = workSec && workSec.getBoundingClientRect();
      const inWork = wr && wr.top < innerHeight * 0.85 && wr.bottom > innerHeight * 0.15;
      sticky.classList.toggle("is-shown", y > innerHeight * 0.8 && !(webSec && webSec.getBoundingClientRect().bottom > innerHeight * 0.4) && !nearEnd && !inQuiz && !inWork);
    }
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  // Breathing exercise: 4 in, 6 out, three rounds
  const breathe = document.querySelector(".breathe");
  const word = document.querySelector(".breathe__word");
  const bBtn = document.querySelector(".breathe__btn");
  let running = false;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  bBtn?.addEventListener("click", async () => {
    if (running) return;
    running = true; bBtn.disabled = true; bBtn.style.opacity = .6;
    for (let round = 1; round <= 3; round++) {
      breathe.classList.remove("is-out"); breathe.classList.add("is-in");
      for (let s = 1; s <= 4; s++) { word.textContent = `In · ${s}`; await wait(1000); }
      breathe.classList.remove("is-in"); breathe.classList.add("is-out");
      for (let s = 1; s <= 6; s++) { word.textContent = `Out · ${s}`; await wait(1000); }
    }
    breathe.classList.remove("is-out");
    word.textContent = "Well done";
    running = false; bBtn.disabled = false; bBtn.style.opacity = 1;
  });

  /* ---------- RESULTS ---------- */
  const strip = document.querySelector(".tf-strip");
  document.querySelectorAll("[data-tf]").forEach((b) => b.addEventListener("click", () => {
    const card = strip.querySelector(".tf:not([hidden])");
    strip.scrollBy({ left: (card ? card.offsetWidth + 16 : 300) * +b.dataset.tf, behavior: reduce ? "auto" : "smooth" });
  }));
  const rvRow = document.querySelector(".rv-row");
  document.querySelectorAll("[data-rv]").forEach((b) => b.addEventListener("click", () => {
    rvRow.scrollBy({ left: (rvRow.firstElementChild.offsetWidth + 16) * +b.dataset.rv, behavior: reduce ? "auto" : "smooth" });
  }));
  const fBtns = [...document.querySelectorAll("[data-f]")];
  fBtns.forEach((b) => b.addEventListener("click", () => {
    fBtns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    strip.querySelectorAll(".tf").forEach((c) => { c.hidden = b.dataset.f !== "all" && c.dataset.g !== b.dataset.f; });
    strip.scrollTo({ left: 0 });
  }));
  const proof = document.getElementById("proof");
  const proofImg = proof?.querySelector("img");
  document.querySelectorAll("[data-proof]").forEach((b) => b.addEventListener("click", () => {
    proofImg.src = b.dataset.proof;
    proofImg.alt = b.getAttribute("aria-label") || "Original review screenshot";
    proof.showModal();
  }));
  proof?.addEventListener("click", (e) => { if (e.target === proof || e.target.closest("[data-close]")) proof.close(); });
  /* ---------- STORIES: what each client wrote ---------- */
  const STORIES = {"kasturi": {"n": "Kasturi Pawar", "ba": "75 → 61 kg", "t": "24 weeks", "q": ["Agrim made me understand the importance of nutrition along with weight loss in order to make it a lifestyle approach rather than a short term transformation", "I felt much active and lighter day by day and never felt this stronger!"]}, "ashutosh": {"n": "Ashutosh Kumar", "ba": "68 → 60.5 kg", "t": "40 weeks", "q": ["There were so many times I wanted to quit, but Agrim was always there, pushing me, motivating me, and reminding me of my “why.”", "This isn't just about physical change; it's about mental strength and a new sense of confidence."]}, "rachana": {"n": "Rachana Sharma", "ba": "80+ → 68 kg", "t": "8 months", "q": ["It has been a wonderful experience learning with Agrim. He calls regularly and checks up progress."]}, "nine-months": {"n": "Tejeshwar Singh", "ba": "118 → 99 kg", "t": "9 months", "q": ["I enrolled under Agrim and I think it was one of the decisions I'm proud of."]}, "kruti": {"n": "Kruti Shah", "ba": "67 → 56 kg", "t": "24 weeks", "q": ["He helped me to start with very easy meal preps and later weeks shifted to meal planning.", "happy to fit in my old clothes which were crying from my cupboard as I wasn't able to fit into them for so long"]}, "raghvendra": {"n": "Raghvendra Singh", "ba": "76.4 → 68 kg", "t": "3 months", "q": ["Hard work pays off! … I'm amazed at how far I've come again on my fitness journey."]}, "dafna": {"n": "Dafna Davis", "ba": "77.5 → 65.4 kg", "t": "4 months", "q": ["As a mom of 2 boys, managing everything was tough. There was situations I couldn't go to workout. But i can guarantee if you have a goal we can achieve it in any situation."]}, "abhinandan": {"n": "Abhinandan Das", "ba": "90 → 74 kg", "t": "6 months", "q": ["the first thing he made me understand was that our diet is main contributing factor behind our gaining and losing weight", "I had cravings but this was for the initial 2-3 weeks only"]}, "harshit": {"n": "Harshit Sood", "ba": "80 → 70.2 kg", "t": "14 weeks", "q": ["Today, I don't just see the number on the scale go down… I see a stronger, more confident, more focused version of myself in the mirror."]}, "shubham": {"n": "Shubham Chitkara", "ba": "68.2 → 62.8 kg", "t": "70 days", "q": ["most of my day is spent sitting in front of a computer screen", "I have become so much more active in my daily life that I can't get through my day without some physical activity"]}, "aditya": {"n": "Aditya Agrawal", "ba": "101 → 90 kg", "t": "2 months", "q": ["Its takes only two month too lose 11kg even I have not been able to workout and the diet has been extremely good for me."]}, "rahul": {"n": "Rahul Goel", "ba": "73 → 67 kg", "t": "4 months", "q": ["I am blessed to have lost that much fat it wasn't even that difficult just had to follow my coach plan as a discipline"]}};
  const storyDlg = document.getElementById("story");
  const storyKeys = () => [...document.querySelectorAll(".tf:not([hidden]) [data-story]")].map((b) => b.dataset.story);
  let storyCur = null;
  const showStory = (k) => {
    const d = STORIES[k]; if (!d) return;
    storyCur = k;
    const img = storyDlg.querySelector(".story__img img");
    img.src = `assets/img/proof/k-${k}.jpg`; img.alt = `${d.n}, before and after`;
    storyDlg.querySelector("#story-name").textContent = d.n;
    storyDlg.querySelector("[data-s-ba]").textContent = d.ba;
    storyDlg.querySelector("[data-s-t]").textContent = `in ${d.t}`;
    const q = storyDlg.querySelector("[data-s-q]");
    q.replaceChildren(...d.q.map((t) => { const b = document.createElement("blockquote"); b.textContent = `\u201c${t}\u201d`; return b; }));
  };
  document.querySelectorAll("[data-story]").forEach((b) => b.addEventListener("click", () => {
    showStory(b.dataset.story);
    storyDlg.showModal();
  }));
  storyDlg?.querySelectorAll("[data-s-step]").forEach((b) => b.addEventListener("click", () => {
    const ks = storyKeys(), i = ks.indexOf(storyCur);
    showStory(ks[(i + +b.dataset.sStep + ks.length) % ks.length]);
  }));
  storyDlg?.querySelector("[data-s-post]").addEventListener("click", () => {
    proofImg.src = `assets/img/proof/s-${storyCur}.jpg`;
    proofImg.alt = `${STORIES[storyCur].n}'s original words`;
    proof.showModal();
  });
  storyDlg?.addEventListener("click", (e) => { if (e.target === storyDlg || e.target.closest("[data-close]")) storyDlg.close(); });

  /* ---------- ORIGINAL REVIEWS: load the screenshots only when asked ---------- */
  document.querySelectorAll("[data-reviews]").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("#reviews img[data-src]").forEach((im) => { im.src = im.dataset.src; im.removeAttribute("data-src"); });
    const d = document.getElementById("reviews");
    d.showModal(); document.documentElement.style.overflow = "hidden";
  }));

  /* ---------- FOUNDER'S NOTES: side by side on a laptop, so they open together ---------- */
  const notes = [...document.querySelectorAll(".fn")], wide = matchMedia("(min-width:1021px)");
  notes.forEach((d) => d.addEventListener("toggle", () => { if (wide.matches) notes.forEach((o) => { if (o.open !== d.open) o.open = d.open; }); }));

  /* ---------- META PIXEL: loads only when an ID is set in enrol-config.js ---------- */
  const pixelId = String((window.EKAT || {}).metaPixelId || "");
  if (/^\d+$/.test(pixelId)) {
    const f = window.fbq = function () { f.callMethod ? f.callMethod(...arguments) : f.queue.push(arguments); };
    window._fbq = f; f.push = f; f.loaded = true; f.version = "2.0"; f.queue = [];
    const sc = document.createElement("script"); sc.async = true; sc.src = "https://connect.facebook.net/en_US/fbevents.js"; document.head.append(sc);
    f("init", pixelId); f("track", "PageView");
  }
  // Only event names are sent. Quiz answers never go to Meta.
  const track = (name, custom) => { if (window.fbq) window.fbq(custom ? "trackCustom" : "track", name); };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a"); if (!a) return;
    if (a.href.startsWith("https://wa.me/")) track("Contact");
    else if (a.href.startsWith("https://rzp.io/")) track("InitiateCheckout");
  });

  /* ---------- PLACES: real numbers from enrol-config.js, never a made-up count ---------- */
  const slot = (() => {
    const R = (window.EKAT || {}).reset || {}, total = +R.places || 5, taken = Math.max(0, +R.taken || 0);
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    const [ty, tm, td] = today.split("-").map(Number);
    const at = (y, m) => new Date(Date.UTC(y, m, 1));                    // the 1st of a month, m from 0
    const say = (d) => `1\u00a0${d.toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" })}`;
    const next = at(ty, td === 1 ? tm - 1 : tm);
    const fresh = /^\d{4}-\d{2}-\d{2}$/.test(R.start || "") && R.start >= today;
    const left = fresh ? Math.max(0, total - taken) : null, full = left === 0;
    let start = next, was = "";
    if (fresh) { const [y, m] = R.start.split("-").map(Number); start = at(y, full ? m : m - 1); was = say(at(y, m - 1)).slice(2); }
    const date = say(start), places = left === 1 ? "1 place" : `${left} places`;
    return { total, taken, left, full, date, month: date.slice(2), hw: say(next), places, was };
  })();
  (() => {
    const put = (q, t) => document.querySelectorAll(q).forEach((n) => (n.textContent = t));
    const { total, left, full, date, month, places } = slot, known = left !== null && !full;
    put("[data-slot-bar]", known ? `${left} of ${total} places left for ${date}` : full ? `${slot.was} is full. Reserve your place for ${date}` : `The next group starts on ${date}`);
    put("[data-slot-badge]", known ? `${left} of ${total} left for ${month}` : `Starts ${date}`);
    put("[data-slot-line]", known ? `${places} left for ${date}.` : full ? `${slot.was} is full. You can reserve your place for ${date}.` : `The next group starts on ${date}.`);
    put("[data-slot-date]", date); put("[data-hw-date]", slot.hw);
    if (full) document.querySelectorAll('[data-pay="reset"] [data-pay-label]').forEach((n) => (n.textContent = `Reserve my ${month} place`));
    document.querySelectorAll("[data-slot-dots]").forEach((n) => {
      if (!known) { n.remove(); return; }
      n.replaceChildren(...Array.from({ length: total }, (_, i) => { const d = document.createElement("i"); if (i < slot.taken) d.className = "is-taken"; return d; }));
    });
  })();

  /* ---------- QUIZ: four taps to a first answer ---------- */
  const quiz = document.querySelector("[data-quiz]");
  if (quiz) {
    const body = quiz.querySelector("[data-quiz-body]"), qbar = quiz.querySelector(".qz__bar span");
    const Q = [
      ["What bothers you most right now?", [["look", "How I look in photos"], ["tired", "I'm tired by 4 pm"], ["pain", "My back, neck or knees"], ["wired", "I can't switch off at night"], ["food", "I eat well until I don't"], ["flat", "Life looks fine. Something's missing"]]],
      ["What have you already tried?", [["gym", "The gym"], ["yoga", "Yoga"], ["diet", "A diet plan"], ["app", "An app"], ["lots", "A bit of everything"]]],
      ["When does it usually fall apart?", [["work", "A heavy week at work"], ["evening", "Late evenings"], ["travel", "When I travel"], ["weeks", "After two or three weeks"], ["hurt", "When something hurts"]]],
      ["What would help you most?", [["reset", "My own plan, and one coach"], ["hw", "Live classes with other people"], ["consult", "Someone to tell me where to start"]]],
    ];
    const FIRST = {
      look: ["Start with your evenings, not your workouts.", "Weight is the part you can see. The extra eating usually happens late, when you're tired. I'd look at your sleep and your dinners before I made you run anywhere."],
      tired: ["Your afternoons are paying for your nights.", "I'd look at when you sleep, then what you eat before noon, then how hard you train. In that order."],
      pain: ["Get checked before you train.", "I wouldn't give you one exercise until a sports physio had seen how you move. If the pain is new, severe or getting worse, please see a doctor first."],
      wired: ["Work ends. Your body doesn't know that yet.", "I'd start with ten minutes of slow breathing before bed, and training that doesn't leave you more wound up than you came."],
      food: ["You already know what to eat.", "So another meal chart won't fix it. I'd find out what happens in the hour before you eat the thing you didn't plan to."],
      flat: ["You've made time for everything except yourself.", "I'd start with ten quiet minutes a day, and ask what you've stopped making time for. If you've felt low most days for two weeks or more, please talk to a doctor too."],
    };
    const PART = { look: "Body", tired: "Body", pain: "Body", wired: "Mind", food: "Mind", flat: "Spirit" };
    const TRIED = {
      gym: "The gym made you stronger. It didn't teach you to slow down.",
      yoga: "Yoga helped you move and breathe. You still need some strength work next to it.",
      diet: "The diet had no plan for a bad day.",
      app: "An app can remind you. It can't notice that you've gone silent.",
      lots: "You've tried a lot of things, one at a time. I'd do fewer, together.",
    };
    const PLAN = {
      work: "a smaller plan for heavy weeks", evening: "what you do between dinner and bed", travel: "a version that works in a hotel room",
      weeks: "week three, before it arrives", hurt: "what you can still do on a sore day",
    };
    const REC = {
      reset: ["Lifestyle Reset", slot.left ? `60 days, one to one. ${slot.places} left for ${slot.date}` : `60 days, one to one. Next start: ${slot.date}`, "lifestyle-reset", "See your 60 days"],
      hw: ["Integrative Home Workouts", `8 weeks, live, 5 people. Opens on ${slot.hw}`, "home-workouts", "See your week"],
      consult: ["Clarity Session", "45 to 55 minutes with me on video, ₹1,500", "", ""],
    };
    const mk = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
    let step = 0, ans = [], started = false;
    const label = (i) => Q[i][1].find((o) => o[0] === ans[i])[1];
    const draw = (focus) => {
      body.replaceChildren(); body.classList.remove("is-new"); void body.offsetWidth; body.classList.add("is-new");
      qbar.style.transform = `scaleX(${step / Q.length})`;
      if (step < Q.length) {
        const top = mk("p", "qz__step", `${step + 1} of ${Q.length}`);
        if (step) { const b = mk("button", "qz__back", "← Back"); b.type = "button"; b.onclick = () => { step--; ans.length = step; draw(true); }; top.append(b); }
        const box = mk("div", "qz__opts");
        Q[step][1].forEach(([k, t]) => {
          const b = mk("button", "qz__o", t); b.type = "button";
          b.onclick = () => { if (!started) { started = true; track("QuizStart", true); } ans[step] = k; step++; if (step === Q.length) track("QuizComplete", true); draw(true); };
          box.append(b);
        });
        body.append(top, mk("h3", "qz__q", Q[step][0]), box);
      } else {
        const [h, t] = FIRST[ans[0]], r = REC[ans[3]];
        const part = PART[ans[0]], bms = mk("ul", "qz__bms"); bms.setAttribute("aria-label", `Start with ${part}`);
        ["Body", "Mind", "Spirit"].forEach((w) => { const li = mk("li", w === part ? "is-first" : "", w); if (w === part) li.append(mk("small", "", "start here")); bms.append(li); });
        const rec = mk("div", "qz__rec"); rec.append(mk("small", "", "I'd suggest"), mk("b", "", r[0]), mk("span", "", r[1]));
        const go = mk("a", "btn btn--pay", "Send this to Agrim");
        go.href = wa(`Hi Agrim, I did the check on your website.\n\nWhat bothers me most: ${label(0)}\nI've tried: ${label(1)}\nIt falls apart: ${label(2)}\nWhat would help: ${label(3)}\nStart with: ${part}\nIt suggested: ${r[0]}\n\nCan we talk?`);
        go.target = "_blank"; go.rel = "noopener";
        const acts = mk("div", "qz__acts"); acts.append(go);
        if (r[2]) { const b = mk("button", "qz__link", r[3]); b.type = "button"; b.onclick = () => openSheet(r[2]); acts.append(b); }
        const again = mk("button", "qz__link", "Start again"); again.type = "button"; again.onclick = () => { step = 0; ans = []; draw(true); }; acts.append(again);
        body.append(mk("p", "qz__step", "Where I'd start with you"), bms, mk("h3", "qz__q", h), mk("p", "qz__p", t), mk("p", "qz__p", `${TRIED[ans[1]]} The first thing I'd plan for is ${PLAN[ans[2]]}.`), rec, acts, mk("p", "qz__small", "This opens WhatsApp with your answers. It's a starting point, not a medical assessment."));
      }
      if (focus) body.focus({ preventScroll: true });
    };
    draw();
  }

  // Make saving the client photos harder: no right-click menu, no drag, no long-press save
  const guarded = (t) => t.closest && t.closest(".protect, .results, .proof, .story, .feed");
  document.addEventListener("contextmenu", (e) => { if (guarded(e.target)) e.preventDefault(); });
  document.addEventListener("dragstart", (e) => { if (guarded(e.target)) e.preventDefault(); });

  // Pause looping animations in sections that are off screen
  const offIO = new IntersectionObserver((en) => en.forEach((e) => e.target.classList.toggle("is-off", !e.isIntersecting)), { rootMargin: "100px" });
  document.querySelectorAll("main > section, .final").forEach((n) => offIO.observe(n));


  // Long in-page jumps: skip the fast smooth-scroll through bright sections (it flickers), jump and fade in instead.
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
    const id = a.getAttribute("href").slice(1);
    const t = id && document.getElementById(id);
    if (!t) return;
    const dist = Math.abs(t.getBoundingClientRect().top);
    if (dist < innerHeight * 1.5) return;
    e.preventDefault();
    const html = document.documentElement;
    html.style.scrollBehavior = "auto";
    t.scrollIntoView();
    html.style.scrollBehavior = "";
    history.pushState(null, "", "#" + id);
    // show the section's content straight away so nothing looks blank on arrival
    t.querySelectorAll(".reveal").forEach((n) => { n.style.transition = "none"; n.classList.add("is-in"); requestAnimationFrame(() => requestAnimationFrame(() => { n.style.transition = ""; })); });
  });

  /* ---------- LOOPING CLIP: loads near the screen, plays only while visible ---------- */
  document.querySelectorAll("video[data-loop]").forEach((v) => {
    const b = v.parentElement.querySelector("[data-loop-btn]");
    let held = matchMedia("(prefers-reduced-motion: reduce)").matches || !!(navigator.connection && navigator.connection.saveData);
    const load = () => { if (!v.src) v.src = v.dataset.src; };
    const paint = () => { b.classList.toggle("is-paused", v.paused); b.setAttribute("aria-label", v.paused ? "Play the video" : "Pause the video"); };
    const play = () => { load(); v.muted = true; const p = v.play(); if (p) p.catch(paint); };
    v.addEventListener("play", paint); v.addEventListener("pause", paint); paint();
    b.addEventListener("click", () => { held = !v.paused; held ? v.pause() : play(); });
    new IntersectionObserver(([e]) => { if (!e.isIntersecting) v.pause(); else if (!held) play(); }, { threshold: 0.25 }).observe(v);
  });

  /* ---------- WORK WITH ME: prices, one-click payment, waitlist ---------- */
  (() => {
    const C = window.EKAT || {};
    const $ = (q, r = document) => r.querySelector(q);
    const $$ = (q, r = document) => [...r.querySelectorAll(q)];
    const setAll = (q, text) => $$(q).forEach((n) => (n.textContent = text));

    const K = C.consult || {};
    const R = C.reset || {};
    const H = C.hw || {};
    const price = { consult: K.price, reset: R.price, hw: H.price };
    Object.entries(price).forEach(([k, v]) => v && setAll(`[data-price="${k}"]`, v));

    // waitlist: true sends the button to the waitlist form instead of payment
    const plan = {
      consult: { name: "Clarity Session", pay: K.payUrl, wait: !!K.waitlist },
      reset: { name: "Lifestyle Reset", pay: R.payUrl, wait: !!R.waitlist },
      hw: { name: "Integrative Home Workouts", pay: H.payUrl, wait: !!H.waitlist },
    };
    $$("[data-pay]").forEach((a) => {
      const p = plan[a.dataset.pay]; if (!p) return;
      if (!p.wait && p.pay) { a.href = p.pay; a.target = "_blank"; a.rel = "noopener"; }
    });

    const enrol = document.getElementById("enrol");
    let ctx = null;
    const openEnrol = (k) => {
      if (!enrol || typeof enrol.showModal !== "function") return false;
      ctx = { k, ...plan[k] };
      $("[data-enrol-kicker]", enrol).textContent = ctx.name;
      $("[data-enrol-title]", enrol).textContent = ctx.wait ? "Join the waitlist" : "Reserve your spot";
      $("[data-enrol-lead]", enrol).textContent = ctx.wait
        ? "Enrolment opens on the 1st of every month. Leave your details and I'll message you when it does."
        : "Leave your details and I'll send you a secure payment link.";
      $("[data-enrol-submit]", enrol).textContent = ctx.wait ? "Join on WhatsApp" : "Reserve on WhatsApp";
      $("[data-enrol-small]", enrol).textContent = ctx.wait
        ? "This opens WhatsApp with your details filled in. No payment needed for the waitlist."
        : "This opens WhatsApp with your details filled in.";
      $("[data-enrol-batch]", enrol).hidden = k !== "hw";
      document.querySelectorAll("dialog[open]").forEach((o) => o.close());
      enrol.showModal(); document.documentElement.style.overflow = "hidden";
      return true;
    };
    $$("[data-pay]").forEach((a) => {
      a.addEventListener("click", (e) => {
        const p = plan[a.dataset.pay]; if (!p) return;
        if ((p.wait || !p.pay) && openEnrol(a.dataset.pay)) e.preventDefault();
      });
    });

    if (enrol) {
      enrol.addEventListener("close", () => { if (!document.querySelector("dialog[open]")) document.documentElement.style.overflow = ""; });
      enrol.addEventListener("click", (e) => { if (e.target === enrol) enrol.close(); });
      enrol.querySelectorAll("[data-close]").forEach((c) => c.addEventListener("click", () => enrol.close()));
      $("[data-enrol-form]", enrol)?.addEventListener("submit", (e) => {
        e.preventDefault();
        const f = new FormData(e.target);
        const msg = `Hi Agrim, I'd like to ${ctx.wait ? "join the waitlist for" : "reserve a spot in"} ${ctx.name}.\n\nName: ${f.get("name")}\nWhatsApp: ${f.get("phone")}${ctx.k === "hw" ? `\nBatch: ${f.get("batch")}` : ""}\nMain goal: ${f.get("goal")}`;
        window.open(wa(msg), "_blank", "noopener");
        enrol.close();
      });
    }
  })();

  document.querySelectorAll("[data-year]").forEach((n) => (n.textContent = new Date().getFullYear()));
  requestAnimationFrame(() => document.documentElement.classList.add("is-loaded"));
})();

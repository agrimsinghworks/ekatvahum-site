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
  addEventListener("keydown", (e) => { if (e.key === "Escape" && menu && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  matchMedia("(min-width:1241px)").addEventListener("change", (e) => { if (e.matches && menu && !menu.hidden) setMenu(false); });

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

  /* ---------- WHY INTEGRATE ----------
     The scroll position is the timeline: 0 when the section comes in, 1 when it lets go. Scroll back and it plays back.
     Without JS, or with reduced motion, everything simply shows. */
  const why = document.querySelector("[data-why]");
  if (why) {
    const $w = (q) => why.querySelector(q), stage = $w(".why__stage"), grid = $w(".why__g"), pic = $w(".why__p"), inn = $w(".why__in");
    const btns = [...why.querySelectorAll("[data-w]")], lis = btns.map((b) => b.parentNode), end = $w(".why__end"), lead = $w(".lead");
    // [progress, light x, light y, light size, darkness, zoom, part of the photo to centre when a phone crops it]: mind, body, spirit, then the whole person
    const LIGHT = [[0, 52, 30, 60, 0, 1, 34], [.09, 52, 30, 25, 1, 1.1, 34], [.27, 52, 30, 25, 1, 1.12, 34], [.36, 53, 72, 33, 1, 1.06, 66], [.51, 53, 72, 33, 1, 1.08, 66], [.6, 53, 47, 27, 1, 1.1, 43], [.75, 53, 47, 27, 1, 1.12, 43], [.85, 53, 55, 110, 0, 1, 42]];
    const TEXT = [[.09, .25], [.34, .49], [.58, .73]], END = [.8, .92], REST = [.27, .51, .75];
    const seg = (p, a, b) => clamp((p - a) / (b - a)), ease = (t) => t * t * (3 - 2 * t);
    const light = (p) => { let i = 1; while (i < LIGHT.length - 1 && p > LIGHT[i][0]) i++; const a = LIGHT[i - 1], b = LIGHT[i], t = ease(seg(p, a[0], b[0])); return a.map((v, k) => v + (b[k] - v) * t); };
    let slack = 0, H = 0;
    const draw = (p) => {
      const [, x, y, r, dark, zoom, mid] = light(p), set = (n, o) => { for (const k in o) n.style.setProperty(k, o[k]); };
      set(pic, { "--lx": `${x}%`, "--ly": `${y}%`, "--lr": `${r}%`, "--dark": dark, "--z": slack ? 1 + (zoom - 1) * .35 : zoom, "--y": `${-clamp((mid / 100) * H - (H - slack) / 2, 0, slack)}px`,
        "--l1": ease(seg(p, .27, .36)), "--l2": ease(seg(p, .51, .6)), "--l3": ease(seg(p, .75, .85)), "--d1": seg(p, .05, .1), "--d2": seg(p, .33, .37), "--d3": seg(p, .57, .61) });
      lis.forEach((li, i) => set(li, { "--p": seg(p, ...TEXT[i]), "--x": seg(p, REST[i], REST[i] + .05) }));
      set(end, { "--p": seg(p, ...END) }); set(lead, { "--x": seg(p, .04, .09) });
      const on = p < .06 ? "start" : p < .31 ? "mind" : p < .55 ? "body" : p < .78 ? "spirit" : "all";
      if (why.dataset.on !== on) { why.dataset.on = on; btns.forEach((b) => b.dataset.w === on ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")); }
    };
    if (reduce) btns.forEach((b, i) => b.addEventListener("click", () => draw(why.dataset.on === b.dataset.w ? 1 : REST[i])));
    else {
      // Words arrive one after another; the sentence still reads as one for screen readers
      const split = (el, host) => { let w = 0; (function walk(n) { [...n.childNodes].forEach((c) => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.data.split(/(\s+)/).forEach((t) => { if (!t.trim()) return f.append(t); const i = document.createElement("i"); i.textContent = t; i.style.setProperty("--w", w++); f.append(i); }); c.replaceWith(f); } else walk(c); }); })(el); host.style.setProperty("--n", w); };
      lis.forEach((li) => split(li.querySelector("span"), li)); split(end.querySelector("p"), end);
      let cur = 0, last = 0, raf = 0, pinned = false, near = true;
      const lead0 = () => innerHeight * .45;                                                  // starts just before the section locks in place
      const target = () => { const r = why.getBoundingClientRect(); return clamp(pinned ? (lead0() - r.top) / (r.height - stage.offsetHeight + lead0()) : (innerHeight * .6 - r.top) / (r.height * .7)); };
      const tick = (now) => {
        const t = target(), dt = Math.min(64, now - last || 16); last = now;
        cur += (t - cur) * (1 - Math.exp(-dt / 80)); if (Math.abs(t - cur) < .0008) cur = t;   // a short glide, so a notchy mouse wheel still looks smooth
        draw(cur); raf = cur === t ? 0 : requestAnimationFrame(tick);
      };
      const kick = () => { if (!raf && near) { last = 0; raf = requestAnimationFrame(tick); } };
      const measure = () => {
        why.classList.add("is-live", "is-pin");
        const cs = getComputedStyle(stage);
        pinned = grid.scrollHeight <= stage.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) + 1 && pic.offsetHeight > 170;        // too short a screen: don't hold, just follow the scroll
        why.classList.toggle("is-pin", pinned);
        H = inn.offsetHeight; slack = Math.max(0, H - pic.offsetHeight); kick();
      };
      const goTo = (p) => { if (pinned) scrollTo({ top: scrollY + why.getBoundingClientRect().top - lead0() + p * (why.offsetHeight - stage.offsetHeight + lead0()), behavior: "smooth" }); };
      btns.forEach((b, i) => b.addEventListener("click", () => goTo(REST[i])));
      why.addEventListener("focusin", (e) => { if (!e.target.matches(":focus-visible")) return; const i = btns.indexOf(e.target); goTo(i < 0 ? .96 : REST[i]); });
      measure(); cur = target(); draw(cur);
      let vw = innerWidth, vh = innerHeight;
      addEventListener("resize", () => { if (innerWidth === vw && Math.abs(innerHeight - vh) < 120) return kick(); vw = innerWidth; vh = innerHeight; measure(); });   // ignore a phone's address bar sliding away
      if (document.fonts) document.fonts.ready.then(measure);
      addEventListener("load", measure);
      new IntersectionObserver(([e]) => { near = e.isIntersecting; if (near) kick(); else { cur = target(); draw(cur); } }, { rootMargin: "30%" }).observe(why);
      addEventListener("scroll", kick, { passive: true });
    }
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
  document.querySelectorAll("[data-swap]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); b.closest("dialog").close(); openSheet(b.dataset.swap); }));
  /* Programme panels: each part comes in, one after another, as you scroll the panel. Plays again every time it opens */
  if (!reduce) document.querySelectorAll(".sheet--cuts").forEach((d) => {
    d.classList.add("is-live");
    d.querySelectorAll(".cut").forEach((c) => c.querySelectorAll(".cut__big,.cut__h,.cut__p,.sheet__pic,li,.loop__back,.d60__chk,.free,.plan,.week,.sheet__small").forEach((n, i) => n.style.setProperty("--i", i)));
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add("is-in"); }), { root: d, rootMargin: "0px 0px -14% 0px" });
    d.querySelectorAll(".cut").forEach((c) => io.observe(c));
    d.addEventListener("close", () => d.querySelectorAll(".cut").forEach((c) => { c.classList.remove("is-in"); io.unobserve(c); io.observe(c); }));
  });
  document.querySelectorAll("dialog.sheet").forEach((d) => {
    d.addEventListener("close", () => {
      if (!document.querySelector("dialog[open]")) document.documentElement.style.overflow = "";
      if (location.hash === `#${d.id}`) history.replaceState(null, "", location.pathname + location.search);
    });
    d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
    d.querySelectorAll("[data-close]").forEach((c) => c.addEventListener("click", () => d.close()));
  });
  if (/^#(lifestyle-reset|transformation-special|home-workouts)$/.test(location.hash)) {
    (document.getElementById("programmes") || document.getElementById("compare"))?.scrollIntoView();
    openSheet(location.hash.slice(1));
  }

  /* ---------- TOGGLES: a link to something inside a closed toggle opens it first ---------- */
  const openTog = (hash) => { const t = hash.length > 1 && document.getElementById(hash.slice(1)), d = t && t.closest("details.tog"); if (d) d.open = true; return d && t; };
  document.addEventListener("click", (e) => { const a = e.target.closest('a[href^="#"]'); if (a) openTog(a.getAttribute("href")); }, true);
  addEventListener("hashchange", () => openTog(location.hash)?.scrollIntoView());
  if (openTog(location.hash)) addEventListener("load", () => document.getElementById(location.hash.slice(1))?.scrollIntoView());

  /* ---------- TABS (question groups). Without JS every group simply shows ---------- */
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
    list.hidden = false;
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
      const wr = workSec && workSec.getBoundingClientRect();
      const inWork = wr && wr.top < innerHeight * 0.85 && wr.bottom > innerHeight * 0.15;
      sticky.classList.toggle("is-shown", y > innerHeight * 0.8 && !(webSec && webSec.getBoundingClientRect().bottom > innerHeight * 0.4) && !nearEnd && !inWork);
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
    const one = card ? card.offsetWidth + 16 : 300;
    strip.scrollBy({ left: one * (strip.classList.contains("tf-strip--wall") ? Math.max(1, Math.floor(strip.clientWidth / one) - 1) : 1) * +b.dataset.tf, behavior: reduce ? "auto" : "smooth" });
  }));
  const rvRow = document.querySelector(".rv-row");
  document.querySelectorAll("[data-rv]").forEach((b) => b.addEventListener("click", () => {
    rvRow.scrollBy({ left: (rvRow.firstElementChild.offsetWidth + 16) * +b.dataset.rv, behavior: reduce ? "auto" : "smooth" });
  }));
  const fBtns = [...document.querySelectorAll("[data-f]")];
  fBtns.forEach((b) => b.addEventListener("click", () => {
    fBtns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    strip.querySelectorAll(".tf").forEach((c) => { c.hidden = b.dataset.f !== "all" && !(c.dataset.g || "").split(" ").includes(b.dataset.f); });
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
  const STORIES = {"kasturi": {"n": "Kasturi Pawar", "ba": "75 → 61 kg", "t": "24 weeks", "q": ["Agrim made me understand the importance of nutrition along with weight loss in order to make it a lifestyle approach rather than a short term transformation", "I felt much active and lighter day by day and never felt this stronger!"]}, "ashutosh": {"n": "Ashutosh Kumar", "ba": "68 → 60.5 kg", "t": "40 weeks", "q": ["There were so many times I wanted to quit, but Agrim was always there, pushing me, motivating me, and reminding me of my “why.”", "This isn't just about physical change; it's about mental strength and a new sense of confidence."]}, "rachana": {"n": "Rachana Sharma", "ba": "80+ → 68 kg", "t": "8 months", "q": ["It has been a wonderful experience learning with Agrim. He calls regularly and checks up progress."]}, "nine-months": {"n": "Tejeshwar Singh", "ba": "118 → 99 kg", "t": "9 months", "q": ["I enrolled under Agrim and I think it was one of the decisions I'm proud of."]}, "kruti": {"n": "Kruti Shah", "ba": "67 → 56 kg", "t": "24 weeks", "q": ["He helped me to start with very easy meal preps and later weeks shifted to meal planning.", "happy to fit in my old clothes which were crying from my cupboard as I wasn't able to fit into them for so long"]}, "raghvendra": {"n": "Raghvendra Singh", "ba": "76.4 → 68 kg", "t": "3 months", "q": ["Hard work pays off! … I'm amazed at how far I've come again on my fitness journey."]}, "dafna": {"n": "Dafna Davis", "ba": "77.5 → 65.4 kg", "t": "4 months", "q": ["As a mom of 2 boys, managing everything was tough. There was situations I couldn't go to workout. But i can guarantee if you have a goal we can achieve it in any situation."]}, "abhinandan": {"n": "Abhinandan Das", "ba": "90 → 74 kg", "t": "6 months", "q": ["the first thing he made me understand was that our diet is main contributing factor behind our gaining and losing weight", "I had cravings but this was for the initial 2-3 weeks only"]}, "harshit": {"n": "Harshit Sood", "ba": "80 → 70.2 kg", "t": "14 weeks", "q": ["Today, I don't just see the number on the scale go down… I see a stronger, more confident, more focused version of myself in the mirror."]}, "shubham": {"n": "Shubham Chitkara", "ba": "68.2 → 62.8 kg", "t": "70 days", "q": ["most of my day is spent sitting in front of a computer screen", "I have become so much more active in my daily life that I can't get through my day without some physical activity"]}, "aditya": {"n": "Aditya Agrawal", "ba": "101 → 90 kg", "t": "2 months", "q": ["Its takes only two month too lose 11kg even I have not been able to workout and the diet has been extremely good for me."]}, "rahul": {"n": "Rahul Goel", "ba": "73 → 67 kg", "t": "4 months", "q": ["I am blessed to have lost that much fat it wasn't even that difficult just had to follow my coach plan as a discipline"]}, "nirav": {"n": "Nirav Barot", "ba": "81 → 71 kg", "t": "4 months", "q": ["Despite the injury, I'm stoked with the results.", "Thank you so much for the discipline and the plan that made it possible to look 25 again."], "np": 1}, "rohit": {"n": "Rohit Payal", "ba": "77 → 63 kg", "t": "5 months", "q": ["The rule is simple tick the boxes like sleep, water, diet and exercise and results will follow.", "I do feel more energetic as I do have a 4 year old son who wants to stay out when not at school."], "np": 1}, "avinash": {"n": "Avinash Pise", "ba": "128 → 99 kg", "t": "8 months", "q": ["Till now I not only lost fat from my body but gained confidence and strength."], "np": 1}, "abdul": {"n": "Abdul Sattar", "ba": "89.8 → 73.7 kg", "t": "12 weeks", "q": ["There were days when I wanted to give up, but his constant motivation and unwavering belief in me kept me going."], "np": 1}, "monika": {"n": "Monika Sanghvi", "ba": "69 → 63 kg", "t": "4 months", "q": ["I sleep better, and most importantly, I have regained my confidence."], "np": 1}, "shivam": {"n": "Shivam", "ba": "91.7 → 82.3 kg", "t": "6 months", "q": ["This has been the best I have been in Years. I don't even remember when I was this fit in past 10 years"], "np": 1}, "rahuls": {"n": "Rahul Shirpure", "ba": "68.5 → 61.1 kg", "t": "12 weeks", "q": ["This journey was not easy as I was working for 9 hours a day, preparing my meals, exercising regularly, studying, and managing my personal life too."], "np": 1}, "vidiya": {"n": "Vidiya", "ba": "95 → 87 kg", "t": "6 months", "q": ["I've seen significant changes not just on the scale, but in my overall energy and a mindset to continue this journey independently."], "np": 1}, "sumitb": {"n": "Sumit Bankar", "ba": "82.9 → 70.3 kg", "t": "12 weeks", "q": ["I have realized that the greatest obstacle in my path was often my own self-doubt."], "np": 1}, "harry": {"n": "Harry", "ba": "78 → 64.9 kg", "t": "5 months", "q": ["Agrim is the most calm and reliable person", "One thing I have learnt is consistency and discipline beats everything else."], "np": 1}, "jitendra": {"n": "Jitendra Singh Nathawat", "ba": "97 → 79 kg", "t": "", "q": ["In this journey not only lose my weights but I also gain Knowledge about fitness and Healthy diet, health lifestyle"], "np": 1}, "simran": {"n": "Simran Jain", "ba": "88.6 → 81.5 kg", "t": "3 months", "q": ["Thank you for being more than just a fitness coach but also a source of motivation and inspiration."], "np": 1}, "abhishek": {"n": "Abhishek", "ba": "90 → 79 kg", "t": "4 months", "q": ["Journey from 90 kgs to 79 kg was interesting and self motivating."], "np": 1}, "rishabh": {"n": "Rishabh Singh Raghuwanshi", "ba": "90 → 80 kg", "t": "10 months", "q": ["My transformation journey was a bit hard for me because of my schedule and my work", "At first i thought transformation is not at all possible with vegetarian meal plans but Agrim made it possible"], "np": 1}, "jasjeet": {"n": "Jasjeet Singh", "ba": "79 → 82 kg", "t": "6 months", "q": ["Who said you can't build a great body while having fun, socialising, eating the food you love and spending time with your friends and family."], "np": 1}, "karunnesh": {"n": "Karunnesh Sharma", "ba": "86 → 75 kg", "t": "9 months", "q": ["Everything happens Gradually, it's not one day which made 86 kg (Jan 2023) & it's not one which made me 75 kgs today."], "np": 1}, "lokesh": {"n": "Lokesh Sharma", "ba": "94.4 → 80 kg", "t": "", "q": ["I wanted to have 6 packs in my body but due to no knowledge of proper diet I always carry 1 big family pack."], "np": 1}, "ujjwal": {"n": "Ujjwal Kumar", "ba": "93 → 84 kg", "t": "7 months", "q": ["Despite my initial doubts and hesitations, his encouragement and tailored guidance propelled me forward."], "np": 1}, "divya": {"n": "Divya Sanghvi", "ba": "63.6 → 59.7 kg", "t": "", "q": ["Agrim did more than fix my diet he instilled habits that stayed."], "np": 1}, "aashim": {"n": "Aashim", "ba": "84 → 77.8 kg", "t": "10 weeks", "q": ["This is just starting of journey, will post on next milestone."], "np": 1}, "sumitc": {"n": "Sumit Chauhan", "ba": "70 → 66 kg", "t": "2.5 months", "q": ["He is always motivating and being practical at the same time which makes the whole process of elevating overall fitness."], "np": 1}, "deepa": {"n": "Deepa", "ba": "Now 75 kg", "t": "6 months", "q": ["6 Months transformation journey.. Happy to see myself like this"], "np": 1}, "preeti": {"n": "Preeti Grover Mahajan", "ba": "4 kg less", "t": "8 weeks", "q": ["After I enrolled with Agrim, I have lost 4 kgs in just 8 weeks and have become leaner than before."], "np": 1}, "sathish": {"n": "Sathish Gajula", "ba": "2023 → 2024", "t": "1 year", "q": ["Small steps really add up when you're consistent.", "It's been a year of ups and downs, but he's been there every step of the way whenever I needed support!"], "np": 1}, "mahima": {"n": "Mahima Bhatnagar Tyagi", "ba": "June → Aug", "t": "2 months", "q": ["Continuous improvement is better than delayed perfection"], "np": 1}, "shoubhik": {"n": "Shoubhik Roy", "ba": "Week 1 → Week 12", "t": "3 months", "q": ["In a span of 3 months, everyone will have their good or bad days."], "np": 1}, "shilpi": {"n": "Shilpi Vachhani", "ba": "Before → after", "t": "", "q": ["This small change in my body helped me realise that yes even I could do it"], "np": 1}, "gaurhav": {"n": "Gaurhav Gambhir", "ba": "Before → after", "t": "", "q": ["Everyone around me is just amazed to see my transformation at this age of 40 plus."], "np": 1}};
  const storyDlg = document.getElementById("story");
  const storyKeys = () => [...document.querySelectorAll(".tf:not([hidden]) [data-story]")].map((b) => b.dataset.story);
  let storyCur = null;
  const showStory = (k) => {
    const d = STORIES[k]; if (!d) return;
    storyCur = k;
    const img = storyDlg.querySelector(".story__img img");
    img.src = `assets/img/proof/k-${k}.webp?v=3`; img.alt = `${d.n}, before and after`;
    storyDlg.querySelector("#story-name").textContent = d.n;
    storyDlg.querySelector("[data-s-ba]").textContent = d.ba;
    storyDlg.querySelector("[data-s-t]").textContent = d.t ? (d.ba.includes("→ after") ? d.t : `in ${d.t}`) : "";
    storyDlg.querySelector("[data-s-post]").hidden = !!d.np;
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
    proofImg.src = `assets/img/proof/s-${storyCur}.webp`;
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
  /* ---------- FUNNEL EVENTS: see README, "Measuring the funnel" ----------
     Sends an event name and, at most, which programme it was about. Never names, numbers, goals or health details.
     With no Pixel ID (and no other analytics listening for "ekat:track") nothing leaves the browser. */
  const STANDARD = ["Contact", "Lead", "InitiateCheckout"];
  const track = (name, programme) => {
    const data = programme ? { content_name: programme } : {};
    document.dispatchEvent(new CustomEvent("ekat:track", { detail: { name, ...data } }));
    if (window.fbq) window.fbq(STANDARD.includes(name) ? "track" : "trackCustom", name, data);
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a"); if (a && a.href.startsWith("https://wa.me/")) track("Contact");
  });
  if (document.body.dataset.page) track(document.body.dataset.page);

  /* ---------- START DATES: from enrol-config.js. The number of places left isn't shown; a full month moves to the next ---------- */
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
    const date = say(start);
    return { full, date, month: date.slice(2), hw: say(next), was };
  })();
  (() => {
    const put = (q, t) => document.querySelectorAll(q).forEach((n) => (n.textContent = t));
    const { full, date, month } = slot;
    put("[data-slot-date]", date);
    if (full) document.querySelectorAll('[data-pay="reset"] [data-pay-label]').forEach((n) => (n.textContent = `Reserve my ${month} place`));
  })();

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

  /* ---------- ENQUIRY + BEFORE YOU PAY: the same two panels on every page ----------
     [data-enquire="reset|bt|hw|consult|team|unsure"] opens the enquiry form.
     [data-pay="reset|bt|hw|consult"] shows the start date, price and refund terms first, then Razorpay.
     Nothing is stored or sent by the website: the visitor sends the message from WhatsApp or email. */
  (() => {
    const C = window.EKAT || {}, K = C.consult || {}, R = C.reset || {}, H = C.hw || {}, B = C.bt || {};
    const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
    const plan = {
      reset: { name: "Lifestyle Reset", price: R.price, pay: R.payUrl, wait: !!R.waitlist, coupon: R.coupon, levels: R.levels || {} },
      hw: { name: "Integrative Home Workouts", price: H.price, pay: H.payUrl, wait: !!H.waitlist, coupon: H.coupon },
      bt: { name: "Transformation Special", price: B.price, pay: B.payUrl || wa(`Hi Agrim, I'd like to join Transformation Special (3 months, ${B.price}). Please send me the payment link.`), ask: !B.payUrl, wait: !!B.waitlist, coupon: B.coupon },
      consult: { name: "Clarity Session", price: K.price, pay: K.payUrl, wait: !!K.waitlist },
      unsure: { name: "Not sure yet" },
      team: { name: "A session for my team" },
    };
    ["reset", "bt", "hw", "consult"].forEach((k) => plan[k].price && $$(`[data-price="${k}"]`).forEach((n) => (n.textContent = plan[k].price)));

    $$("[data-price-l]").forEach((n) => { const l = plan.reset.levels[n.dataset.priceL]; if (l) n.textContent = l.price; });
    const x = '<button class="sheet__close" type="button" data-close aria-label="Close"><svg aria-hidden="true"><use href="#i-x"/></svg></button>';
    const arrow = '<span class="btn__icon" aria-hidden="true"><svg><use href="#i-arrow"/></svg></span>';
    const coupon = (id) => `<div class="cpn" data-cpn="${id}" hidden>
    <button class="textlink" type="button" data-c-open aria-expanded="false" aria-controls="${id}-box">Have a coupon code?</button>
    <div class="cpn__box" id="${id}-box" hidden><label for="${id}-in">Coupon code</label>
      <div class="cpn__row"><input id="${id}-in" type="text" maxlength="30" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go" aria-describedby="${id}-err"><button class="cpn__btn" type="button" data-c-apply>Apply</button></div>
      <p class="err" id="${id}-err" role="alert"></p></div>
    <p class="cpn__ok" data-c-ok tabindex="-1" hidden><span></span> <button class="textlink" type="button" data-c-remove>Remove</button></p>
  </div>`;
    const opts = (a) => a.map((t) => `<option>${t}</option>`).join("");
    document.body.insertAdjacentHTML("beforeend", `
<dialog class="sheet" id="before-you-pay" aria-labelledby="pay-title"><div class="sheet__inner">${x}
  <p class="pcard__kicker" data-p-name></p>
  <h2 class="sheet__title" id="pay-title">Before you pay</h2>
  <fieldset class="len" data-p-len hidden><legend>Which level are you paying for?</legend><div class="len__g">
    <label><input type="radio" name="p-level" value="1" checked><span><b>Level 1</b><small>2 months</small><strong data-l="1"></strong></span></label>
    <label><input type="radio" name="p-level" value="2"><span><b>Level 2</b><small>4 months</small><strong data-l="2"></strong></span></label>
    <label><input type="radio" name="p-level" value="3"><span><b>Level 3</b><small>6 months</small><strong data-l="3"></strong></span></label></div>
    <p class="len__n" data-p-new>New here? Level 1 is where everyone starts.</p></fieldset>
  <div class="gate" data-p-gate hidden><label><input type="checkbox" id="p-done" aria-describedby="p-done-err"><span data-p-done></span></label><p class="err" id="p-done-err" role="alert"></p></div>
  <div class="opt" data-p-opt hidden><p class="opt__t"><b>Free</b> An assessment with a senior sports physio</p>
    <p class="opt__p">One to one. They check where it hurts and how you move. Want it? Choose yes or no in the payment form. The price is the same either way.</p></div>
  <dl class="terms" data-p-terms></dl>
  ${coupon("cp-pay")}
  <p class="sheet__small">This is wellbeing coaching. It doesn't replace a doctor, a psychologist or emergency care. If you have a medical condition, new pain, or you're pregnant, ask me first.</p>
  <div class="terms__go"><a class="btn btn--pay" data-p-go target="_blank" rel="noopener"><span data-p-label></span> ${arrow}</a>
  <button class="textlink" type="button" data-p-ask>Ask me a question first</button></div>
</div></dialog>
<dialog class="sheet" id="enquiry" aria-labelledby="enq-title"><div class="sheet__inner">${x}
  <div data-e-ask>
    <p class="pcard__kicker" data-e-kicker></p>
    <h2 class="sheet__title" id="enq-title" data-e-title tabindex="-1"></h2>
    <p class="sheet__lead" data-e-lead></p>
    ${coupon("cp-enq")}
    <form class="enrol" data-e-form novalidate>
      <div class="fld"><label for="e-name">Your name</label><input id="e-name" name="name" autocomplete="name" required maxlength="80" aria-describedby="e-name-err"><p class="err" id="e-name-err"></p></div>
      <div class="fld" data-e-team><label for="e-org">Company</label><input id="e-org" name="company" autocomplete="organization" maxlength="100" aria-describedby="e-org-err"><p class="err" id="e-org-err"></p></div>
      <div class="fld"><label for="e-phone">WhatsApp number</label><input id="e-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required maxlength="24" aria-describedby="e-phone-hint e-phone-err"><p class="hint" id="e-phone-hint">Outside India? Start with your country code, like +44.</p><p class="err" id="e-phone-err"></p></div>
      <div class="fld"><label for="e-email">Email</label><input id="e-email" name="email" type="email" autocomplete="email" inputmode="email" required maxlength="120" aria-describedby="e-email-err"><p class="err" id="e-email-err"></p></div>
      <div class="fld" data-e-solo><label for="e-prog">Programme</label><select id="e-prog" name="programme"><option value="unsure">I'm not sure yet</option><option value="reset">Lifestyle Reset</option><option value="bt">Transformation Special</option><option value="hw">Integrative Home Workouts</option><option value="consult">Clarity Session</option></select></div>
      <div class="fld" data-e-solo><label for="e-goal">What do you want to change most?</label><select id="e-goal" name="goal" required aria-describedby="e-goal-err"><option value="">Choose one</option>${opts(["Less stress", "Lose fat", "Sleep better", "More energy", "Get stronger", "Move without stiffness", "Something else"])}</select><p class="err" id="e-goal-err"></p></div>
      <div class="fld" data-e-team><label for="e-need">What does your team need?</label><select id="e-need" name="need">${opts(["Not sure yet", "Stress management workshop", "Leadership wellness session", "Movement and exercise sessions", "Health education talk", "A programme over several weeks"])}</select></div>
      <div class="fld"><label for="e-how">How should I reply?</label><select id="e-how" name="how">${opts(["WhatsApp message", "Phone call", "Email"])}</select></div>
      <p class="sheet__small" data-e-note></p>
      <p class="err err--all" role="alert" data-e-all></p>
      <button class="btn btn--pay" type="submit"><span data-e-submit></span> ${arrow}</button>
    </form>
  </div>
  <div class="sent" data-e-sent hidden>
    <p class="pcard__kicker">One step left</p>
    <h2 class="sheet__title" tabindex="-1" data-e-done>Press send in WhatsApp</h2>
    <p class="sheet__lead">Your message is written and waiting there. It reaches me only when you press send.</p>
    <pre class="sent__msg" data-e-msg></pre>
    <div class="sent__go"><a class="btn btn--pay" data-e-wa target="_blank" rel="noopener">Open WhatsApp again ${arrow}</a>
    <a class="textlink" data-e-mail>Send it by email instead</a>
    <button class="textlink" type="button" data-e-edit>Change my answers</button></div>
  </div>
</div></dialog>`);

    const payDlg = $("#before-you-pay"), enq = $("#enquiry"), form = $("[data-e-form]", enq);
    const swap = (d) => { $$("dialog[open]").forEach((o) => o.close()); d.showModal(); d.scrollTop = 0; document.documentElement.style.overflow = "hidden"; };
    [payDlg, enq].forEach((d) => {
      d.addEventListener("close", () => { if (!$("dialog[open]")) document.documentElement.style.overflow = ""; });
      d.addEventListener("click", (e) => { if (e.target === d || e.target.closest("[data-close]")) d.close(); });
    });

    /* Coupon codes. The code's fingerprint is checked against enrol-config.js, and the first part of
       the fingerprint is the address of the discounted Razorpay page, so neither is readable in this site's code. */
    const cid = (k) => (k === "reset" && level > 1 ? `reset${level}` : k), owner = (id) => (/^reset[23]$/.test(id) ? { ...(plan.reset.levels[id.slice(-1)] || {}), name: `Level ${id.slice(-1)} of the Lifestyle Reset` } : plan[id] || {});
    const used = {}, cpPay = $('[data-cpn="cp-pay"]'), cpEnq = $('[data-cpn="cp-enq"]');
    const print = async (k, code) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`ekatvahum:${k}:${code}`)))].map((n) => n.toString(16).padStart(2, "0")).join("");
    const setCpn = (box, k) => {
      const c = used[k], show = !!owner(k).coupon;
      box.hidden = !show; box.dataset.k = k;
      $("[data-c-open]", box).hidden = !!c; $("[data-c-open]", box).setAttribute("aria-expanded", "false");
      $(".cpn__box", box).hidden = true; $("input", box).value = ""; cpnErr(box, "");
      $("[data-c-ok]", box).hidden = !c;
      if (c) $("[data-c-ok] span", box).textContent = `${c.code} applied. You save ${c.off}.`;
    };
    const cpnErr = (box, msg) => { $(".err", box).textContent = msg; $("input", box).setAttribute("aria-invalid", String(!!msg)); };
    const tryCode = async (box) => {
      const k = box.dataset.k, code = $("input", box).value.toUpperCase().replace(/\s+/g, ""), fail = (m) => { cpnErr(box, m); $("input", box).focus(); };
      if (!code) return fail("Please type your code.");
      let hit = null, h = "";
      try {
        for (const n of ["reset", "reset2", "reset3", "bt", "hw", "consult"]) {
          if (!owner(n).coupon) continue;
          const t = await print(n, code);
          if (t.endsWith(owner(n).coupon.check)) { hit = n; h = t; break; }
        }
      } catch (e) { return fail("I couldn't check the code in this browser. Message me on WhatsApp and I'll send you the right link."); }
      if (box.dataset.k !== k || !box.closest("dialog").open) return;
      if (!hit) return fail("This code doesn't work. Check the spelling, or ask me for a new one.");
      if (hit !== k) return fail(`This code is for ${owner(hit).name}.`);
      used[k] = { code, price: owner(k).coupon.price, off: owner(k).coupon.off, pay: `https://rzp.io/rzp/ekatvahum-${h.slice(0, 12)}` };
      track("CouponApplied", k);
      box === cpEnq ? openPay(k) : fillPay(payKey);
      $("[data-c-ok]", cpPay).focus({ preventScroll: true });
    };
    [cpPay, cpEnq].forEach((box) => {
      $("[data-c-open]", box).addEventListener("click", (e) => { const b = $(".cpn__box", box); b.hidden = !b.hidden; e.currentTarget.setAttribute("aria-expanded", String(!b.hidden)); if (!b.hidden) $("input", box).focus(); });
      $("[data-c-apply]", box).addEventListener("click", () => tryCode(box));
      $("input", box).addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); tryCode(box); } });
      $("input", box).addEventListener("input", () => cpnErr(box, ""));
      $("[data-c-remove]", box).addEventListener("click", () => {
        const k = box.dataset.k; delete used[k];
        if (owner(k).wait) openEnq(k); else { fillPay(payKey); $("[data-c-open]", box).focus(); }
      });
    });

    /* Before you pay */
    let payKey = null, level = 1;
    const done = $("#p-done", payDlg), doneErr = (t) => { $("#p-done-err", payDlg).textContent = t; done.setAttribute("aria-invalid", String(!!t)); };
    const fillPay = (k) => {
      const p = plan[k], next = k === "reset" && level > 1 ? p.levels[level] : null, c = used[cid(k)]; payKey = k;
      const lens = Object.keys(p.levels || {}).length > 0, offer = ((k === "reset" && !next) || k === "hw") && !(c && p.coupon.noPhysio);
      $("[data-p-len]", payDlg).hidden = !lens;
      if (lens) $$("input[name=p-level]", payDlg).forEach((r) => { r.checked = +r.value === level; $(`[data-l="${r.value}"]`, payDlg).textContent = r.value === "1" ? p.price : p.levels[r.value].price; });
      $("[data-p-new]", payDlg).hidden = !!next; $("[data-p-gate]", payDlg).hidden = !next; if (+done.dataset.l !== level) done.checked = false; done.dataset.l = level; doneErr("");
      if (next) $("[data-p-done]", payDlg).textContent = `I've finished Level ${level - 1} with Agrim, and we've done the review.`;
      $("[data-p-opt]", payDlg).hidden = !offer;
      $("[data-p-name]", payDlg).textContent = p.name;
      const when = {
        reset: next ? "We fix the date together in your review, within 30 days of finishing the last level." : `${slot.date}.${slot.full ? ` ${slot.was} is full, so this pays for the next group.` : ""} If the last place goes just before you pay, yours is kept for the next month, or you can have your money back.`,
        hw: "Any day you like. Classes are live at 8 am IST, Monday to Friday. Your 8 weeks begin with your first class.",
        bt: "We fix your start date together. I message you on WhatsApp within 24 hours of your payment.",
        consult: "We choose a time together. I message you on WhatsApp within 24 hours of your payment.",
      }[k];
      const get = {
        reset: `${next ? next.adds : "Level 1, food and movement"}. 10 one-to-one video sessions of 45 minutes over ${next ? next.months : 2} months, all with me. Your own food and workout plans, changed as you go, and a check-in every weekday.`,
        hw: `40 live classes over 8 weeks in a group of up to 5.${offer ? "" : " This price doesn't include the physio assessment."}`,
        bt: "3 months, one to one with me, to lose weight and gain muscle. Your own food and workout plans, a 20-minute progress call every week, and a check-in Monday to Friday. Best if you're intermediate or advanced and have transformed yourself before.",
        consult: "One video call with me, 45 to 55 minutes.",
      }[k];
      const rows = [["You get", get], [k === "consult" ? "When" : k === "bt" ? "You start" : "You start on", when], ["Price", next && !c ? `${next.price}, one payment for Level ${level}` : c ? `${c.price}, one payment. The full price is ${(next || p).price}, and your code takes off ${c.off}.` : `${p.price}, one payment${k === "reset" ? " for Level 1. Nothing more to pay unless you choose Level 2 later." : ""}`], ["If you cancel", ""]];
      $("[data-p-terms]", payDlg).replaceChildren(...rows.flatMap(([t, v]) => {
        const a = document.createElement("dt"), b = document.createElement("dd"); a.textContent = t; b.textContent = v;
        if (t === "If you cancel") b.innerHTML = 'Full refund within 24 hours of your payment. After that, no refund. <a href="refunds.html">Read the refund terms</a>';
        return [a, b];
      }));
      $("[data-p-label]", payDlg).textContent = (next && !c && !next.payUrl) || p.ask ? "Get the payment link on WhatsApp" : `Pay ${(c || next || p).price} on Razorpay`;
      $("[data-p-go]", payDlg).href = c ? c.pay : next ? next.payUrl || wa(`Hi Agrim, I've finished Level ${level - 1} of the Lifestyle Reset and I'd like to join Level ${level} (${next.months} months, ${next.price}). Please send me the payment link.`) : p.pay;
      setCpn(cpPay, cid(k));
    };
    const openPay = (k) => { fillPay(k); swap(payDlg); track("BeforeYouPay", k); };
    $("[data-p-len]", payDlg).addEventListener("change", (e) => { level = +e.target.value; fillPay("reset"); });
    done.addEventListener("change", () => doneErr(""));
    $("[data-p-go]", payDlg).addEventListener("click", (e) => {
      if (payKey === "reset" && level > 1 && !done.checked) { e.preventDefault(); doneErr(`Please tick this if you've finished Level ${level - 1}. If you're new, choose Level 1 above.`); done.focus(); return; }
      track("InitiateCheckout", payKey);
    });
    $("[data-p-ask]", payDlg).addEventListener("click", () => openEnq(payKey));

    /* Enquiry */
    const f = (n) => form.elements[n];
    let team = false, started = false, busy = false;
    const paint = () => {
      const k = team ? "team" : f("programme").value, wait = !!(plan[k] && plan[k].wait);
      $$("[data-e-team]", form).forEach((n) => (n.hidden = !team));
      $$("[data-e-solo]", form).forEach((n) => (n.hidden = team));
      $("[data-e-kicker]", enq).textContent = team ? "For organisations" : wait ? plan[k].name : "Ask me first";
      $("[data-e-title]", enq).textContent = team ? "Plan a session for your team" : wait ? "Join the waitlist" : "Tell me what you need";
      $("[data-e-lead]", enq).textContent = team ? "Tell me who you are and what your people need. I'll reply with ideas and dates."
        : wait ? `I'll message you as soon as a place opens. There's nothing to pay now.`
        : "I'll tell you which programme fits, or if none of them do. There's nothing to pay now.";
      setCpn(cpEnq, wait ? k : "");
      $("[data-e-submit]", enq).textContent = wait ? "Join on WhatsApp" : "Continue on WhatsApp";
      $("[data-e-note]", enq).innerHTML = `${team ? "" : "Please leave out medical details here. We can talk about those privately. "}This website doesn't save your answers. <a href="privacy.html">How I handle your details</a>`;
    };
    const show = (sent) => { $("[data-e-ask]", enq).hidden = sent; $("[data-e-sent]", enq).hidden = !sent; };
    const setErr = (n, msg) => { const i = f(n), e = document.getElementById(`${i.id}-err`); i.setAttribute("aria-invalid", String(!!msg)); e.textContent = msg; return !msg; };
    const clearAll = () => { ["name", "company", "phone", "email", "goal"].forEach((n) => setErr(n, "")); $("[data-e-all]", enq).textContent = ""; };
    const openEnq = (k) => {
      team = k === "team"; started = false; busy = false;
      if (!team) f("programme").value = plan[k] ? k : "unsure";
      clearAll(); paint(); show(false); swap(enq);
    };
    // Any normal way of typing a number becomes +<country><number>; null means it can't be a real one
    const phone = (raw) => {
      const s = raw.trim(); if (/[^\d+\s().-]/.test(s)) return null;
      let d = s.replace(/\D/g, "");
      if (s.startsWith("+") || s.startsWith("00")) { d = d.replace(/^00/, ""); if (d.startsWith("91")) return /^91[6-9]\d{9}$/.test(d) ? `+${d}` : null; return /^[1-9]\d{7,14}$/.test(d) ? `+${d}` : null; }
      if (/^0?[6-9]\d{9}$/.test(d)) return `+91${d.slice(-10)}`;
      return /^91[6-9]\d{9}$/.test(d) ? `+${d}` : null;
    };
    const check = {
      name: () => setErr("name", f("name").value.trim().length > 1 ? "" : "Please add your name."),
      company: () => setErr("company", !team || f("company").value.trim() ? "" : "Please add your company's name."),
      phone: () => setErr("phone", phone(f("phone").value) ? "" : f("phone").value.trim() ? "This number doesn't look complete. Use 10 digits, or start with your country code." : "Please add your WhatsApp number."),
      email: () => setErr("email", /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f("email").value.trim()) ? "" : f("email").value.trim() ? "This email doesn't look right. It should look like name@example.com." : "Please add your email."),
      goal: () => setErr("goal", team || f("goal").value ? "" : "Please choose one."),
    };
    Object.keys(check).forEach((n) => {
      f(n).addEventListener("blur", () => { if (f(n).value.trim()) check[n](); });
      f(n).addEventListener("input", () => { if (f(n).getAttribute("aria-invalid") === "true") check[n](); });
    });
    f("programme").addEventListener("change", paint);
    form.addEventListener("input", () => { if (!started) { started = true; track("EnquiryStart", team ? "team" : f("programme").value); } });
    form.addEventListener("submit", (e) => {
      e.preventDefault(); if (busy) return;
      const bad = Object.keys(check).filter((n) => !check[n]());
      $("[data-e-all]", enq).textContent = bad.length ? `Please fix ${bad.length === 1 ? "the field" : `the ${bad.length} fields`} marked above.` : "";
      if (bad.length) { f(bad[0]).focus(); return; }
      busy = true;
      const btn = $("button[type=submit]", form), k = team ? "team" : f("programme").value;
      btn.disabled = true; $("[data-e-submit]", enq).textContent = "Opening WhatsApp…";
      const val = (n) => f(n).value.trim().replace(/\s+/g, " ");
      const msg = [
        team ? "Hi Agrim, I'd like to talk about a session for my team." : plan[k].wait ? `Hi Agrim, I'd like to join the waitlist for ${plan[k].name}.` : k === "unsure" ? "Hi Agrim, can you help me choose a programme?" : `Hi Agrim, I'd like to know more about the ${plan[k].name}.`, "",
        `Name: ${val("name")}`, team && `Company: ${val("company")}`, `Phone: ${phone(f("phone").value)}`, `Email: ${val("email")}`,
        team ? `We need: ${val("need")}` : `I want: ${val("goal")}`, `Please reply by: ${val("how")}`,
      ].filter((l) => l !== false).join("\n");
      const url = wa(msg);
      $("[data-e-msg]", enq).textContent = msg;
      $("[data-e-wa]", enq).href = url;
      $("[data-e-mail]", enq).href = `mailto:agrimsinghworks@gmail.com?subject=${encodeURIComponent(team ? "A session for my team" : `Enquiry: ${plan[k].name}`)}&body=${encodeURIComponent(msg)}`;
      window.open(url, "_blank", "noopener");
      track("Lead", k);
      setTimeout(() => { btn.disabled = false; paint(); show(true); enq.scrollTop = 0; $("[data-e-done]", enq).focus({ preventScroll: true }); }, 500);
    });
    $("[data-e-edit]", enq).addEventListener("click", () => { busy = false; show(false); f("name").focus(); });

    $$("[data-enquire]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); openEnq(b.dataset.enquire); }));
    $$("[data-pay]").forEach((a) => {
      const k = a.dataset.pay, p = plan[k]; if (!p) return;
      a.addEventListener("click", (e) => { e.preventDefault(); if (k === "reset") level = +a.dataset.level || 1; track("SelectProgramme", k); (p.wait && !used[k]) || !p.pay ? openEnq(k) : openPay(k); });
    });
  })();

  document.querySelectorAll("[data-year]").forEach((n) => (n.textContent = new Date().getFullYear()));
  requestAnimationFrame(() => document.documentElement.classList.add("is-loaded"));
})();

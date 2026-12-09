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

  // "What do you want to change first?" chips build a WhatsApp message
  const chips = [...document.querySelectorAll(".chip")];
  const send = document.querySelector("[data-feel-send]");
  const updateSend = () => {
    const picked = chips.filter((c) => c.getAttribute("aria-pressed") === "true").map((c) => c.textContent.trim().toLowerCase());
    if (!picked.length) {
      send.classList.remove("is-ready");
      send.innerHTML = 'Pick one or more, then send it to me <span aria-hidden="true">→</span>';
      send.removeAttribute("target");
      send.href = "#programmes";
      return;
    }
    send.classList.add("is-ready");
    send.innerHTML = `Send "${picked.join(", ")}" to Agrim <span aria-hidden="true">→</span>`;
    send.href = wa(`Hi Agrim, I want to work on: ${picked.join(", ")}. Which programme fits me?`);
    send.target = "_blank";
    send.rel = "noopener";
  };
  chips.forEach((c) => c.addEventListener("click", () => {
    c.setAttribute("aria-pressed", c.getAttribute("aria-pressed") === "true" ? "false" : "true");
    updateSend();
  }));
  if (send) updateSend();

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

  /* ---------- MERGE SCENE: four specialists become one plan ---------- */
  const merge = document.querySelector(".merge");
  const dial = document.querySelector(".merge__dial");
  if (dial) {
    for (let i = 0; i < 180; i++) {
      const a = (i / 180) * Math.PI * 2, major = i % 15 === 0;
      const r1 = 470, r2 = major ? 432 : 448;
      el("line", { x1: 500 + r1 * Math.cos(a), y1: 500 + r1 * Math.sin(a), x2: 500 + r2 * Math.cos(a), y2: 500 + r2 * Math.sin(a), class: major ? "major" : "" }, dial);
    }
  }
  let drawMerge = () => {};
  let drawFeedRef = () => {};
  var mergeOn = false;
  if (merge) {
    const canvas = merge.querySelector(".merge__canvas");
    const svg = merge.querySelector(".merge__lines");
    const core = merge.querySelector(".merge__core");
    const you = merge.querySelector(".merge__you");
    const orbs = [...merge.querySelectorAll(".orb")].map((o) => ({
      node: o, w: 0, h: 0,
      s: o.dataset.s.split(",").map(Number),
      e: o.dataset.e.split(",").map(Number),
    }));
    const ring = el("circle", { class: "ring" }, svg);
    const broken = orbs.map(() => el("line", { class: "broken" }, svg));
    const crosses = orbs.map(() => el("path", { class: "cross" }, svg));
    const spokes = orbs.map(() => el("line", { class: "spoke" }, svg));
    const pulses = orbs.map(() => el("circle", { class: "pulse", r: 4 }, svg));
    let W = 0, H = 0, mTop = 0, mH = 0;
    const size = () => {
      W = canvas.clientWidth; H = canvas.clientHeight;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      orbs.forEach((o) => { o.w = o.node.offsetWidth; o.h = o.node.firstElementChild.offsetHeight; });
      mTop = merge.offsetTop; mH = merge.offsetHeight;
    };
    size();
    addEventListener("resize", () => { size(); drawMerge(); });
    addEventListener("load", size);
    const ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    drawMerge = (t = 0) => {
      const raw = reduce ? 1 : clamp((scrollY - mTop) / (mH - innerHeight) * 1.25 - 0.1);
      const p = ease(raw);
      merge.classList.toggle("is-joined", p > 0.55);
      const cx = W / 2, cy = H / 2 - 12;
      const sx = Math.min(W * 0.42, 420), sy = Math.min(H * 0.34, 210);
      const R = Math.max(70, Math.min(W * 0.34, (H - 120) / 2, 180));
      const pts = orbs.map(({ node, s, e, w, h }) => {
        const x = cx + (s[0] * sx) * (1 - p) + (e[0] * R) * p;
        const y = cy + (s[1] * sy) * (1 - p) + (e[1] * R) * p;
        node.style.transform = `translate3d(${(x - w / 2).toFixed(1)}px, ${(y - h / 2).toFixed(1)}px, 0)`;
        return [x, y];
      });
      // dashed "pull" lines from each expert to you, fading out as they join
      pts.forEach(([x, y], i) => {
        const o = clamp(1 - p * 1.8);
        const dx = cx - x, dy = cy - y, d = Math.hypot(dx, dy) || 1, gap = 58;
        const ex = cx - dx / d * gap, ey = cy - dy / d * gap;
        broken[i].setAttribute("x1", x); broken[i].setAttribute("y1", y);
        broken[i].setAttribute("x2", ex); broken[i].setAttribute("y2", ey);
        broken[i].style.opacity = o * 0.8;
        const a = Math.atan2(dy, dx), c = 9;
        crosses[i].setAttribute("d", `M${ex - c * Math.cos(a - .5)} ${ey - c * Math.sin(a - .5)}L${ex} ${ey}L${ex - c * Math.cos(a + .5)} ${ey - c * Math.sin(a + .5)}`);
        crosses[i].style.opacity = o;
        // spokes to the centre draw in
        const sp = clamp((p - 0.45) / 0.45);
        spokes[i].setAttribute("x1", cx); spokes[i].setAttribute("y1", cy);
        spokes[i].setAttribute("x2", cx + (x - cx) * sp); spokes[i].setAttribute("y2", cy + (y - cy) * sp);
        spokes[i].style.opacity = sp;
        // a dot travelling from each discipline into the centre
        const ph = ((performance.now() / 1600) + i / 4) % 1;
        pulses[i].setAttribute("cx", x + (cx - x) * ph); pulses[i].setAttribute("cy", y + (cy - y) * ph);
        pulses[i].style.opacity = sp * (1 - ph);
      });
      ring.setAttribute("cx", cx); ring.setAttribute("cy", cy); ring.setAttribute("r", R);
      const circ = 2 * Math.PI * R;
      ring.style.strokeDasharray = circ;
      ring.style.strokeDashoffset = circ * (1 - clamp((p - 0.5) / 0.5));
      core.style.setProperty("--cs", clamp((p - 0.4) / 0.5).toFixed(3));
      if (you) you.style.setProperty("--ys", clamp(1 - p * 2.2).toFixed(3));
      if (dial) dial.style.transform = `rotate(${raw * 60}deg)`;
    };
    // keep the pulses moving while the scene is on screen
    new IntersectionObserver((en) => {
      mergeOn = en[0].isIntersecting;
      if (mergeOn && !reduce) loop();
    }).observe(merge);
    const loop = () => { if (!mergeOn) return; drawMerge(); requestAnimationFrame(loop); };
    drawMerge();
  }

  /* ---------- SYMPTOM WEB ---------- */
  const web = document.querySelector(".web__svg");
  if (web) {
    const items = [
      ["Sleep", "Short sleep makes you hungrier and more likely to snack the next day."],
      ["Stress", "Stress keeps you wired at night and makes the 11pm snack feel like a reward."],
      ["Weight", "Carrying extra weight can make sleep lighter and mornings heavier."],
      ["Energy", "Low energy means skipped workouts and sugar to get through the afternoon."],
      ["Cravings", "Late-night eating is often a stress habit more than a hunger one."],
      ["Mood", "A low mood makes every healthy choice feel twice as hard."],
    ];
    const icons = [
      "M15 4a7 7 0 1 0 5 12A8 8 0 0 1 15 4z", // moon
      "M3 13l3-6 3 9 3-11 3 12 3-7 3 3", // zigzag
      "M5 20h14l-2-10H7zM9 10a3 3 0 0 1 6 0M12 14l2-2", // scale
      "M13 2L5 14h6l-1 8 8-12h-6z", // bolt
      "M12 3a9 9 0 1 0 9 9 3 3 0 0 1-4-4 3 3 0 0 1-5-5zM8 11h.01M11 16h.01M15 14h.01", // cookie
      "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01", // face
    ];
    const cx = 300, cy = 300, R = 220;
    const defs = el("defs", {}, web);
    const g1 = el("radialGradient", { id: "ndGlow" }, defs);
    el("stop", { offset: "0", "stop-color": "#dc9850", "stop-opacity": ".55" }, g1);
    el("stop", { offset: "1", "stop-color": "#dc9850", "stop-opacity": "0" }, g1);
    el("circle", { class: "hub", cx, cy, r: R }, web);
    el("circle", { class: "hub hub--in", cx, cy, r: R * 0.55 }, web);
    const pos = items.map((_, i) => {
      const a = -Math.PI / 2 + (i / items.length) * Math.PI * 2;
      return [cx + R * Math.cos(a), cy + R * Math.sin(a)];
    });
    const spokesW = pos.map(([x, y]) => el("line", { class: "sp", x1: cx, y1: cy, x2: x, y2: y }, web));
    const links = [];
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
      const [x1, y1] = pos[i], [x2, y2] = pos[j];
      const mx = (x1 + x2) / 2 + (cy - (y1 + y2) / 2) * 0.12, my = (y1 + y2) / 2 + ((x1 + x2) / 2 - cx) * 0.12;
      links.push({ a: i, b: j, n: el("path", { class: "lk", d: `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}` }, web) });
    }
    const youG = el("g", { class: "you" }, web);
    // A person in the middle. Set data-you-img on the svg to a photo path to show a real photo instead.
    const YR = 104;
    el("circle", { class: "you__glow", cx, cy, r: YR + 26 }, youG);
    el("circle", { class: "you__c", cx, cy, r: YR }, youG);
    const youImg = web.dataset.youImg;
    if (youImg) {
      const cp = el("clipPath", { id: "youClip" }, defs);
      el("circle", { cx, cy, r: YR - 4 }, cp);
      el("image", { href: youImg, x: cx - YR, y: cy - YR, width: YR * 2, height: YR * 2, preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#youClip)" }, youG);
    } else {
      const bg = el("linearGradient", { id: "youBody", x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
      el("stop", { offset: "0", "stop-color": "#f3cf9f" }, bg);
      el("stop", { offset: "1", "stop-color": "#c7782f" }, bg);
      const body = el("g", { class: "you__body", transform: `translate(${cx} ${cy - 6})` }, youG);
      el("circle", { cx: 0, cy: -62, r: 13 }, body);
      el("path", { d: "M-7 -48h14l1 7c13 2 25 6 28 14l7 34c1 5-4 7-6 2l-7-26h-3l-1 30-2 56c0 6-9 6-10 0l-9-48h-12l-9 48c-1 6-10 6-10 0l-2-56-1-30h-3l-7 26c-2 5-7 3-6-2l7-34c3-8 15-12 28-14z" }, body);
      [[0, -62], [0, -24], [0, 4], [-24, 30], [24, 30]].forEach(([x, y], k) => el("circle", { class: "you__pt", cx: x, cy: y, r: 3.2, style: `--k:${k}` }, body));
    }
    const ys = el("text", { class: "you__s", x: cx, y: cy + YR + 22 }, youG); ys.textContent = "You · all of it";
    const nodes = items.map(([name], i) => {
      const g = el("g", { class: "nd", tabindex: 0, role: "button", "aria-label": name }, web);
      el("circle", { class: "nd__glow", cx: pos[i][0], cy: pos[i][1], r: 86, fill: "url(#ndGlow)" }, g);
      el("circle", { class: "nd__c", cx: pos[i][0], cy: pos[i][1], r: 56 }, g);
      el("path", { class: "nd__ic", d: icons[i], transform: `translate(${pos[i][0] - 13} ${pos[i][1] - 34}) scale(1.08)` }, g);
      const t = el("text", { x: pos[i][0], y: pos[i][1] + 16 }, g);
      t.textContent = name;
      return g;
    });
    const tEl = document.querySelector("[data-web-title]"), dEl = document.querySelector("[data-web-text]");
    let current = 0, userTouched = false;
    const show = (i) => {
      current = i;
      nodes.forEach((n, k) => { n.classList.toggle("on", k === i); n.classList.toggle("near", k !== i); });
      links.forEach((l) => l.n.classList.toggle("on", l.a === i || l.b === i));
      spokesW.forEach((l, k) => l.classList.toggle("on", k === i));
      tEl.textContent = items[i][0];
      dEl.textContent = items[i][1];
    };
    nodes.forEach((n, i) => {
      const pick = () => { userTouched = true; show(i); };
      n.addEventListener("click", pick);
      n.addEventListener("mouseenter", pick);
      n.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
    });
    show(0);
    if (!reduce) {
      let webOn = false;
      new IntersectionObserver((en) => { webOn = en[0].isIntersecting; }).observe(web);
      setInterval(() => { if (webOn && !userTouched) show((current + 1) % items.length); }, 2800);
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
  document.querySelectorAll('[role="tablist"]').forEach((list) => {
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
  const feedSec = document.querySelector(".feed");
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    const heroEnd = heroSec ? heroSec.offsetTop + heroSec.offsetHeight - 160 - nav.offsetHeight : 40;
    nav.classList.toggle("is-solid", y > heroEnd);
    nav.classList.toggle("is-glass", y > 40 && y <= heroEnd);
    bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    if (!reduce && heroImg && y < innerHeight * 1.2) heroImg.style.setProperty("--py", `${y * 0.12}px`);
    if (!mergeOn || reduce) drawMerge();
    drawFeedRef();
    if (sticky) {
      const nearEnd = finalSec && finalSec.getBoundingClientRect().top < innerHeight;
      const fr = feedSec && feedSec.getBoundingClientRect();
      const inFeed = fr && fr.top < innerHeight * 0.5 && fr.bottom > innerHeight * 0.5;
      sticky.classList.toggle("is-shown", y > innerHeight * 0.8 && !nearEnd && !inFeed);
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
    img.src = `assets/img/proof/t-${k}.jpg`; img.alt = `${d.n}, before and after`;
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
    proofImg.src = `assets/img/proof/p-${storyCur}.jpg`;
    proofImg.alt = `${STORIES[storyCur].n}'s original post on FITTR`;
    proof.showModal();
  });
  storyDlg?.addEventListener("click", (e) => { if (e.target === storyDlg || e.target.closest("[data-close]")) storyDlg.close(); });

  /* ---------- REVIEWS PHONE: scrolls as the page scrolls ---------- */
  const feed = document.querySelector(".feed");
  if (feed) {
    const list = feed.querySelector(".phone__list");
    const screen = feed.querySelector(".phone__screen");
    const prog = feed.querySelector(".phone__prog span");
    const nEl = feed.querySelector("[data-feed-n]");
    const qTag = feed.querySelector("[data-q-tag]"), qText = feed.querySelector("[data-q-text]"), qWho = feed.querySelector("[data-q-who]");
    const quoteBox = feed.querySelector(".feed__quote");
    const intro = [qTag.textContent, qText.textContent, qWho.textContent];
    const HL = {
      5: ["Thyroid · brain fog · mood", "My TSH levels came back into range, my brain fog started lifting slowly and I felt myself getting stronger day by day.", "Isha"],
      9: ["US shifts · travel · \u22127 kg", "He took the time to understand my complex situation, including my sedentary long hours workdays and challenging US shifts.", "Prabhat Sharma"],
      10: ["0 \u2192 2\u00bd pull-ups", "When we started, I couldn't do a single pull-up. Now I can do two and a half.", "Priyanka K Naithani"],
      11: ["Cholesterol 240 \u2192 137", "I'm thrilled to share that my total cholesterol has dropped from 240 to 137, and I've lost 5 kg in just four weeks of following his plan.", "Chirag Shah"],
      12: ["Age 60 · first diet plan", "My father, who is 60 years old and has never followed a diet plan before\u2026 he lost 6kg and reduced his cholesterol levels.", "Harshit Sood"],
      13: ["77 \u2192 63.7 kg", "Started in September\u2026 lost 13.7 kg. Following his advice will give you results.", "Rohit Payal"],
    };
    const imgs = [...list.querySelectorAll("img")];
    new IntersectionObserver((en, o) => {
      if (!en[0].isIntersecting) return;
      o.disconnect();
      imgs.forEach((im) => { im.src = im.dataset.src; });
    }, { rootMargin: "1500px 0px" }).observe(feed);
    let fTop = 0, fH = 0, listH = 0, scrH = 0, lastQ = -1, lastN = 0;
    const fSize = () => { fTop = feed.offsetTop; fH = feed.offsetHeight; listH = list.scrollHeight; scrH = screen.clientHeight; };
    fSize(); addEventListener("resize", fSize); addEventListener("load", fSize);
    imgs.forEach((im) => im.addEventListener("load", fSize, { once: true }));
    var drawFeed = () => {
      const p = clamp((scrollY - fTop) / (fH - innerHeight));
      const y = p * Math.max(0, listH - scrH);
      list.style.transform = `translate3d(0, ${(-y).toFixed(1)}px, 0)`;
      prog.style.transform = `scaleX(${p})`;
      const n = Math.min(imgs.length, Math.floor((y + scrH * 0.5) / (listH / imgs.length)) + 1);
      if (n !== lastN) { lastN = n; if (nEl) nEl.textContent = n; }
      let k = 0; for (const key in HL) if (+key <= n) k = +key;
      if (k !== lastQ) {
        lastQ = k;
        const [t, q, w] = k ? HL[k] : intro;
        quoteBox.classList.remove("is-swap"); void quoteBox.offsetWidth; quoteBox.classList.add("is-swap");
        qTag.textContent = t; qText.textContent = k ? `\u201c${q}\u201d` : q; qWho.textContent = k ? `${w} · ★★★★★ on FITTR` : w;
      }
    };
    drawFeedRef = drawFeed;
    drawFeed();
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

  /* ---------- START HERE: free call, Lifestyle Reset, Home Workouts ---------- */
  (() => {
    const C = window.EKAT || {};
    const $ = (q, r = document) => r.querySelector(q);
    const DAY = 864e5;
    const D = (s) => new Date(s + "T00:00:00Z");
    const key = (d) => d.toISOString().slice(0, 10);
    const istNow = () => new Date(Date.now() + 330 * 6e4);           // IST wall clock, read with getUTC*
    const today = () => { const n = istNow(); return new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate())); };
    const fmtDate = (d, o = { day: "numeric", month: "long" }) => d.toLocaleDateString("en-IN", { ...o, timeZone: "UTC" });
    const fmtTime = (m) => { const h = Math.floor(m / 60), mm = m % 60, h12 = ((h + 11) % 12) + 1; return `${h12}${mm ? ":" + String(mm).padStart(2, "0") : ""} ${h < 12 ? "am" : "pm"}`; };
    const toMin = (s) => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };

    // Lifestyle Reset: starts on the 1st and 15th, from firstStart
    const R = C.reset || {};
    const resetStarts = (count) => {
      const first = D(R.firstStart || key(today()));
      const out = []; const t = today();
      let y = first.getUTCFullYear(), m = first.getUTCMonth();
      while (out.length < count) {
        for (const day of [1, 15]) {
          const d = new Date(Date.UTC(y, m, day));
          if (d >= first && d > t && out.length < count) out.push(d);
        }
        m++; if (m > 11) { m = 0; y++; }
      }
      return out;
    };
    const reset = (() => {
      const spots = R.spots || 5;
      const [c0, c1] = resetStarts(2);
      const taken = Math.min(spots, (R.taken || {})[key(c0)] || 0);
      const full = taken >= spots;
      return { spots, taken, full, date: full ? c1 : c0, fullDate: c0 };
    })();
    const rCard = $("[data-reset]");
    if (rCard) {
      $("[data-reset-date]", rCard).textContent = reset.full ? `Waitlist for ${fmtDate(reset.date)}` : fmtDate(reset.date);
      $("[data-reset-left]", rCard).textContent = reset.full ? `${fmtDate(reset.fullDate)} is full` : `${reset.spots - reset.taken} of ${reset.spots} spots open`;
      $("[data-reset-cta]", rCard).textContent = reset.full ? "Join the waitlist" : "Reserve my spot";
      const seats = $("[data-reset-seats]", rCard);
      for (let i = 0; i < reset.spots; i++) { const s = document.createElement("span"); if (i < reset.taken) s.className = "is-taken"; seats.appendChild(s); }
      if (R.price) $(".scard__what", rCard).insertAdjacentHTML("afterend", `<p class="scard__price">${R.price}</p>`);
    }

    // Home Workouts: one start date, two batches
    const H = C.hw || {};
    const hwStart = D(H.start || key(today()));
    const hwStarted = today() >= hwStart;
    const hwPer = H.seatsPerBatch || 5;
    const hwLeft = (b) => Math.max(0, hwPer - ((H.batches || {})[b]?.taken || 0));
    let batch = "am";
    const hCard = $("[data-hw]");
    const paintHw = () => {
      if (!hCard) return;
      hCard.querySelectorAll("[data-batch]").forEach((b) => {
        const k = b.dataset.batch, left = hwLeft(k);
        b.setAttribute("aria-checked", String(k === batch));
        $(`[data-batch-left="${k}"]`, hCard).textContent = hwStarted ? "Next batch soon" : left ? `${left} seat${left > 1 ? "s" : ""} left` : "Full · waitlist";
      });
      $("[data-hw-cta]", hCard).textContent = hwStarted || !hwLeft(batch) ? "Join the waitlist" : "Reserve my seat";
    };
    if (hCard) {
      $("[data-hw-date]", hCard).textContent = fmtDate(hwStart);
      hCard.querySelectorAll("[data-batch]").forEach((b) => b.addEventListener("click", () => { batch = b.dataset.batch; paintHw(); }));
      if (H.price) $(".scard__what", hCard).insertAdjacentHTML("afterend", `<p class="scard__price">${H.price}</p>`);
      paintHw();
    }
    // Paid consultation link under the free call
    const K = C.consult || {};
    const kLink = $("[data-consult]");
    if (kLink && K.payUrl) {
      kLink.href = K.payUrl;
      if (K.price) $("[data-consult-price]", kLink).textContent = K.price;
      kLink.hidden = false;
    }
    const anyPay = R.payUrl || Object.values(H.batches || {}).some((b) => b.payUrl);
    const payNote = $("[data-pay-note]");
    if (payNote && anyPay) payNote.lastChild.textContent = "Payments are handled securely by Razorpay. Your spot is confirmed as soon as you pay.";

    // Shared dialog opener
    const open = (id) => {
      const d = document.getElementById(id);
      if (!d || typeof d.showModal !== "function") return false;
      document.querySelectorAll("dialog[open]").forEach((o) => o !== d && o.close());
      d.showModal(); document.documentElement.style.overflow = "hidden";
      return true;
    };
    ["book", "enrol"].forEach((id) => {
      const d = document.getElementById(id); if (!d) return;
      d.addEventListener("close", () => { if (!document.querySelector("dialog[open]")) document.documentElement.style.overflow = ""; });
      d.addEventListener("click", (e) => { if (e.target === d) d.close(); });
      d.querySelectorAll("[data-close]").forEach((c) => c.addEventListener("click", () => d.close()));
    });

    /* Book a free call */
    const book = document.getElementById("book");
    let pickDay = null, pickMin = null;
    const daysEl = $("[data-days]", book), timesEl = $("[data-times]", book), sumEl = $("[data-sum]", book), sendEl = $("[data-book-send]", book);
    const slotDays = () => {
      const out = []; const days = C.callDays || [1, 2, 3, 4, 5, 6];
      for (let d = today(); out.length < (C.daysAhead || 6); d = new Date(+d + DAY)) {
        if (!days.includes(d.getUTCDay())) continue;
        if (slotTimes(d).length) out.push(d);
      }
      return out;
    };
    const slotTimes = (d) => {
      const len = C.callLength || 30, a = toMin(C.callStart || "10:00"), b = toMin(C.callEnd || "18:00");
      const n = istNow(); const isToday = key(d) === key(today()); const nowMin = n.getUTCHours() * 60 + n.getUTCMinutes() + 90; // at least 90 min notice
      const out = []; for (let m = a; m + len <= b; m += len) if (!isToday || m >= nowMin) out.push(m);
      return out;
    };
    const paintBook = () => {
      sendEl.classList.toggle("is-off", pickMin === null);
      sendEl.setAttribute("aria-disabled", String(pickMin === null));
      if (pickDay && pickMin !== null) {
        const when = `${fmtDate(pickDay, { weekday: "long", day: "numeric", month: "long" })} at ${fmtTime(pickMin)} IST`;
        sumEl.innerHTML = `<b>${when}</b> · 30 minutes`;
        sendEl.href = wa(`Hi Agrim, I'd like to book the free 30-minute call on ${when}.`);
      } else sumEl.textContent = pickDay ? "Now choose a time." : "Pick a day and a time.";
    };
    const renderTimes = () => {
      timesEl.innerHTML = "";
      slotTimes(pickDay).forEach((m) => {
        const b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "radio");
        b.setAttribute("aria-checked", String(m === pickMin)); b.textContent = fmtTime(m);
        b.addEventListener("click", () => { pickMin = m; renderTimes(); paintBook(); });
        timesEl.appendChild(b);
      });
    };
    const renderDays = () => {
      daysEl.innerHTML = "";
      slotDays().forEach((d) => {
        const b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "radio");
        b.setAttribute("aria-checked", String(pickDay && key(d) === key(pickDay)));
        b.innerHTML = `<small>${key(d) === key(today()) ? "Today" : fmtDate(d, { weekday: "short" })}</small><b>${d.getUTCDate()}</b><small>${fmtDate(d, { month: "short" })}</small>`;
        b.addEventListener("click", () => { pickDay = d; pickMin = null; renderDays(); renderTimes(); paintBook(); });
        daysEl.appendChild(b);
      });
    };
    sendEl?.addEventListener("click", (e) => { if (pickMin === null) e.preventDefault(); });
    const openBook = () => {
      if (C.calendarUrl) {
        const g = $("[data-gcal]", book);
        if (!g.firstChild) g.innerHTML = `<iframe src="${C.calendarUrl}${C.calendarUrl.includes("?") ? "&" : "?"}gv=true" title="Book a time with Agrim" loading="lazy"></iframe><a class="gcal__alt" href="${C.calendarUrl}" target="_blank" rel="noopener">Open the booking page in a new tab →</a>`;
        g.hidden = false; $("[data-picker]", book).hidden = true; book.classList.add("has-gcal");
      } else { if (!pickDay) pickDay = slotDays()[0]; renderDays(); renderTimes(); paintBook(); }
      return open("book");
    };
    document.querySelectorAll("[data-book]").forEach((b) => b.addEventListener("click", (e) => { if (openBook()) e.preventDefault(); }));

    /* Reserve / waitlist */
    const enrol = document.getElementById("enrol");
    const form = $("[data-enrol-form]", enrol);
    let ctx = null;
    const openEnrol = (prog) => {
      if (prog === "reset") {
        ctx = { prog, name: "Lifestyle Reset", wait: reset.full, date: fmtDate(reset.date), pay: R.payUrl };
        $("[data-enrol-lead]", enrol).textContent = reset.full
          ? `${fmtDate(reset.fullDate)} is full. Join the waitlist for ${ctx.date} and you'll be first in line.`
          : `60 days, one to one. Starts ${ctx.date}. ${reset.spots - reset.taken} of ${reset.spots} spots open.`;
      } else {
        const b = (H.batches || {})[batch] || { label: batch };
        ctx = { prog, name: "Integrative Home Workouts", wait: hwStarted || !hwLeft(batch), date: fmtDate(hwStart), batch: b.label, pay: b.payUrl };
        $("[data-enrol-lead]", enrol).textContent = ctx.wait
          ? `The ${b.label} batch is full. Join the waitlist and I'll message you when the next batch opens.`
          : `8 weeks, live, from ${ctx.date}. Batch: ${b.label}. ${hwLeft(batch)} seat${hwLeft(batch) > 1 ? "s" : ""} left.`;
      }
      $("[data-enrol-kicker]", enrol).textContent = ctx.name + (ctx.batch ? ` · ${ctx.batch}` : "");
      $("[data-enrol-title]", enrol).textContent = ctx.wait ? "Join the waitlist" : "Reserve your spot";
      const payNow = ctx.pay && !ctx.wait;
      $("[data-enrol-submit]", enrol).textContent = ctx.wait ? "Join on WhatsApp" : payNow ? "Continue to payment" : "Reserve on WhatsApp";
      $("[data-enrol-small]", enrol).textContent = ctx.wait
        ? "This opens WhatsApp with your details filled in. No payment needed for the waitlist."
        : payNow ? "You'll go to a secure Razorpay page to pay. I'll message you on WhatsApp to set up your start."
        : "This opens WhatsApp with your details filled in. I'll reply with the fee and a secure payment link.";
      return open("enrol");
    };
    document.querySelectorAll("[data-enrol]").forEach((b) => b.addEventListener("click", (e) => { if (openEnrol(b.dataset.enrol)) e.preventDefault(); }));
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = new FormData(form);
      const msg = `Hi Agrim, I'd like to ${ctx.wait ? "join the waitlist for" : "reserve a spot in"} ${ctx.name}` +
        `${ctx.batch ? ` (${ctx.batch} batch)` : ""}, starting ${ctx.date}.\n\nName: ${f.get("name")}\nWhatsApp: ${f.get("phone")}\nMain goal: ${f.get("goal")}`;
      if (ctx.pay && !ctx.wait) window.open(ctx.pay, "_blank", "noopener");
      else window.open(wa(msg), "_blank", "noopener");
      enrol.close();
    });
  })();

  document.querySelectorAll("[data-year]").forEach((n) => (n.textContent = new Date().getFullYear()));
  requestAnimationFrame(() => document.documentElement.classList.add("is-loaded"));
})();

/* ==========================================================
   ⚙️ الإعدادات — كل حاجة عبدو ممكن يغيّرها موجودة هنا وبس
   غيّر اللي بين علامات التنصيص "" وسيب باقي الملف زي ما هو
   ========================================================== */

const SETTINGS = {

  // كلمة السر اللي بتفتح الموقع (بتفتح لوحدها أول ما تتكتب صح)
  PASSWORD: "3122024",

  // اسم اللي الهدية ليها (بيظهر في آخر الصفحة: "إلى ...")
  NAME: "حبيبتي",

  // سطر صغير تحت happy new year في شاشة كلمة السر
  WISH: "كل اللي نفسي فيه السنة دي معاك",

  // الجواب — بيتكتب حرف حرف. لو عايز سطر جديد اكتب \n
  LETTER: "مش عارف أبدأ منين، بس اللي متأكد منه إن السنة اللي فاتت كانت أحلى بوجودك.\nكل يوم معاك بيعدّي أخف وأحلى، وكل ضحكة منك بتفكرني إن الدنيا لسه بخير.\nودي هديتي ليك: كل اللي نفسي فيه السنة دي إننا نكون مع بعض.",

  // تاريخ رأس السنة اللي العدّاد بيعد له (سنة-شهر-يوم T ساعة)
  TARGET_DATE: "2027-01-01T00:00:00",

  // السطر اللي فوق شجرة الكريسماس
  TREE_LINE: "كل اللي يا رب السنة دي معانا",

  // الصور — حطّ صورك في مجلد images/ بنفس الأسماء دي أو غيّر الأسماء هنا
  // كل صورة: src (مسار الصورة) + caption (الكابشن اللي تحتها)
  PHOTOS: [
    { src: "images/photo1.jpg", caption: "أول مرة جبتلك ورد" },
    { src: "images/photo2.jpg", caption: "أول مرة خرجنا سوا" },
    { src: "images/photo3.jpg", caption: "يوم ما ضحكتي من قلبك" }
  ],

  // التواريخ — الأمثلة دي مجرد أمثلة، غيّرها بتواريخكم الحقيقية
  DATES: [
    { label: "أول مرة شوفتك (مثال)", date: "١٩ مايو ٢٠٢٦" },
    { label: "أول مرة جبتلك ورد (مثال)", date: "٢٠ يونيو ٢٠٢٦" },
    { label: "أول مرة خرجنا سوا (مثال)", date: "٥ يوليو ٢٠٢٦" }
  ],

  // التاجز — ٤ جمل (أول اتنين عربي، والتانيين إنجليزي)
  TAGS: [
    "يارب كل السنة سوا",
    "مبسوط بوجودك",
    "love you all",
    "merry christmas"
  ],

  // عنوان العدّاد
  COUNT_TITLE: "بقالنا سوا",

  // الكلام اللي تحت العدّاد
  COUNT_NOTE: "وكل ثانية بتعدّ… وإحنا لسه سوا",

  // عنوان سيكشن التواريخ
  DATES_TITLE: "تواريخ مش هتنسيها",

  // التوقيع اللي تحت خالص
  SIGNATURE: "with love"
};

/* ==========================================================
   من هنا لتحت: الكود — مش محتاج تغيّر فيه حاجة
   ========================================================== */

(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
  const toAr = (n, pad) => {
    let s = String(n);
    if (pad) s = s.padStart(pad, "0");
    return s.replace(/\d/g, (d) => AR_DIGITS[+d]);
  };

  /* ---------- 1) التلج ---------- */
  (function snow() {
    const box = $("snow");
    const count = window.innerWidth < 520 ? 34 : 46;
    for (let i = 0; i < count; i++) {
      const f = document.createElement("span");
      const size = 1.5 + Math.random() * 2.6;
      f.className = "flake";
      f.style.width = size.toFixed(1) + "px";
      f.style.height = size.toFixed(1) + "px";
      f.style.left = (Math.random() * 100).toFixed(2) + "%";
      f.style.opacity = (0.35 + Math.random() * 0.55).toFixed(2);
      f.style.setProperty("--drift", (Math.random() * 40 - 20).toFixed(0) + "px");
      const dur = 7 + Math.random() * 9;
      f.style.animationDuration = dur.toFixed(1) + "s";
      f.style.animationDelay = (-Math.random() * dur).toFixed(1) + "s";
      box.appendChild(f);
    }
  })();

  /* ---------- 2) الزينة المعلقة ---------- */
  (function ornaments() {
    const box = $("ornaments");
    const balls = [
      { left: 13, drop: 34, color: "#B3253D" },
      { left: 30, drop: 48, color: "#D9B44A" },
      { left: 47, drop: 28, color: "#B3253D" },
      { left: 65, drop: 42, color: "#7B3F74" },
      { left: 83, drop: 36, color: "#2F7A52" }
    ];
    balls.forEach((b, i) => {
      const orn = document.createElement("div");
      orn.className = "orn";
      orn.style.left = b.left + "%";
      orn.style.animationDelay = (i * 0.45).toFixed(2) + "s";
      orn.style.animationDuration = (5.2 + i * 0.4).toFixed(1) + "s";

      const string = document.createElement("i");
      string.style.height = b.drop + "px";

      const ball = document.createElement("b");
      ball.style.background =
        "radial-gradient(circle at 34% 30%," + lighten(b.color) + " 0%," + b.color + " 58%," + darken(b.color) + " 100%)";

      orn.appendChild(string);
      orn.appendChild(ball);
      box.appendChild(orn);
    });

    function lighten(hex) {
      return shade(hex, 46);
    }
    function darken(hex) {
      return shade(hex, -34);
    }
    function shade(hex, amt) {
      const n = parseInt(hex.slice(1), 16);
      let r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
      r = Math.max(0, Math.min(255, r));
      g = Math.max(0, Math.min(255, g));
      b = Math.max(0, Math.min(255, b));
      return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
    }
  })();

  /* ---------- 2ب) زينة الشجرة — صور دايرية معلّقة ---------- */
  (function treeOrnaments() {
    const g = document.getElementById("tree-ornaments");
    if (!g) return;

    const NS = "http://www.w3.org/2000/svg";
    const XLINK = "http://www.w3.org/1999/xlink";

    // أماكن الكرات على الشجرة (نفس الأماكن التمانية)
    const spots = [
      [150, 116], [116, 172], [184, 172],
      [96, 226], [150, 210], [204, 226],
      [124, 254], [176, 254]
    ];
    const R = 15;        // نصف قطر الكرة
    const THREAD = 14;   // طول الخيط الدهبي اللي معلّقها في الفرع
    const heart = "M12 21 C4 15 0 11 0 6.5 C0 3 2.5 .5 5.5 .5 C8 .5 10.5 2 12 4.5 C13.5 2 16 .5 18.5 .5 C21.5 .5 24 3 24 6.5 C24 11 20 15 12 21 Z";

    // الصور من SETTINGS.PHOTOS — لو عددهم أقل من ٨ نكرّرهم بالترتيب
    const photos = (SETTINGS.PHOTOS || []).filter((p) => p && p.src);

    const el = (tag, attrs) => {
      const n = document.createElementNS(NS, tag);
      for (const k in attrs) n.setAttribute(k, attrs[k]);
      return n;
    };

    const defs = el("defs", {});
    g.appendChild(defs);

    spots.forEach(([cx, cy], i) => {
      const topY = cy - R - THREAD;   // نقطة التعليق في الفرع
      const grp = el("g", { class: "orn-ball" });
      grp.style.transformOrigin = cx + "px " + topY + "px";
      grp.style.animationDelay = (i * 0.4).toFixed(2) + "s";
      grp.style.animationDuration = (5.6 + (i % 4) * 0.6).toFixed(1) + "s";

      const photo = photos.length ? photos[i % photos.length] : null;
      if (photo && photo.caption) {
        const t = document.createElementNS(NS, "title");
        t.textContent = photo.caption;
        grp.appendChild(t);
      }

      // الخيط الدهبي + الحلقة الصغيرة اللي فوق الكرة
      grp.appendChild(el("line", {
        x1: cx + (i % 2 ? 1.5 : -1.5), y1: topY, x2: cx, y2: cy - R + 1,
        stroke: "#C9A63E", "stroke-width": "1", "stroke-linecap": "round"
      }));
      grp.appendChild(el("circle", { cx: cx, cy: cy - R, r: 1.5, fill: "#E4C878" }));

      // الكرة: خلفية كريمي + إطار أبيض رفيع + ظل خفيف
      const ball = el("g", { filter: "url(#ornShadow)" });
      ball.appendChild(el("circle", {
        cx: cx, cy: cy, r: R,
        fill: "#F8F2E6", stroke: "#FFFFFF", "stroke-width": "1.6"
      }));
      // البلاسهولدر: قلب أحمر جوه دايرة كريمي (بيظهر لو مفيش صورة)
      const h = el("path", { d: heart, fill: "#B3253D" });
      h.setAttribute("transform", "translate(" + (cx - 8.4) + "," + (cy - 7) + ") scale(0.7)");
      ball.appendChild(h);
      grp.appendChild(ball);

      // الصورة مقطوعة دايرة جوه الإطار الأبيض
      if (photo) {
        const r = R - 1.4;
        const clipId = "ornClip" + i;
        const cp = el("clipPath", { id: clipId });
        cp.appendChild(el("circle", { cx: cx, cy: cy, r: r }));
        defs.appendChild(cp);

        const img = el("image", {
          x: cx - r, y: cy - r, width: r * 2, height: r * 2,
          preserveAspectRatio: "xMidYMid slice",
          "clip-path": "url(#" + clipId + ")"
        });
        img.setAttribute("href", photo.src);
        img.setAttributeNS(XLINK, "xlink:href", photo.src);
        img.style.opacity = "0";
        img.style.transition = "opacity .3s ease";

        // الصورة تظهر بس لما تتحمّل فعلاً، وإلا القلب يفضل مكانها
        const probe = new Image();
        probe.onload = () => { img.style.opacity = "1"; };
        probe.onerror = () => { img.remove(); };
        probe.src = photo.src;
        img.addEventListener("error", () => img.remove());

        grp.appendChild(img);
      }

      g.appendChild(grp);
    });
  })();

  /* ---------- 3) النصوص الثابتة من الإعدادات ---------- */
  const target = new Date(SETTINGS.TARGET_DATE);
  $("year").textContent = String(target.getFullYear());
  $("gate-wish").textContent = SETTINGS.WISH;
  $("tree-line").textContent = SETTINGS.TREE_LINE;
  $("count-title").textContent = SETTINGS.COUNT_TITLE;
  $("count-note").textContent = SETTINGS.COUNT_NOTE;
  $("dates-title").textContent = SETTINGS.DATES_TITLE;
  $("to-name").textContent = SETTINGS.NAME;
  $("signature").textContent = SETTINGS.SIGNATURE;

  /* ---------- 4) شاشة كلمة السر ---------- */
  const gate = $("gate");
  const gateCard = $("gate-card");
  const gateMsg = $("gate-msg");
  const input = $("pw");
  const scroll = $("scroll");
  let unlocked = false;

  function wrong() {
    gateMsg.textContent = "الكلمة مش مظبوطة… جرّب تاني";
    gateMsg.classList.add("show");
    gateCard.classList.remove("shake");
    void gateCard.offsetWidth;
    gateCard.classList.add("shake");
    input.value = "";
    setTimeout(() => gateMsg.classList.remove("show"), 2200);
  }

  function unlock(silent) {
    if (unlocked) return;
    unlocked = true;
    gate.classList.add("open");
    scroll.classList.remove("locked");
    gateMsg.classList.remove("show");
    setTimeout(() => {
      scroll.scrollTop = 0;
      document.querySelector("#letter").classList.add("show");
      typeLetter();
    }, silent ? 0 : 420);
  }

  input.addEventListener("input", () => {
    const val = input.value.trim();
    if (val.length >= SETTINGS.PASSWORD.length) {
      if (val === SETTINGS.PASSWORD) {
        unlock();
      } else {
        wrong();
      }
    }
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      if (input.value.trim() === SETTINGS.PASSWORD) unlock();
      else wrong();
    }
  });

  setTimeout(() => input.focus({ preventScroll: true }), 500);

  /* ---------- 5) كتابة الجواب حرف حرف ---------- */
  const letterEl = $("letter-text");
  const caret = $("caret");
  let typed = false;

  function typeLetter() {
    if (typed) return;
    typed = true;
    const text = SETTINGS.LETTER;
    let i = 0;
    const step = () => {
      if (i >= text.length) {
        caret.style.animation = "blink 1s steps(1) infinite";
        return;
      }
      const ch = text[i++];
      if (ch === "\n") {
        letterEl.appendChild(document.createElement("br"));
        letterEl.appendChild(document.createElement("br"));
      } else {
        letterEl.appendChild(document.createTextNode(ch));
      }
      const delay = ch === "\n" ? 180 : /[.،!؟]/.test(ch) ? 130 : 26;
      setTimeout(step, delay);
    };
    step();
  }

  /* ---------- 6) الجاليري ---------- */
  const polaroids = $("polaroids");
  const modal = $("modal");
  const modalImg = $("modal-img");
  const modalCap = $("modal-cap");
  const rots = [-1.6, 1.2, -0.8, 1.8];

  SETTINGS.PHOTOS.forEach((p, i) => {
    const el = document.createElement("div");
    el.className = "polaroid";
    el.style.setProperty("--rot", (rots[i % rots.length] || 0) + "deg");
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute("aria-label", p.caption || "صورة");

    const ph = document.createElement("div");
    ph.className = "ph";
    const img = document.createElement("img");
    img.src = p.src;
    img.alt = p.caption || "";
    img.loading = "lazy";
    ph.appendChild(img);

    const cap = document.createElement("p");
    cap.className = "cap";
    cap.textContent = p.caption || "";

    el.appendChild(ph);
    el.appendChild(cap);

    const open = () => {
      modalImg.src = p.src;
      modalImg.alt = p.caption || "";
      modalCap.textContent = p.caption || "";
      modal.hidden = false;
    };
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });

    polaroids.appendChild(el);
  });

  function closeModal() {
    modal.hidden = true;
    modalImg.src = "";
  }
  $("modal-x").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  /* ---------- 7) العدّاد ---------- */
  const cd = {
    days: $("cd-days"),
    hours: $("cd-hours"),
    mins: $("cd-mins"),
    secs: $("cd-secs")
  };

  function tick() {
    let diff = Math.max(0, target.getTime() - Date.now());
    const s = Math.floor(diff / 1000);
    const days = Math.floor(s / 86400);
    const hours = Math.floor((s % 86400) / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    cd.days.textContent = toAr(days);
    cd.hours.textContent = toAr(hours, 2);
    cd.mins.textContent = toAr(mins, 2);
    cd.secs.textContent = toAr(secs, 2);
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- 8) التواريخ ---------- */
  const dateList = $("date-list");
  SETTINGS.DATES.forEach((d) => {
    const card = document.createElement("div");
    card.className = "date-card";
    card.innerHTML =
      '<div class="date-in">' +
      '<p class="date-lbl"></p>' +
      '<p class="date-val"></p>' +
      "</div>";
    card.querySelector(".date-lbl").textContent = d.label;
    card.querySelector(".date-val").textContent = d.date;
    dateList.appendChild(card);
  });

  /* ---------- 9) التاجز ---------- */
  const tagsWrap = $("tags-wrap");
  for (let r = 0; r < SETTINGS.TAGS.length; r += 2) {
    const row = document.createElement("div");
    row.className = "tag-row";
    SETTINGS.TAGS.slice(r, r + 2).forEach((t) => {
      const tag = document.createElement("div");
      tag.className = "tag" + (/^[\x00-\x7F\s]+$/.test(t) ? " en" : "");
      tag.textContent = t;
      row.appendChild(tag);
    });
    tagsWrap.appendChild(row);
  }

  /* ---------- 10) الظهور مع الاسكرول ---------- */
  const screens = Array.prototype.slice.call(document.querySelectorAll(".screen"));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) en.target.classList.add("show");
        });
      },
      { root: scroll, threshold: 0.16 }
    );
    screens.forEach((s) => io.observe(s));
  } else {
    screens.forEach((s) => s.classList.add("show"));
  }

  /* ---------- 11) أزرار next / story ---------- */
  function goTo(id) {
    const el = document.getElementById(id);
    if (!el) return;
    scroll.scrollTo({ top: el.offsetTop, behavior: "smooth" });
  }
  $("tree-next").addEventListener("click", () => goTo("gallery"));
  $("story-btn").addEventListener("click", () => goTo("letter"));
})();

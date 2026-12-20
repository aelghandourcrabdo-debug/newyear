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

  // تاريخ رأس السنة (بيظهر في شاشة كلمة السر)
  TARGET_DATE: "2027-01-01T00:00:00",

  // تاريخ البداية اللي العدّاد بيعد منه لفوق (سنة-شهر-يوم T ساعة)
  START_DATE: "2024-12-03T00:00:00",

  // عنوان سيكشن الشجرة (الكبير الدهبي) + السطر الصغير اللي تحته
  TREE_TITLE: "زينة شجرتنا",
  TREE_LINE: "كل اللي يا رب السنة دي معانا",

  // الصور — حطّ صورك في مجلد images/ بنفس الأسماء دي أو غيّر الأسماء هنا
  // كل صورة: src (مسار الصورة) + caption (الكابشن اللي تحتها)
  PHOTOS: [
    { src: "images/photo1.jpg", caption: "" },
    { src: "images/photo2.jpg", caption: "" },
    { src: "images/photo3.jpg", caption: "" },
    { src: "images/photo4.jpg", caption: "" },
    { src: "images/photo5.jpg", caption: "" },
    { src: "images/photo6.jpg", caption: "" },
    { src: "images/photo7.jpg", caption: "" },
    { src: "images/photo8.jpg", caption: "" },
    { src: "images/photo9.jpg", caption: "أول مرة جبتلك وردة" },
    { src: "images/photo10.jpg", caption: "أول مرة ننزل سوا" },
    { src: "images/photo11.jpg", caption: "أول مرة ضحكتي من قلب" }
  ],

  // التواريخ — الأمثلة دي مجرد أمثلة، غيّرها بتواريخكم الحقيقية
  DATES: [
    { label: "أول مرة شوفتك", date: "١٩ نوفمبر ٢٠٢٤" },
    { label: "أول مرة جبتلك ورد", date: "١٢ يوليو ٢٠٢٦" },
    { label: "أول مرة خرجنا سوا", date: "١٩ مارس ٢٠٢٦" }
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

  /* ---------- 2ب) شجرة الكريسماس: صور معلّقة + لمبات + طاقية + هدية ---------- */
  (function buildTree() {
    const svg = document.getElementById("tree-svg");
    const art = document.getElementById("tree-art");
    if (!svg || !art) return;

    const NS = "http://www.w3.org/2000/svg";
    const XLINK = "http://www.w3.org/1999/xlink";
    const defs = svg.querySelector("defs") || document.createElementNS(NS, "defs");
    if (!defs.parentNode) svg.appendChild(defs);

    let uid = 0;
    const mk = (tag, attrs, parent) => {
      const n = document.createElementNS(NS, tag);
      if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(n);
      return n;
    };

    const photos = (SETTINGS.PHOTOS || []).filter((p) => p && p.src);
    let slot = 0;
    const nextPhoto = () => (photos.length ? photos[slot++ % photos.length] : null);
    const HEART = "M12 21 C4 15 0 11 0 6.5 C0 3 2.5 .5 5.5 .5 C8 .5 10.5 2 12 4.5 C13.5 2 16 .5 18.5 .5 C21.5 .5 24 3 24 6.5 C24 11 20 15 12 21 Z";

    /* الصورة: بتظهر لو الملف موجود، ولو مش موجود بيفضل البلاسهولدر الكريمي */
    function putPhoto(x, y, w, h, photo, parent, circle) {
      const id = "pc" + (++uid);
      const cp = mk("clipPath", { id: id }, defs);
      if (circle) mk("circle", { cx: x + w / 2, cy: y + h / 2, r: Math.min(w, h) / 2 }, cp);
      else mk("rect", { x: x, y: y, width: w, height: h, rx: 1.6 }, cp);
      const img = mk("image", {
        x: x, y: y, width: w, height: h,
        preserveAspectRatio: "xMidYMid slice",
        "clip-path": "url(#" + id + ")"
      }, parent);
      img.setAttribute("href", photo.src);
      img.setAttributeNS(XLINK, "xlink:href", photo.src);
      img.addEventListener("error", () => img.remove());
      return img;
    }

    /* برواز بولارويد معلّق بخيط دهبي */
    function hangFrame(cx, cy, w, h, rot, ax, ay, delay) {
      const sway = mk("g", { class: "sway" }, art);
      sway.style.transformOrigin = ax + "px " + ay + "px";
      sway.style.animationDelay = delay + "s";

      mk("line", { x1: ax, y1: ay, x2: cx, y2: cy - h / 2, stroke: "#D9B45E", "stroke-width": "1.1", "stroke-linecap": "round" }, sway);
      mk("circle", { cx: ax, cy: ay, r: 1.8, fill: "#EBCE86" }, sway);

      const g = mk("g", { transform: "rotate(" + rot + " " + cx + " " + cy + ")", filter: "url(#ornShadow)" }, sway);
      mk("rect", { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 3.2, fill: "#FFFDF7", stroke: "#E7D7B6", "stroke-width": "0.9" }, g);
      mk("rect", { x: cx - w / 2 + 1.8, y: cy - h / 2 + 1.8, width: w - 3.6, height: h - 3.6, rx: 2, fill: "none", stroke: "#C9A63E", "stroke-width": "0.6", opacity: "0.8" }, g);

      const px = cx - w / 2 + 3.2, py = cy - h / 2 + 3.2;
      const pw = w - 6.4, ph = h - 6.4 - Math.max(5, h * 0.2);
      mk("rect", { x: px, y: py, width: pw, height: ph, rx: 1.4, fill: "#F6E5CC" }, g);
      const k = Math.min(pw, ph) / 28;
      mk("path", { d: HEART, fill: "#B3253D", transform: "translate(" + (px + pw / 2 - 12 * k).toFixed(2) + "," + (py + ph / 2 - 10.5 * k).toFixed(2) + ") scale(" + k.toFixed(3) + ")" }, g);
      const photo = nextPhoto();
      if (photo) putPhoto(px, py, pw, ph, photo, g, false);
      /* زوايا دهبي صغيرة — شكل برواز مزخرف */
      const ix = cx - w / 2 + 3.2, iy = cy - h / 2 + 3.2, iw = w - 6.4, ih = h - 6.4;
      [[ix, iy], [ix + iw, iy], [ix, iy + ih], [ix + iw, iy + ih]].forEach((c) => {
        mk("circle", { cx: c[0], cy: c[1], r: 0.9, fill: "#C9A63E", opacity: "0.9" }, g);
      });
      mk("circle", { cx: cx, cy: cy - h / 2 + 0.6, r: 1.4, fill: "#C9A63E" }, g);
      return g;
    }

    /* كرة دايرية معلّقة */
    function hangBall(cx, cy, r, ax, ay, delay) {
      const sway = mk("g", { class: "sway" }, art);
      sway.style.transformOrigin = ax + "px " + ay + "px";
      sway.style.animationDelay = delay + "s";
      mk("line", { x1: ax, y1: ay, x2: cx, y2: cy - r, stroke: "#D9B45E", "stroke-width": "1.1", "stroke-linecap": "round" }, sway);
      mk("circle", { cx: ax, cy: ay, r: 1.8, fill: "#EBCE86" }, sway);
      const g = mk("g", { filter: "url(#ornShadow)" }, sway);
      mk("circle", { cx: cx, cy: cy, r: r, fill: "#F6E5CC", stroke: "#FFFDF7", "stroke-width": "2.4" }, g);
      const k = (r * 1.15) / 26;
      mk("path", { d: HEART, fill: "#B3253D", transform: "translate(" + (cx - 12 * k).toFixed(2) + "," + (cy - 10.5 * k).toFixed(2) + ") scale(" + k.toFixed(3) + ")" }, g);
      const photo = nextPhoto();
      if (photo) putPhoto(cx - r + 1.4, cy - r + 1.4, (r - 1.4) * 2, (r - 1.4) * 2, photo, g, true);
      return g;
    }

    /* طبقة شجرة ناعمة (منفوخة) بحواف مدوّرة */
    function tierPath(apexX, apexY, bottomY, hw) {
      const left = apexX - hw, right = apexX + hw, h = bottomY - apexY;
      const bumps = Math.max(3, Math.round((hw * 2) / 24));
      const step = (right - left) / bumps;
      const dip = Math.min(13, hw * 0.16);
      let d = "M" + apexX + "," + apexY +
        " C" + (apexX + hw * 0.58) + "," + (apexY + h * 0.16) + " " + (right + 1) + "," + (bottomY - h * 0.46) + " " + right + "," + bottomY;
      for (let i = 1; i <= bumps; i++) {
        const xPrev = right - step * (i - 1);
        const x = right - step * i;
        d += " Q" + ((xPrev + x) / 2).toFixed(1) + "," + (bottomY + dip) + " " + x.toFixed(1) + "," + bottomY;
      }
      d += " C" + (left - 1) + "," + (bottomY - h * 0.46) + " " + (apexX - hw * 0.58) + "," + (apexY + h * 0.16) + " " + apexX + "," + apexY + " Z";
      return d;
    }

    /* ---------- 1) الطبقات ---------- */
    const tiers = [
      { apexY: 60, bottomY: 150, hw: 50 },
      { apexY: 106, bottomY: 210, hw: 76 },
      { apexY: 158, bottomY: 270, hw: 100 },
      { apexY: 212, bottomY: 326, hw: 118 }
    ];
    tiers.slice().reverse().forEach((t, ri) => {
      const i = tiers.length - 1 - ri;
      mk("path", { d: tierPath(150, t.apexY, t.bottomY, t.hw), fill: i % 2 ? "url(#green2)" : "url(#green1)" }, art);
    });

    /* ---------- 2) سلسلة اللمبات ---------- */
    const bulbColors = ["#F0473C", "#F7C948", "#59B45F", "#4E93E0"];
    function lightString(x1, y1, cx, cy, x2, y2, n) {
      const g = mk("g", { class: "lights" }, art);
      mk("path", { d: "M" + x1 + "," + y1 + " Q" + cx + "," + cy + " " + x2 + "," + y2, fill: "none", stroke: "rgba(16,48,33,.55)", "stroke-width": "1" }, g);
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n, mt = 1 - t;
        const x = mt * mt * x1 + 2 * mt * t * cx + t * t * x2;
        const y = mt * mt * y1 + 2 * mt * t * cy + t * t * y2;
        const c = bulbColors[i % bulbColors.length];
        const b = mk("g", { class: "bulb" }, g);
        b.style.animationDelay = (i * 0.27).toFixed(2) + "s";
        mk("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 7, fill: c, opacity: "0.18" }, b);
        mk("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 3.1, fill: c }, b);
        mk("circle", { cx: (x - 0.9).toFixed(1), cy: (y - 1).toFixed(1), r: 0.9, fill: "#fff", opacity: "0.85" }, b);
      }
    }
    lightString(104, 186, 150, 198, 196, 186, 6);
    lightString(88, 248, 150, 264, 212, 248, 8);
    lightString(74, 304, 150, 320, 226, 304, 9);

    /* ---------- 3) الجزع والأصّيص ---------- */
    mk("rect", { x: 141, y: 318, width: 18, height: 26, rx: 3, fill: "#7A4B2A" }, art);
    const pot = mk("g", { filter: "url(#ornShadow)" }, art);
    mk("path", { d: "M116,336 C116,372 129,388 150,388 C171,388 184,372 184,336 Z", fill: "url(#potG)" }, pot);
    mk("ellipse", { cx: 150, cy: 336, rx: 34, ry: 8, fill: "#7E1620" }, pot);
    mk("rect", { x: 117, y: 344, width: 66, height: 7, rx: 3.5, fill: "url(#ribbonG)", opacity: "0.95" }, pot);
    mk("ellipse", { cx: 150, cy: 336, rx: 34, ry: 8, fill: "none", stroke: "url(#ribbonG)", "stroke-width": "4.2" }, pot);

    /* ---------- 4) الصور المعلّقة على الشجرة ---------- */
    hangFrame(126, 128, 29, 36, -7, 134, 98, 0);
    hangFrame(180, 160, 28, 34, 6, 172, 132, 0.6);
    hangFrame(150, 210, 36, 44, -3, 150, 178, 1.2);
    hangFrame(99, 240, 29, 36, 5, 107, 210, 1.8);
    hangFrame(205, 252, 28, 34, -6, 197, 222, 2.4);
    hangFrame(150, 290, 31, 39, 4, 150, 258, 3);

    /* ---------- 5) علبة الهدية المفتوحة ---------- */
    const box = mk("g", { filter: "url(#ornShadow)" }, art);
    /* الغطا المفتوح ورا العلبة */
    const lid = mk("g", { transform: "rotate(-5 150 442)" }, box);
    mk("rect", { x: 76, y: 428, width: 148, height: 22, rx: 8, fill: "#A81E2B" }, lid);
    mk("rect", { x: 76, y: 428, width: 148, height: 5, rx: 2.5, fill: "#C93440" }, lid);
    /* الورق الكريمي جوه */
    mk("path", { d: "M78,456 C82,438 96,446 106,436 C116,446 130,434 142,440 C154,434 166,446 178,436 C190,446 204,438 218,456 Z", fill: "#FBF3E2" }, box);
    mk("path", { d: "M94,456 C100,444 112,450 122,442 C134,450 150,444 160,448 C170,444 184,448 194,456 Z", fill: "#FFFDF7", opacity: "0.7" }, box);
    /* جسم العلبة */
    mk("rect", { x: 70, y: 448, width: 160, height: 60, rx: 10, fill: "url(#boxG)" }, box);
    mk("rect", { x: 70, y: 494, width: 160, height: 14, rx: 8, fill: "#7E1420", opacity: "0.4" }, box);
    /* الشريطة والعقدة */
    mk("rect", { x: 141, y: 448, width: 18, height: 60, fill: "url(#ribbonG)" }, box);
    mk("path", { d: "M150,447 C131,433 112,439 115,450 C118,461 139,457 150,447 Z", fill: "url(#ribbonG)" }, box);
    mk("path", { d: "M150,447 C169,433 188,439 185,450 C182,461 161,457 150,447 Z", fill: "url(#ribbonG)" }, box);
    mk("circle", { cx: 150, cy: 446, r: 5.2, fill: "#F2DE9F" }, box);
    mk("circle", { cx: 150, cy: 446, r: 2.2, fill: "#D9BE72", opacity: "0.8" }, box);

    /* صور معلّقة على العلبة */
    hangFrame(97, 448, 34, 42, -7, 101, 430, 3.6);
    hangBall(206, 450, 14, 203, 432, 4.2);

    /* ---------- 6) طاقية بابا نويل ---------- */
    const hat = mk("g", { filter: "url(#ornShadow)" }, art);
    mk("path", { d: "M116,62 C116,36 129,15 148,10 C161,6 172,12 178,25 C163,31 152,45 155,62 Z", fill: "url(#boxG)" }, hat);
    mk("path", { d: "M116,62 C116,36 129,15 148,10 C152,9 156,9 160,10 C144,19 137,40 137,62 Z", fill: "#ffffff", opacity: "0.17" }, hat);
    mk("path", { d: "M148,10 C156,8 166,9 172,14 C160,20 152,26 145,34 C150,24 152,16 148,10 Z", fill: "#ffffff", opacity: "0.1" }, hat);
    mk("rect", { x: 108, y: 56, width: 52, height: 15, rx: 7.5, fill: "#FFFDF7", transform: "rotate(-3 134 63)" }, hat);
    mk("circle", { cx: 181, cy: 26, r: 8, fill: "#FFFDF7" }, hat);
    mk("circle", { cx: 178, cy: 23, r: 2.6, fill: "#E4DCCE", opacity: "0.9" }, hat);
  })();

  /* ---------- 2ج) نجوم صغيرة بتلمع في خلفية الشجرة ---------- */
  (function treeStars() {
    const box = document.getElementById("tree-stars");
    if (!box) return;
    for (let i = 0; i < 22; i++) {
      const st = document.createElement("i");
      const size = 1 + Math.random() * 2.2;
      st.style.width = size.toFixed(1) + "px";
      st.style.height = size.toFixed(1) + "px";
      st.style.left = (Math.random() * 100).toFixed(2) + "%";
      st.style.top = (Math.random() * 100).toFixed(2) + "%";
      st.style.animationDelay = (-Math.random() * 4).toFixed(2) + "s";
      st.style.animationDuration = (2.6 + Math.random() * 3).toFixed(1) + "s";
      box.appendChild(st);
    }
  })();

  /* ---------- 3) النصوص الثابتة من الإعدادات ---------- */
  const target = new Date(SETTINGS.TARGET_DATE);
  $("year").textContent = String(target.getFullYear());
  $("gate-wish").textContent = SETTINGS.WISH;
  $("tree-title").textContent = SETTINGS.TREE_TITLE || "";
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

  const startDate = new Date(SETTINGS.START_DATE || SETTINGS.TARGET_DATE);

  function tick() {
    let diff = Math.max(0, Date.now() - startDate.getTime());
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
   ⚙️ الإعدادات — كل حاجة عبدو ممكن يغيّرها موجودة هنا وبس
   غيّر اللي بين علامات التنصيص "" وسيب باقي الملف زي ما هو
   ========================================================== */

const SETTINGS = {

  // كلمة السر اللي بتفتح الموقع (بتفتح لوحدها أول ما تتكتب صح)
  PASSWORD: '3122025',

  // اسم اللي الهدية ليها (بيظهر في آخر الصفحة: "إلى ...")
  NAME: "حبيبتي",

  // سطر صغير تحت happy new year في شاشة كلمة السر
  WISH: "كل اللي نفسي فيه السنة دي معاك",

  // الجواب — بيتكتب حرف حرف. لو عايز سطر جديد اكتب \n
  LETTER: "مش عارف أبدأ منين، بس اللي متأكد منه إن السنة اللي فاتت كانت أحلى بوجودك.\nكل يوم معاك بيعدّي أخف وأحلى، وكل ضحكة منك بتفكرني إن الدنيا لسه بخير.\nودي هديتي ليك: كل اللي نفسي فيه السنة دي إننا نكون مع بعض.",

  // تاريخ رأس السنة (بيظهر في شاشة كلمة السر)
  TARGET_DATE: "2027-01-01T00:00:00",

  // تاريخ البداية اللي العدّاد بيعد منه لفوق (سنة-شهر-يوم T ساعة)
  START_DATE: "2024-12-03T00:00:00",

  // عنوان سيكشن الشجرة (الكبير الدهبي) + السطر الصغير اللي تحته
  TREE_TITLE: "زينة شجرتنا",
  TREE_LINE: "كل اللي يا رب السنة دي معانا",

  // الصور — حطّ صورك في مجلد images/ بنفس الأسماء دي أو غيّر الأسماء هنا
  // كل صورة: src (مسار الصورة) + caption (الكابشن اللي تحتها)
  PHOTOS: [
    { src: "images/photo1.jpg", caption: "" },
    { src: "images/photo2.jpg", caption: "" },
    { src: "images/photo3.jpg", caption: "" },
    { src: "images/photo4.jpg", caption: "" },
    { src: "images/photo5.jpg", caption: "" },
    { src: "images/photo6.jpg", caption: "" },
    { src: "images/photo7.jpg", caption: "" },
    { src: "images/photo8.jpg", caption: "" },
    { src: "images/photo9.jpg", caption: "أول مرة جبتلك وردة" },
    { src: "images/photo10.jpg", caption: "أول مرة ننزل سوا" },
    { src: "images/photo11.jpg", caption: "أول مرة ضحكتي من قلب" }
  ],

  // التواريخ — الأمثلة دي مجرد أمثلة، غيّرها بتواريخكم الحقيقية
  DATES: [
    { label: "أول مرة شوفتك", date: "١٩ نوفمبر ٢٠٢٤" },
    { label: "أول مرة جبتلك ورد", date: "١٢ يوليو ٢٠٢٦" },
    { label: "أول مرة خرجنا سوا", date: "١٩ مارس ٢٠٢٦" }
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

  /* ---------- 2ب) شجرة الكريسماس: صور معلّقة + لمبات + طاقية + هدية ---------- */
  (function buildTree() {
    const svg = document.getElementById("tree-svg");
    const art = document.getElementById("tree-art");
    if (!svg || !art) return;

    const NS = "http://www.w3.org/2000/svg";
    const XLINK = "http://www.w3.org/1999/xlink";
    const defs = svg.querySelector("defs") || document.createElementNS(NS, "defs");
    if (!defs.parentNode) svg.appendChild(defs);

    let uid = 0;
    const mk = (tag, attrs, parent) => {
      const n = document.createElementNS(NS, tag);
      if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(n);
      return n;
    };

    const photos = (SETTINGS.PHOTOS || []).filter((p) => p && p.src);
    let slot = 0;
    const nextPhoto = () => (photos.length ? photos[slot++ % photos.length] : null);
    const HEART = "M12 21 C4 15 0 11 0 6.5 C0 3 2.5 .5 5.5 .5 C8 .5 10.5 2 12 4.5 C13.5 2 16 .5 18.5 .5 C21.5 .5 24 3 24 6.5 C24 11 20 15 12 21 Z";

    /* الصورة: بتظهر لو الملف موجود، ولو مش موجود بيفضل البلاسهولدر الكريمي */
    function putPhoto(x, y, w, h, photo, parent, circle) {
      const id = "pc" + (++uid);
      const cp = mk("clipPath", { id: id }, defs);
      if (circle) mk("circle", { cx: x + w / 2, cy: y + h / 2, r: Math.min(w, h) / 2 }, cp);
      else mk("rect", { x: x, y: y, width: w, height: h, rx: 1.6 }, cp);
      const img = mk("image", {
        x: x, y: y, width: w, height: h,
        preserveAspectRatio: "xMidYMid slice",
        "clip-path": "url(#" + id + ")"
      }, parent);
      img.setAttribute("href", photo.src);
      img.setAttributeNS(XLINK, "xlink:href", photo.src);
      img.addEventListener("error", () => img.remove());
      return img;
    }

    /* برواز بولارويد معلّق بخيط دهبي */
    function hangFrame(cx, cy, w, h, rot, ax, ay, delay) {
      const sway = mk("g", { class: "sway" }, art);
      sway.style.transformOrigin = ax + "px " + ay + "px";
      sway.style.animationDelay = delay + "s";

      mk("line", { x1: ax, y1: ay, x2: cx, y2: cy - h / 2, stroke: "#D9B45E", "stroke-width": "1.1", "stroke-linecap": "round" }, sway);
      mk("circle", { cx: ax, cy: ay, r: 1.8, fill: "#EBCE86" }, sway);

      const g = mk("g", { transform: "rotate(" + rot + " " + cx + " " + cy + ")", filter: "url(#ornShadow)" }, sway);
      mk("rect", { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 3.2, fill: "#FFFDF7", stroke: "#E7D7B6", "stroke-width": "0.9" }, g);
      mk("rect", { x: cx - w / 2 + 1.8, y: cy - h / 2 + 1.8, width: w - 3.6, height: h - 3.6, rx: 2, fill: "none", stroke: "#C9A63E", "stroke-width": "0.6", opacity: "0.8" }, g);

      const px = cx - w / 2 + 3.2, py = cy - h / 2 + 3.2;
      const pw = w - 6.4, ph = h - 6.4 - Math.max(5, h * 0.2);
      mk("rect", { x: px, y: py, width: pw, height: ph, rx: 1.4, fill: "#F6E5CC" }, g);
      const k = Math.min(pw, ph) / 28;
      mk("path", { d: HEART, fill: "#B3253D", transform: "translate(" + (px + pw / 2 - 12 * k).toFixed(2) + "," + (py + ph / 2 - 10.5 * k).toFixed(2) + ") scale(" + k.toFixed(3) + ")" }, g);
      const photo = nextPhoto();
      if (photo) putPhoto(px, py, pw, ph, photo, g, false);
      /* زوايا دهبي صغيرة — شكل برواز مزخرف */
      const ix = cx - w / 2 + 3.2, iy = cy - h / 2 + 3.2, iw = w - 6.4, ih = h - 6.4;
      [[ix, iy], [ix + iw, iy], [ix, iy + ih], [ix + iw, iy + ih]].forEach((c) => {
        mk("circle", { cx: c[0], cy: c[1], r: 0.9, fill: "#C9A63E", opacity: "0.9" }, g);
      });
      mk("circle", { cx: cx, cy: cy - h / 2 + 0.6, r: 1.4, fill: "#C9A63E" }, g);
      return g;
    }

    /* كرة دايرية معلّقة */
    function hangBall(cx, cy, r, ax, ay, delay) {
      const sway = mk("g", { class: "sway" }, art);
      sway.style.transformOrigin = ax + "px " + ay + "px";
      sway.style.animationDelay = delay + "s";
      mk("line", { x1: ax, y1: ay, x2: cx, y2: cy - r, stroke: "#D9B45E", "stroke-width": "1.1", "stroke-linecap": "round" }, sway);
      mk("circle", { cx: ax, cy: ay, r: 1.8, fill: "#EBCE86" }, sway);
      const g = mk("g", { filter: "url(#ornShadow)" }, sway);
      mk("circle", { cx: cx, cy: cy, r: r, fill: "#F6E5CC", stroke: "#FFFDF7", "stroke-width": "2.4" }, g);
      const k = (r * 1.15) / 26;
      mk("path", { d: HEART, fill: "#B3253D", transform: "translate(" + (cx - 12 * k).toFixed(2) + "," + (cy - 10.5 * k).toFixed(2) + ") scale(" + k.toFixed(3) + ")" }, g);
      const photo = nextPhoto();
      if (photo) putPhoto(cx - r + 1.4, cy - r + 1.4, (r - 1.4) * 2, (r - 1.4) * 2, photo, g, true);
      return g;
    }

    /* طبقة شجرة ناعمة (منفوخة) بحواف مدوّرة */
    function tierPath(apexX, apexY, bottomY, hw) {
      const left = apexX - hw, right = apexX + hw, h = bottomY - apexY;
      const bumps = Math.max(3, Math.round((hw * 2) / 24));
      const step = (right - left) / bumps;
      const dip = Math.min(13, hw * 0.16);
      let d = "M" + apexX + "," + apexY +
        " C" + (apexX + hw * 0.58) + "," + (apexY + h * 0.16) + " " + (right + 1) + "," + (bottomY - h * 0.46) + " " + right + "," + bottomY;
      for (let i = 1; i <= bumps; i++) {
        const xPrev = right - step * (i - 1);
        const x = right - step * i;
        d += " Q" + ((xPrev + x) / 2).toFixed(1) + "," + (bottomY + dip) + " " + x.toFixed(1) + "," + bottomY;
      }
      d += " C" + (left - 1) + "," + (bottomY - h * 0.46) + " " + (apexX - hw * 0.58) + "," + (apexY + h * 0.16) + " " + apexX + "," + apexY + " Z";
      return d;
    }

    /* ---------- 1) الطبقات ---------- */
    const tiers = [
      { apexY: 60, bottomY: 150, hw: 50 },
      { apexY: 106, bottomY: 210, hw: 76 },
      { apexY: 158, bottomY: 270, hw: 100 },
      { apexY: 212, bottomY: 326, hw: 118 }
    ];
    tiers.slice().reverse().forEach((t, ri) => {
      const i = tiers.length - 1 - ri;
      mk("path", { d: tierPath(150, t.apexY, t.bottomY, t.hw), fill: i % 2 ? "url(#green2)" : "url(#green1)" }, art);
    });

    /* ---------- 2) سلسلة اللمبات ---------- */
    const bulbColors = ["#F0473C", "#F7C948", "#59B45F", "#4E93E0"];
    function lightString(x1, y1, cx, cy, x2, y2, n) {
      const g = mk("g", { class: "lights" }, art);
      mk("path", { d: "M" + x1 + "," + y1 + " Q" + cx + "," + cy + " " + x2 + "," + y2, fill: "none", stroke: "rgba(16,48,33,.55)", "stroke-width": "1" }, g);
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n, mt = 1 - t;
        const x = mt * mt * x1 + 2 * mt * t * cx + t * t * x2;
        const y = mt * mt * y1 + 2 * mt * t * cy + t * t * y2;
        const c = bulbColors[i % bulbColors.length];
        const b = mk("g", { class: "bulb" }, g);
        b.style.animationDelay = (i * 0.27).toFixed(2) + "s";
        mk("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 7, fill: c, opacity: "0.18" }, b);
        mk("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 3.1, fill: c }, b);
        mk("circle", { cx: (x - 0.9).toFixed(1), cy: (y - 1).toFixed(1), r: 0.9, fill: "#fff", opacity: "0.85" }, b);
      }
    }
    lightString(104, 186, 150, 198, 196, 186, 6);
    lightString(88, 248, 150, 264, 212, 248, 8);
    lightString(74, 304, 150, 320, 226, 304, 9);

    /* ---------- 3) الجزع والأصّيص ---------- */
    mk("rect", { x: 141, y: 318, width: 18, height: 26, rx: 3, fill: "#7A4B2A" }, art);
    const pot = mk("g", { filter: "url(#ornShadow)" }, art);
    mk("path", { d: "M116,336 C116,372 129,388 150,388 C171,388 184,372 184,336 Z", fill: "url(#potG)" }, pot);
    mk("ellipse", { cx: 150, cy: 336, rx: 34, ry: 8, fill: "#7E1620" }, pot);
    mk("rect", { x: 117, y: 344, width: 66, height: 7, rx: 3.5, fill: "url(#ribbonG)", opacity: "0.95" }, pot);
    mk("ellipse", { cx: 150, cy: 336, rx: 34, ry: 8, fill: "none", stroke: "url(#ribbonG)", "stroke-width": "4.2" }, pot);

    /* ---------- 4) الصور المعلّقة على الشجرة ---------- */
    hangFrame(126, 128, 29, 36, -7, 134, 98, 0);
    hangFrame(180, 160, 28, 34, 6, 172, 132, 0.6);
    hangFrame(150, 210, 36, 44, -3, 150, 178, 1.2);
    hangFrame(99, 240, 29, 36, 5, 107, 210, 1.8);
    hangFrame(205, 252, 28, 34, -6, 197, 222, 2.4);
    hangFrame(150, 290, 31, 39, 4, 150, 258, 3);

    /* ---------- 5) علبة الهدية المفتوحة ---------- */
    const box = mk("g", { filter: "url(#ornShadow)" }, art);
    /* الغطا المفتوح ورا العلبة */
    const lid = mk("g", { transform: "rotate(-5 150 442)" }, box);
    mk("rect", { x: 76, y: 428, width: 148, height: 22, rx: 8, fill: "#A81E2B" }, lid);
    mk("rect", { x: 76, y: 428, width: 148, height: 5, rx: 2.5, fill: "#C93440" }, lid);
    /* الورق الكريمي جوه */
    mk("path", { d: "M78,456 C82,438 96,446 106,436 C116,446 130,434 142,440 C154,434 166,446 178,436 C190,446 204,438 218,456 Z", fill: "#FBF3E2" }, box);
    mk("path", { d: "M94,456 C100,444 112,450 122,442 C134,450 150,444 160,448 C170,444 184,448 194,456 Z", fill: "#FFFDF7", opacity: "0.7" }, box);
    /* جسم العلبة */
    mk("rect", { x: 70, y: 448, width: 160, height: 60, rx: 10, fill: "url(#boxG)" }, box);
    mk("rect", { x: 70, y: 494, width: 160, height: 14, rx: 8, fill: "#7E1420", opacity: "0.4" }, box);
    /* الشريطة والعقدة */
    mk("rect", { x: 141, y: 448, width: 18, height: 60, fill: "url(#ribbonG)" }, box);
    mk("path", { d: "M150,447 C131,433 112,439 115,450 C118,461 139,457 150,447 Z", fill: "url(#ribbonG)" }, box);
    mk("path", { d: "M150,447 C169,433 188,439 185,450 C182,461 161,457 150,447 Z", fill: "url(#ribbonG)" }, box);
    mk("circle", { cx: 150, cy: 446, r: 5.2, fill: "#F2DE9F" }, box);
    mk("circle", { cx: 150, cy: 446, r: 2.2, fill: "#D9BE72", opacity: "0.8" }, box);

    /* صور معلّقة على العلبة */
    hangFrame(97, 448, 34, 42, -7, 101, 430, 3.6);
    hangBall(206, 450, 14, 203, 432, 4.2);

    /* ---------- 6) طاقية بابا نويل ---------- */
    const hat = mk("g", { filter: "url(#ornShadow)" }, art);
    mk("path", { d: "M116,62 C116,36 129,15 148,10 C161,6 172,12 178,25 C163,31 152,45 155,62 Z", fill: "url(#boxG)" }, hat);
    mk("path", { d: "M116,62 C116,36 129,15 148,10 C152,9 156,9 160,10 C144,19 137,40 137,62 Z", fill: "#ffffff", opacity: "0.17" }, hat);
    mk("path", { d: "M148,10 C156,8 166,9 172,14 C160,20 152,26 145,34 C150,24 152,16 148,10 Z", fill: "#ffffff", opacity: "0.1" }, hat);
    mk("rect", { x: 108, y: 56, width: 52, height: 15, rx: 7.5, fill: "#FFFDF7", transform: "rotate(-3 134 63)" }, hat);
    mk("circle", { cx: 181, cy: 26, r: 8, fill: "#FFFDF7" }, hat);
    mk("circle", { cx: 178, cy: 23, r: 2.6, fill: "#E4DCCE", opacity: "0.9" }, hat);
  })();

  /* ---------- 2ج) نجوم صغيرة بتلمع في خلفية الشجرة ---------- */
  (function treeStars() {
    const box = document.getElementById("tree-stars");
    if (!box) return;
    for (let i = 0; i < 22; i++) {
      const st = document.createElement("i");
      const size = 1 + Math.random() * 2.2;
      st.style.width = size.toFixed(1) + "px";
      st.style.height = size.toFixed(1) + "px";
      st.style.left = (Math.random() * 100).toFixed(2) + "%";
      st.style.top = (Math.random() * 100).toFixed(2) + "%";
      st.style.animationDelay = (-Math.random() * 4).toFixed(2) + "s";
      st.style.animationDuration = (2.6 + Math.random() * 3).toFixed(1) + "s";
      box.appendChild(st);
    }
  })();

  /* ---------- 3) النصوص الثابتة من الإعدادات ---------- */
  const target = new Date(SETTINGS.TARGET_DATE);
  $("year").textContent = String(target.getFullYear());
  $("gate-wish").textContent = SETTINGS.WISH;
  $("tree-title").textContent = SETTINGS.TREE_TITLE || "";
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

  const startDate = new Date(SETTINGS.START_DATE || SETTINGS.TARGET_DATE);

  function tick() {
    let diff = Math.max(0, Date.now() - startDate.getTime());
    const s = Math.floor(diff / 1000);
    const days = Math.floor(s / 86400);
    const hours = Math.floor((s % 86400) / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    cd.days.textContent = toAr(days);
    cd.hours.textContent = toAr(hours, 2);
    cd.mins.textContent = toAr(mins, 2);
    cd.secs.textContent = toAr(secs, 2);
   ⚙️ الإعدادات — كل حاجة عبدو ممكن يغيّرها موجودة هنا وبس
   غيّر اللي بين علامات التنصيص "" وسيب باقي الملف زي ما هو
   ========================================================== */

const SETTINGS = {

  // كلمة السر اللي بتفتح الموقع (بتفتح لوحدها أول ما تتكتب صح)
  PASSWORD: '3122025',

  // اسم اللي الهدية ليها (بيظهر في آخر الصفحة: "إلى ...")
  NAME: "حبيبتي",

  // سطر صغير تحت happy new year في شاشة كلمة السر
  WISH: "كل اللي نفسي فيه السنة دي معاك",

  // الجواب — بيتكتب حرف حرف. لو عايز سطر جديد اكتب \n
  LETTER: "مش عارف أبدأ منين، بس اللي متأكد منه إن السنة اللي فاتت كانت أحلى بوجودك.\nكل يوم معاك بيعدّي أخف وأحلى، وكل ضحكة منك بتفكرني إن الدنيا لسه بخير.\nودي هديتي ليك: كل اللي نفسي فيه السنة دي إننا نكون مع بعض.",

  // تاريخ رأس السنة (بيظهر في شاشة كلمة السر)
  TARGET_DATE: "2027-01-01T00:00:00",

  // تاريخ البداية اللي العدّاد بيعد منه لفوق (سنة-شهر-يوم T ساعة)
  START_DATE: "2024-12-03T00:00:00",

  // عنوان سيكشن الشجرة (الكبير الدهبي) + السطر الصغير اللي تحته
  TREE_TITLE: "زينة شجرتنا",
  TREE_LINE: "كل اللي يا رب السنة دي معانا",

  // الصور — حطّ صورك في مجلد images/ بنفس الأسماء دي أو غيّر الأسماء هنا
  // كل صورة: src (مسار الصورة) + caption (الكابشن اللي تحتها)
  PHOTOS: [
    { src: "images/photo1.jpg", caption: "" },
    { src: "images/photo2.jpg", caption: "" },
    { src: "images/photo3.jpg", caption: "" },
    { src: "images/photo4.jpg", caption: "" },
    { src: "images/photo5.jpg", caption: "" },
    { src: "images/photo6.jpg", caption: "" },
    { src: "images/photo7.jpg", caption: "" },
    { src: "images/photo8.jpg", caption: "" },
    { src: "images/photo9.jpg", caption: "أول مرة جبتلك وردة" },
    { src: "images/photo10.jpg", caption: "أول مرة ننزل سوا" },
    { src: "images/photo11.jpg", caption: "أول مرة ضحكتي من قلب" }
  ],

  // التواريخ — الأمثلة دي مجرد أمثلة، غيّرها بتواريخكم الحقيقية
  DATES: [
    { label: "أول مرة شوفتك", date: "١٩ نوفمبر ٢٠٢٥" },
    { label: "أول مرة جبتلك ورد", date: "١٢ يوليو ٢٠٢٦" },
    { label: "أول مرة خرجنا سوا", date: "١٩ مارس ٢٠٢٦" }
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

  /* ---------- 2ب) شجرة الكريسماس: صور معلّقة + لمبات + طاقية + هدية ---------- */
  (function buildTree() {
    const svg = document.getElementById("tree-svg");
    const art = document.getElementById("tree-art");
    if (!svg || !art) return;

    const NS = "http://www.w3.org/2000/svg";
    const XLINK = "http://www.w3.org/1999/xlink";
    const defs = svg.querySelector("defs") || document.createElementNS(NS, "defs");
    if (!defs.parentNode) svg.appendChild(defs);

    let uid = 0;
    const mk = (tag, attrs, parent) => {
      const n = document.createElementNS(NS, tag);
      if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(n);
      return n;
    };

    const photos = (SETTINGS.PHOTOS || []).filter((p) => p && p.src);
    let slot = 0;
    const nextPhoto = () => (photos.length ? photos[slot++ % photos.length] : null);
    const HEART = "M12 21 C4 15 0 11 0 6.5 C0 3 2.5 .5 5.5 .5 C8 .5 10.5 2 12 4.5 C13.5 2 16 .5 18.5 .5 C21.5 .5 24 3 24 6.5 C24 11 20 15 12 21 Z";

    /* الصورة: بتظهر لو الملف موجود، ولو مش موجود بيفضل البلاسهولدر الكريمي */
    function putPhoto(x, y, w, h, photo, parent, circle) {
      const id = "pc" + (++uid);
      const cp = mk("clipPath", { id: id }, defs);
      if (circle) mk("circle", { cx: x + w / 2, cy: y + h / 2, r: Math.min(w, h) / 2 }, cp);
      else mk("rect", { x: x, y: y, width: w, height: h, rx: 1.6 }, cp);
      const img = mk("image", {
        x: x, y: y, width: w, height: h,
        preserveAspectRatio: "xMidYMid slice",
        "clip-path": "url(#" + id + ")"
      }, parent);
      img.setAttribute("href", photo.src);
      img.setAttributeNS(XLINK, "xlink:href", photo.src);
      img.addEventListener("error", () => img.remove());
      return img;
    }

    /* برواز بولارويد معلّق بخيط دهبي */
    function hangFrame(cx, cy, w, h, rot, ax, ay, delay) {
      const sway = mk("g", { class: "sway" }, art);
      sway.style.transformOrigin = ax + "px " + ay + "px";
      sway.style.animationDelay = delay + "s";

      mk("line", { x1: ax, y1: ay, x2: cx, y2: cy - h / 2, stroke: "#D9B45E", "stroke-width": "1.1", "stroke-linecap": "round" }, sway);
      mk("circle", { cx: ax, cy: ay, r: 1.8, fill: "#EBCE86" }, sway);

      const g = mk("g", { transform: "rotate(" + rot + " " + cx + " " + cy + ")", filter: "url(#ornShadow)" }, sway);
      mk("rect", { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 3.2, fill: "#FFFDF7", stroke: "#E7D7B6", "stroke-width": "0.9" }, g);
      mk("rect", { x: cx - w / 2 + 1.8, y: cy - h / 2 + 1.8, width: w - 3.6, height: h - 3.6, rx: 2, fill: "none", stroke: "#C9A63E", "stroke-width": "0.6", opacity: "0.8" }, g);

      const px = cx - w / 2 + 3.2, py = cy - h / 2 + 3.2;
      const pw = w - 6.4, ph = h - 6.4 - Math.max(5, h * 0.2);
      mk("rect", { x: px, y: py, width: pw, height: ph, rx: 1.4, fill: "#F6E5CC" }, g);
      const k = Math.min(pw, ph) / 28;
      mk("path", { d: HEART, fill: "#B3253D", transform: "translate(" + (px + pw / 2 - 12 * k).toFixed(2) + "," + (py + ph / 2 - 10.5 * k).toFixed(2) + ") scale(" + k.toFixed(3) + ")" }, g);
      const photo = nextPhoto();
      if (photo) putPhoto(px, py, pw, ph, photo, g, false);
      /* زوايا دهبي صغيرة — شكل برواز مزخرف */
      const ix = cx - w / 2 + 3.2, iy = cy - h / 2 + 3.2, iw = w - 6.4, ih = h - 6.4;
      [[ix, iy], [ix + iw, iy], [ix, iy + ih], [ix + iw, iy + ih]].forEach((c) => {
        mk("circle", { cx: c[0], cy: c[1], r: 0.9, fill: "#C9A63E", opacity: "0.9" }, g);
      });
      mk("circle", { cx: cx, cy: cy - h / 2 + 0.6, r: 1.4, fill: "#C9A63E" }, g);
      return g;
    }

    /* كرة دايرية معلّقة */
    function hangBall(cx, cy, r, ax, ay, delay) {
      const sway = mk("g", { class: "sway" }, art);
      sway.style.transformOrigin = ax + "px " + ay + "px";
      sway.style.animationDelay = delay + "s";
      mk("line", { x1: ax, y1: ay, x2: cx, y2: cy - r, stroke: "#D9B45E", "stroke-width": "1.1", "stroke-linecap": "round" }, sway);
      mk("circle", { cx: ax, cy: ay, r: 1.8, fill: "#EBCE86" }, sway);
      const g = mk("g", { filter: "url(#ornShadow)" }, sway);
      mk("circle", { cx: cx, cy: cy, r: r, fill: "#F6E5CC", stroke: "#FFFDF7", "stroke-width": "2.4" }, g);
      const k = (r * 1.15) / 26;
      mk("path", { d: HEART, fill: "#B3253D", transform: "translate(" + (cx - 12 * k).toFixed(2) + "," + (cy - 10.5 * k).toFixed(2) + ") scale(" + k.toFixed(3) + ")" }, g);
      const photo = nextPhoto();
      if (photo) putPhoto(cx - r + 1.4, cy - r + 1.4, (r - 1.4) * 2, (r - 1.4) * 2, photo, g, true);
      return g;
    }

    /* طبقة شجرة ناعمة (منفوخة) بحواف مدوّرة */
    function tierPath(apexX, apexY, bottomY, hw) {
      const left = apexX - hw, right = apexX + hw, h = bottomY - apexY;
      const bumps = Math.max(3, Math.round((hw * 2) / 24));
      const step = (right - left) / bumps;
      const dip = Math.min(13, hw * 0.16);
      let d = "M" + apexX + "," + apexY +
        " C" + (apexX + hw * 0.58) + "," + (apexY + h * 0.16) + " " + (right + 1) + "," + (bottomY - h * 0.46) + " " + right + "," + bottomY;
      for (let i = 1; i <= bumps; i++) {
        const xPrev = right - step * (i - 1);
        const x = right - step * i;
        d += " Q" + ((xPrev + x) / 2).toFixed(1) + "," + (bottomY + dip) + " " + x.toFixed(1) + "," + bottomY;
      }
      d += " C" + (left - 1) + "," + (bottomY - h * 0.46) + " " + (apexX - hw * 0.58) + "," + (apexY + h * 0.16) + " " + apexX + "," + apexY + " Z";
      return d;
    }

    /* ---------- 1) الطبقات ---------- */
    const tiers = [
      { apexY: 60, bottomY: 150, hw: 50 },
      { apexY: 106, bottomY: 210, hw: 76 },
      { apexY: 158, bottomY: 270, hw: 100 },
      { apexY: 212, bottomY: 326, hw: 118 }
    ];
    tiers.slice().reverse().forEach((t, ri) => {
      const i = tiers.length - 1 - ri;
      mk("path", { d: tierPath(150, t.apexY, t.bottomY, t.hw), fill: i % 2 ? "url(#green2)" : "url(#green1)" }, art);
    });

    /* ---------- 2) سلسلة اللمبات ---------- */
    const bulbColors = ["#F0473C", "#F7C948", "#59B45F", "#4E93E0"];
    function lightString(x1, y1, cx, cy, x2, y2, n) {
      const g = mk("g", { class: "lights" }, art);
      mk("path", { d: "M" + x1 + "," + y1 + " Q" + cx + "," + cy + " " + x2 + "," + y2, fill: "none", stroke: "rgba(16,48,33,.55)", "stroke-width": "1" }, g);
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n, mt = 1 - t;
        const x = mt * mt * x1 + 2 * mt * t * cx + t * t * x2;
        const y = mt * mt * y1 + 2 * mt * t * cy + t * t * y2;
        const c = bulbColors[i % bulbColors.length];
        const b = mk("g", { class: "bulb" }, g);
        b.style.animationDelay = (i * 0.27).toFixed(2) + "s";
        mk("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 7, fill: c, opacity: "0.18" }, b);
        mk("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 3.1, fill: c }, b);
        mk("circle", { cx: (x - 0.9).toFixed(1), cy: (y - 1).toFixed(1), r: 0.9, fill: "#fff", opacity: "0.85" }, b);
      }
    }
    lightString(104, 186, 150, 198, 196, 186, 6);
    lightString(88, 248, 150, 264, 212, 248, 8);
    lightString(74, 304, 150, 320, 226, 304, 9);

    /* ---------- 3) الجزع والأصّيص ---------- */
    mk("rect", { x: 141, y: 318, width: 18, height: 26, rx: 3, fill: "#7A4B2A" }, art);
    const pot = mk("g", { filter: "url(#ornShadow)" }, art);
    mk("path", { d: "M116,336 C116,372 129,388 150,388 C171,388 184,372 184,336 Z", fill: "url(#potG)" }, pot);
    mk("ellipse", { cx: 150, cy: 336, rx: 34, ry: 8, fill: "#7E1620" }, pot);
    mk("rect", { x: 117, y: 344, width: 66, height: 7, rx: 3.5, fill: "url(#ribbonG)", opacity: "0.95" }, pot);
    mk("ellipse", { cx: 150, cy: 336, rx: 34, ry: 8, fill: "none", stroke: "url(#ribbonG)", "stroke-width": "4.2" }, pot);

    /* ---------- 4) الصور المعلّقة على الشجرة ---------- */
    hangFrame(126, 128, 29, 36, -7, 134, 98, 0);
    hangFrame(180, 160, 28, 34, 6, 172, 132, 0.6);
    hangFrame(150, 210, 36, 44, -3, 150, 178, 1.2);
    hangFrame(99, 240, 29, 36, 5, 107, 210, 1.8);
    hangFrame(205, 252, 28, 34, -6, 197, 222, 2.4);
    hangFrame(150, 290, 31, 39, 4, 150, 258, 3);

    /* ---------- 5) علبة الهدية المفتوحة ---------- */
    const box = mk("g", { filter: "url(#ornShadow)" }, art);
    /* الغطا المفتوح ورا العلبة */
    const lid = mk("g", { transform: "rotate(-5 150 442)" }, box);
    mk("rect", { x: 76, y: 428, width: 148, height: 22, rx: 8, fill: "#A81E2B" }, lid);
    mk("rect", { x: 76, y: 428, width: 148, height: 5, rx: 2.5, fill: "#C93440" }, lid);
    /* الورق الكريمي جوه */
    mk("path", { d: "M78,456 C82,438 96,446 106,436 C116,446 130,434 142,440 C154,434 166,446 178,436 C190,446 204,438 218,456 Z", fill: "#FBF3E2" }, box);
    mk("path", { d: "M94,456 C100,444 112,450 122,442 C134,450 150,444 160,448 C170,444 184,448 194,456 Z", fill: "#FFFDF7", opacity: "0.7" }, box);
    /* جسم العلبة */
    mk("rect", { x: 70, y: 448, width: 160, height: 60, rx: 10, fill: "url(#boxG)" }, box);
    mk("rect", { x: 70, y: 494, width: 160, height: 14, rx: 8, fill: "#7E1420", opacity: "0.4" }, box);
    /* الشريطة والعقدة */
    mk("rect", { x: 141, y: 448, width: 18, height: 60, fill: "url(#ribbonG)" }, box);
    mk("path", { d: "M150,447 C131,433 112,439 115,450 C118,461 139,457 150,447 Z", fill: "url(#ribbonG)" }, box);
    mk("path", { d: "M150,447 C169,433 188,439 185,450 C182,461 161,457 150,447 Z", fill: "url(#ribbonG)" }, box);
    mk("circle", { cx: 150, cy: 446, r: 5.2, fill: "#F2DE9F" }, box);
    mk("circle", { cx: 150, cy: 446, r: 2.2, fill: "#D9BE72", opacity: "0.8" }, box);

    /* صور معلّقة على العلبة */
    hangFrame(97, 448, 34, 42, -7, 101, 430, 3.6);
    hangBall(206, 450, 14, 203, 432, 4.2);

    /* ---------- 6) طاقية بابا نويل ---------- */
    const hat = mk("g", { filter: "url(#ornShadow)" }, art);
    mk("path", { d: "M116,62 C116,36 129,15 148,10 C161,6 172,12 178,25 C163,31 152,45 155,62 Z", fill: "url(#boxG)" }, hat);
    mk("path", { d: "M116,62 C116,36 129,15 148,10 C152,9 156,9 160,10 C144,19 137,40 137,62 Z", fill: "#ffffff", opacity: "0.17" }, hat);
    mk("path", { d: "M148,10 C156,8 166,9 172,14 C160,20 152,26 145,34 C150,24 152,16 148,10 Z", fill: "#ffffff", opacity: "0.1" }, hat);
    mk("rect", { x: 108, y: 56, width: 52, height: 15, rx: 7.5, fill: "#FFFDF7", transform: "rotate(-3 134 63)" }, hat);
    mk("circle", { cx: 181, cy: 26, r: 8, fill: "#FFFDF7" }, hat);
    mk("circle", { cx: 178, cy: 23, r: 2.6, fill: "#E4DCCE", opacity: "0.9" }, hat);
  })();

  /* ---------- 2ج) نجوم صغيرة بتلمع في خلفية الشجرة ---------- */
  (function treeStars() {
    const box = document.getElementById("tree-stars");
    if (!box) return;
    for (let i = 0; i < 22; i++) {
      const st = document.createElement("i");
      const size = 1 + Math.random() * 2.2;
      st.style.width = size.toFixed(1) + "px";
      st.style.height = size.toFixed(1) + "px";
      st.style.left = (Math.random() * 100).toFixed(2) + "%";
      st.style.top = (Math.random() * 100).toFixed(2) + "%";
      st.style.animationDelay = (-Math.random() * 4).toFixed(2) + "s";
      st.style.animationDuration = (2.6 + Math.random() * 3).toFixed(1) + "s";
      box.appendChild(st);
    }
  })();

  /* ---------- 3) النصوص الثابتة من الإعدادات ---------- */
  const target = new Date(SETTINGS.TARGET_DATE);
  $("year").textContent = String(target.getFullYear());
  $("gate-wish").textContent = SETTINGS.WISH;
  $("tree-title").textContent = SETTINGS.TREE_TITLE || "";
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

  const startDate = new Date(SETTINGS.START_DATE || SETTINGS.TARGET_DATE);

  function tick() {
    let diff = Math.max(0, Date.now() - startDate.getTime());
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
   ⚙️ الإعدادات — كل حاجة عبدو ممكن يغيّرها موجودة هنا وبس
   غيّر اللي بين علامات التنصيص "" وسيب باقي الملف زي ما هو
   ========================================================== */

const SETTINGS = {

  // كلمة السر اللي بتفتح الموقع (بتفتح لوحدها أول ما تتكتب صح)
  PASSWORD: '3122025',

  // اسم اللي الهدية ليها (بيظهر في آخر الصفحة: "إلى ...")
  NAME: "حبيبتي",

  // سطر صغير تحت happy new year في شاشة كلمة السر
  WISH: "كل اللي نفسي فيه السنة دي معاك",

  // الجواب — بيتكتب حرف حرف. لو عايز سطر جديد اكتب \n
  LETTER: "مش عارف أبدأ منين، بس اللي متأكد منه إن السنة اللي فاتت كانت أحلى بوجودك.\nكل يوم معاك بيعدّي أخف وأحلى، وكل ضحكة منك بتفكرني إن الدنيا لسه بخير.\nودي هديتي ليك: كل اللي نفسي فيه السنة دي إننا نكون مع بعض.",

  // تاريخ رأس السنة (بيظهر في شاشة كلمة السر)
  TARGET_DATE: "2027-01-01T00:00:00",

  // تاريخ البداية اللي العدّاد بيعد منه لفوق (سنة-شهر-يوم T ساعة)
  START_DATE: '2025-12-03T00:00:00',

  // عنوان سيكشن الشجرة (الكبير الدهبي) + السطر الصغير اللي تحته
  TREE_TITLE: "زينة شجرتنا",
  TREE_LINE: "كل اللي يا رب السنة دي معانا",

  // الصور — حطّ صورك في مجلد images/ بنفس الأسماء دي أو غيّر الأسماء هنا
  // كل صورة: src (مسار الصورة) + caption (الكابشن اللي تحتها)
  PHOTOS: [
    { src: "images/photo1.jpg", caption: "" },
    { src: "images/photo2.jpg", caption: "" },
    { src: "images/photo3.jpg", caption: "" },
    { src: "images/photo4.jpg", caption: "" },
    { src: "images/photo5.jpg", caption: "" },
    { src: "images/photo6.jpg", caption: "" },
    { src: "images/photo7.jpg", caption: "" },
    { src: "images/photo8.jpg", caption: "" },
    { src: "images/photo9.jpg", caption: "أول مرة جبتلك وردة" },
    { src: "images/photo10.jpg", caption: "أول مرة ننزل سوا" },
    { src: "images/photo11.jpg", caption: "أول مرة ضحكتي من قلب" }
  ],

  // التواريخ — الأمثلة دي مجرد أمثلة، غيّرها بتواريخكم الحقيقية
  DATES: [
    { label: "أول مرة شوفتك", date: "١٩ نوفمبر ٢٠٢٥" },
    { label: "أول مرة جبتلك ورد", date: "١٢ يوليو ٢٠٢٦" },
    { label: "أول مرة خرجنا سوا", date: "١٩ مارس ٢٠٢٦" }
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

  /* ---------- 2ب) شجرة الكريسماس: صور معلّقة + لمبات + طاقية + هدية ---------- */
  (function buildTree() {
    const svg = document.getElementById("tree-svg");
    const art = document.getElementById("tree-art");
    if (!svg || !art) return;

    const NS = "http://www.w3.org/2000/svg";
    const XLINK = "http://www.w3.org/1999/xlink";
    const defs = svg.querySelector("defs") || document.createElementNS(NS, "defs");
    if (!defs.parentNode) svg.appendChild(defs);

    let uid = 0;
    const mk = (tag, attrs, parent) => {
      const n = document.createElementNS(NS, tag);
      if (attrs) for (const k in attrs) n.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(n);
      return n;
    };

    const photos = (SETTINGS.PHOTOS || []).filter((p) => p && p.src);
    let slot = 0;
    const nextPhoto = () => (photos.length ? photos[slot++ % photos.length] : null);
    const HEART = "M12 21 C4 15 0 11 0 6.5 C0 3 2.5 .5 5.5 .5 C8 .5 10.5 2 12 4.5 C13.5 2 16 .5 18.5 .5 C21.5 .5 24 3 24 6.5 C24 11 20 15 12 21 Z";

    /* الصورة: بتظهر لو الملف موجود، ولو مش موجود بيفضل البلاسهولدر الكريمي */
    function putPhoto(x, y, w, h, photo, parent, circle) {
      const id = "pc" + (++uid);
      const cp = mk("clipPath", { id: id }, defs);
      if (circle) mk("circle", { cx: x + w / 2, cy: y + h / 2, r: Math.min(w, h) / 2 }, cp);
      else mk("rect", { x: x, y: y, width: w, height: h, rx: 1.6 }, cp);
      const img = mk("image", {
        x: x, y: y, width: w, height: h,
        preserveAspectRatio: "xMidYMid slice",
        "clip-path": "url(#" + id + ")"
      }, parent);
      img.setAttribute("href", photo.src);
      img.setAttributeNS(XLINK, "xlink:href", photo.src);
      img.addEventListener("error", () => img.remove());
      return img;
    }

    /* برواز بولارويد معلّق بخيط دهبي */
    function hangFrame(cx, cy, w, h, rot, ax, ay, delay) {
      const sway = mk("g", { class: "sway" }, art);
      sway.style.transformOrigin = ax + "px " + ay + "px";
      sway.style.animationDelay = delay + "s";

      mk("line", { x1: ax, y1: ay, x2: cx, y2: cy - h / 2, stroke: "#D9B45E", "stroke-width": "1.1", "stroke-linecap": "round" }, sway);
      mk("circle", { cx: ax, cy: ay, r: 1.8, fill: "#EBCE86" }, sway);

      const g = mk("g", { transform: "rotate(" + rot + " " + cx + " " + cy + ")", filter: "url(#ornShadow)" }, sway);
      mk("rect", { x: cx - w / 2, y: cy - h / 2, width: w, height: h, rx: 3.2, fill: "#FFFDF7", stroke: "#E7D7B6", "stroke-width": "0.9" }, g);
      mk("rect", { x: cx - w / 2 + 1.8, y: cy - h / 2 + 1.8, width: w - 3.6, height: h - 3.6, rx: 2, fill: "none", stroke: "#C9A63E", "stroke-width": "0.6", opacity: "0.8" }, g);

      const px = cx - w / 2 + 3.2, py = cy - h / 2 + 3.2;
      const pw = w - 6.4, ph = h - 6.4 - Math.max(5, h * 0.2);
      mk("rect", { x: px, y: py, width: pw, height: ph, rx: 1.4, fill: "#F6E5CC" }, g);
      const k = Math.min(pw, ph) / 28;
      mk("path", { d: HEART, fill: "#B3253D", transform: "translate(" + (px + pw / 2 - 12 * k).toFixed(2) + "," + (py + ph / 2 - 10.5 * k).toFixed(2) + ") scale(" + k.toFixed(3) + ")" }, g);
      const photo = nextPhoto();
      if (photo) putPhoto(px, py, pw, ph, photo, g, false);
      /* زوايا دهبي صغيرة — شكل برواز مزخرف */
      const ix = cx - w / 2 + 3.2, iy = cy - h / 2 + 3.2, iw = w - 6.4, ih = h - 6.4;
      [[ix, iy], [ix + iw, iy], [ix, iy + ih], [ix + iw, iy + ih]].forEach((c) => {
        mk("circle", { cx: c[0], cy: c[1], r: 0.9, fill: "#C9A63E", opacity: "0.9" }, g);
      });
      mk("circle", { cx: cx, cy: cy - h / 2 + 0.6, r: 1.4, fill: "#C9A63E" }, g);
      return g;
    }

    /* كرة دايرية معلّقة */
    function hangBall(cx, cy, r, ax, ay, delay) {
      const sway = mk("g", { class: "sway" }, art);
      sway.style.transformOrigin = ax + "px " + ay + "px";
      sway.style.animationDelay = delay + "s";
      mk("line", { x1: ax, y1: ay, x2: cx, y2: cy - r, stroke: "#D9B45E", "stroke-width": "1.1", "stroke-linecap": "round" }, sway);
      mk("circle", { cx: ax, cy: ay, r: 1.8, fill: "#EBCE86" }, sway);
      const g = mk("g", { filter: "url(#ornShadow)" }, sway);
      mk("circle", { cx: cx, cy: cy, r: r, fill: "#F6E5CC", stroke: "#FFFDF7", "stroke-width": "2.4" }, g);
      const k = (r * 1.15) / 26;
      mk("path", { d: HEART, fill: "#B3253D", transform: "translate(" + (cx - 12 * k).toFixed(2) + "," + (cy - 10.5 * k).toFixed(2) + ") scale(" + k.toFixed(3) + ")" }, g);
      const photo = nextPhoto();
      if (photo) putPhoto(cx - r + 1.4, cy - r + 1.4, (r - 1.4) * 2, (r - 1.4) * 2, photo, g, true);
      return g;
    }

    /* طبقة شجرة ناعمة (منفوخة) بحواف مدوّرة */
    function tierPath(apexX, apexY, bottomY, hw) {
      const left = apexX - hw, right = apexX + hw, h = bottomY - apexY;
      const bumps = Math.max(3, Math.round((hw * 2) / 24));
      const step = (right - left) / bumps;
      const dip = Math.min(13, hw * 0.16);
      let d = "M" + apexX + "," + apexY +
        " C" + (apexX + hw * 0.58) + "," + (apexY + h * 0.16) + " " + (right + 1) + "," + (bottomY - h * 0.46) + " " + right + "," + bottomY;
      for (let i = 1; i <= bumps; i++) {
        const xPrev = right - step * (i - 1);
        const x = right - step * i;
        d += " Q" + ((xPrev + x) / 2).toFixed(1) + "," + (bottomY + dip) + " " + x.toFixed(1) + "," + bottomY;
      }
      d += " C" + (left - 1) + "," + (bottomY - h * 0.46) + " " + (apexX - hw * 0.58) + "," + (apexY + h * 0.16) + " " + apexX + "," + apexY + " Z";
      return d;
    }

    /* ---------- 1) الطبقات ---------- */
    const tiers = [
      { apexY: 60, bottomY: 150, hw: 50 },
      { apexY: 106, bottomY: 210, hw: 76 },
      { apexY: 158, bottomY: 270, hw: 100 },
      { apexY: 212, bottomY: 326, hw: 118 }
    ];
    tiers.slice().reverse().forEach((t, ri) => {
      const i = tiers.length - 1 - ri;
      mk("path", { d: tierPath(150, t.apexY, t.bottomY, t.hw), fill: i % 2 ? "url(#green2)" : "url(#green1)" }, art);
    });

    /* ---------- 2) سلسلة اللمبات ---------- */
    const bulbColors = ["#F0473C", "#F7C948", "#59B45F", "#4E93E0"];
    function lightString(x1, y1, cx, cy, x2, y2, n) {
      const g = mk("g", { class: "lights" }, art);
      mk("path", { d: "M" + x1 + "," + y1 + " Q" + cx + "," + cy + " " + x2 + "," + y2, fill: "none", stroke: "rgba(16,48,33,.55)", "stroke-width": "1" }, g);
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n, mt = 1 - t;
        const x = mt * mt * x1 + 2 * mt * t * cx + t * t * x2;
        const y = mt * mt * y1 + 2 * mt * t * cy + t * t * y2;
        const c = bulbColors[i % bulbColors.length];
        const b = mk("g", { class: "bulb" }, g);
        b.style.animationDelay = (i * 0.27).toFixed(2) + "s";
        mk("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 7, fill: c, opacity: "0.18" }, b);
        mk("circle", { cx: x.toFixed(1), cy: y.toFixed(1), r: 3.1, fill: c }, b);
        mk("circle", { cx: (x - 0.9).toFixed(1), cy: (y - 1).toFixed(1), r: 0.9, fill: "#fff", opacity: "0.85" }, b);
      }
    }
    lightString(104, 186, 150, 198, 196, 186, 6);
    lightString(88, 248, 150, 264, 212, 248, 8);
    lightString(74, 304, 150, 320, 226, 304, 9);

    /* ---------- 3) الجزع والأصّيص ---------- */
    mk("rect", { x: 141, y: 318, width: 18, height: 26, rx: 3, fill: "#7A4B2A" }, art);
    const pot = mk("g", { filter: "url(#ornShadow)" }, art);
    mk("path", { d: "M116,336 C116,372 129,388 150,388 C171,388 184,372 184,336 Z", fill: "url(#potG)" }, pot);
    mk("ellipse", { cx: 150, cy: 336, rx: 34, ry: 8, fill: "#7E1620" }, pot);
    mk("rect", { x: 117, y: 344, width: 66, height: 7, rx: 3.5, fill: "url(#ribbonG)", opacity: "0.95" }, pot);
    mk("ellipse", { cx: 150, cy: 336, rx: 34, ry: 8, fill: "none", stroke: "url(#ribbonG)", "stroke-width": "4.2" }, pot);

    /* ---------- 4) الصور المعلّقة على الشجرة ---------- */
    hangFrame(126, 128, 29, 36, -7, 134, 98, 0);
    hangFrame(180, 160, 28, 34, 6, 172, 132, 0.6);
    hangFrame(150, 210, 36, 44, -3, 150, 178, 1.2);
    hangFrame(99, 240, 29, 36, 5, 107, 210, 1.8);
    hangFrame(205, 252, 28, 34, -6, 197, 222, 2.4);
    hangFrame(150, 290, 31, 39, 4, 150, 258, 3);

    /* ---------- 5) علبة الهدية المفتوحة ---------- */
    const box = mk("g", { filter: "url(#ornShadow)" }, art);
    /* الغطا المفتوح ورا العلبة */
    const lid = mk("g", { transform: "rotate(-5 150 442)" }, box);
    mk("rect", { x: 76, y: 428, width: 148, height: 22, rx: 8, fill: "#A81E2B" }, lid);
    mk("rect", { x: 76, y: 428, width: 148, height: 5, rx: 2.5, fill: "#C93440" }, lid);
    /* الورق الكريمي جوه */
    mk("path", { d: "M78,456 C82,438 96,446 106,436 C116,446 130,434 142,440 C154,434 166,446 178,436 C190,446 204,438 218,456 Z", fill: "#FBF3E2" }, box);
    mk("path", { d: "M94,456 C100,444 112,450 122,442 C134,450 150,444 160,448 C170,444 184,448 194,456 Z", fill: "#FFFDF7", opacity: "0.7" }, box);
    /* جسم العلبة */
    mk("rect", { x: 70, y: 448, width: 160, height: 60, rx: 10, fill: "url(#boxG)" }, box);
    mk("rect", { x: 70, y: 494, width: 160, height: 14, rx: 8, fill: "#7E1420", opacity: "0.4" }, box);
    /* الشريطة والعقدة */
    mk("rect", { x: 141, y: 448, width: 18, height: 60, fill: "url(#ribbonG)" }, box);
    mk("path", { d: "M150,447 C131,433 112,439 115,450 C118,461 139,457 150,447 Z", fill: "url(#ribbonG)" }, box);
    mk("path", { d: "M150,447 C169,433 188,439 185,450 C182,461 161,457 150,447 Z", fill: "url(#ribbonG)" }, box);
    mk("circle", { cx: 150, cy: 446, r: 5.2, fill: "#F2DE9F" }, box);
    mk("circle", { cx: 150, cy: 446, r: 2.2, fill: "#D9BE72", opacity: "0.8" }, box);

    /* صور معلّقة على العلبة */
    hangFrame(97, 448, 34, 42, -7, 101, 430, 3.6);
    hangBall(206, 450, 14, 203, 432, 4.2);

    /* ---------- 6) طاقية بابا نويل ---------- */
    const hat = mk("g", { filter: "url(#ornShadow)" }, art);
    mk("path", { d: "M116,62 C116,36 129,15 148,10 C161,6 172,12 178,25 C163,31 152,45 155,62 Z", fill: "url(#boxG)" }, hat);
    mk("path", { d: "M116,62 C116,36 129,15 148,10 C152,9 156,9 160,10 C144,19 137,40 137,62 Z", fill: "#ffffff", opacity: "0.17" }, hat);
    mk("path", { d: "M148,10 C156,8 166,9 172,14 C160,20 152,26 145,34 C150,24 152,16 148,10 Z", fill: "#ffffff", opacity: "0.1" }, hat);
    mk("rect", { x: 108, y: 56, width: 52, height: 15, rx: 7.5, fill: "#FFFDF7", transform: "rotate(-3 134 63)" }, hat);
    mk("circle", { cx: 181, cy: 26, r: 8, fill: "#FFFDF7" }, hat);
    mk("circle", { cx: 178, cy: 23, r: 2.6, fill: "#E4DCCE", opacity: "0.9" }, hat);
  })();

  /* ---------- 2ج) نجوم صغيرة بتلمع في خلفية الشجرة ---------- */
  (function treeStars() {
    const box = document.getElementById("tree-stars");
    if (!box) return;
    for (let i = 0; i < 22; i++) {
      const st = document.createElement("i");
      const size = 1 + Math.random() * 2.2;
      st.style.width = size.toFixed(1) + "px";
      st.style.height = size.toFixed(1) + "px";
      st.style.left = (Math.random() * 100).toFixed(2) + "%";
      st.style.top = (Math.random() * 100).toFixed(2) + "%";
      st.style.animationDelay = (-Math.random() * 4).toFixed(2) + "s";
      st.style.animationDuration = (2.6 + Math.random() * 3).toFixed(1) + "s";
      box.appendChild(st);
    }
  })();

  /* ---------- 3) النصوص الثابتة من الإعدادات ---------- */
  const target = new Date(SETTINGS.TARGET_DATE);
  $("year").textContent = String(target.getFullYear());
  $("gate-wish").textContent = SETTINGS.WISH;
  $("tree-title").textContent = SETTINGS.TREE_TITLE || "";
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

  const startDate = new Date(SETTINGS.START_DATE || SETTINGS.TARGET_DATE);

  function tick() {
    let diff = Math.max(0, Date.now() - startDate.getTime());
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

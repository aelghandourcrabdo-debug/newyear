/* ==========================================================
   ⚙️ الإعدادات — كل اللي هتغيّره موجود هنا وبس
   غيّر القيم اللي بين علامات التنصيص "" وسيب باقي الكود زي ما هو
   ========================================================== */

const SETTINGS = {

  // كلمة السر اللي بتفتح الهدية (خليها بالحروف الإنجليزية أو الأرقام)
  PASSWORD: "3122024",

  // اسم اللي الهدية ليها — بيظهر في الترحيب
  NAME: "حبيبتي",

  // الرسالة اللي بتظهر بعد كلمة السر
  MESSAGE: "كل سنة وأنت أجمل حاجة فيها، وكل أمنياتك تتحقق السنة الجديدة.\nدي هدية صغيرة… فيها صورنا وشجرة وعدّاد بيعدّ لحد ما السنة تبدأ.",

  // تاريخ رأس السنة (سنة-شهر-يوم ثم حرف T ثم الساعة)
  // 2027-01-01T00:00:00 يعني أول ثانية في 2027 بتوقيت جهاز اللي بيفتح الموقع
  TARGET_DATE: "2027-01-01T00:00:00",

  // مسارات الصور — حطّ صورك في مجلد images وسمّيها زي ما هي أو غيّر الأسماء هنا
  PHOTOS: [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg"
  ],

};

/* ==========================================================
   من هنا لتحت: الكود نفسه — مش لازم تغيّر فيه حاجة
   ========================================================== */

(function () {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1) شاشة كلمة السر ---------- */

  const gate = $("gate");
  const gateCard = $("gate-card");
  const gateForm = $("gate-form");
  const gateMsg = $("gate-msg");
  const passwordInput = $("password");
  const page = $("page");

  const WRONG_LINES = [
    "الكلمة مش مظبوطة… جرّب تاني 💛",
    "مش دي الكلمة، خد نفسك وجرّب تاني",
    "قربت… بس مش هي",
  ];
  let wrongIndex = 0;

  function showGateMessage(text) {
    gateMsg.textContent = text;
    gateMsg.classList.add("show");
  }

  function unlock() {
    try { sessionStorage.setItem("ny_unlocked", "1"); } catch (e) {}
    gate.classList.add("gate-out");
    document.body.classList.add("opened");
    window.setTimeout(() => {
      gate.hidden = true;
      page.hidden = false;
      initPage();
      window.scrollTo({ top: 0, behavior: "auto" });
    }, reduceMotion ? 60 : 720);
  }

  gateForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const typed = passwordInput.value.trim();

    if (!typed) {
      showGateMessage("اكتب كلمة السر الأول 🙂");
      gateCard.classList.add("shake");
      window.setTimeout(() => gateCard.classList.remove("shake"), 460);
      return;
    }

    if (typed === String(SETTINGS.PASSWORD)) {
      gateMsg.classList.remove("show");
      unlock();
      return;
    }

    showGateMessage(WRONG_LINES[wrongIndex % WRONG_LINES.length]);
    wrongIndex += 1;
    passwordInput.value = "";
    passwordInput.focus();
    gateCard.classList.add("shake");
    window.setTimeout(() => gateCard.classList.remove("shake"), 460);
  });

  // لو الصفحة اتفتحت قبل كده في نفس الجلسة، متسألش تاني
  let alreadyOpen = false;
  try { alreadyOpen = sessionStorage.getItem("ny_unlocked") === "1"; } catch (e) {}
  if (alreadyOpen) {
    // بنفتح بعد ما الكود كله يخلص تحميل عشان كل حاجة تكون جاهزة
    window.setTimeout(() => {
      gate.hidden = true;
      page.hidden = false;
      document.body.classList.add("opened");
      initPage();
    }, 0);
  } else {
    passwordInput.focus({ preventScroll: true });
  }

  /* ---------- 2) المحتوى: الاسم والرسالة ---------- */

  let pageReady = false;

  function initPage() {
    if (pageReady) return;
    pageReady = true;

    $("hero-name").textContent = "إلى " + SETTINGS.NAME;
    $("hero-msg").textContent = SETTINGS.MESSAGE;
    document.title = "هدية لـ " + SETTINGS.NAME;

    buildTreeLights();
    buildGallery();
    startCountdown();
    setupReveal();
    buildStars();
  }

  /* ---------- 3) الشجرة: نورات صغيرة ---------- */

  const LIGHT_SPOTS = [
    [150, 70], [136, 100], [164, 100],
    [150, 128], [124, 132], [176, 132],
    [104, 146], [196, 146], [128, 148], [172, 148],
    [150, 172], [112, 178], [188, 178],
    [130, 198], [170, 198], [150, 206],
    [96, 232], [204, 232], [140, 228], [160, 228],
    [74, 246], [226, 246], [150, 244],
    [104, 272], [196, 272], [150, 268],
    [80, 302], [220, 302], [130, 300], [170, 300], [150, 312]
  ];

  function buildTreeLights() {
    const layer = $("tree-lights");
    if (!layer || layer.childElementCount) return;

    const colors = ["#ffe6ab", "#ffd27a", "#fff3cf", "#ffc978"];

    LIGHT_SPOTS.forEach((spot, index) => {
      const halo = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      halo.setAttribute("cx", spot[0]);
      halo.setAttribute("cy", spot[1]);
      halo.setAttribute("r", 5.5);
      halo.setAttribute("fill", colors[index % colors.length]);
      halo.setAttribute("opacity", "0.18");

      const bulb = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      bulb.setAttribute("cx", spot[0]);
      bulb.setAttribute("cy", spot[1]);
      bulb.setAttribute("r", 2.1);
      bulb.setAttribute("fill", colors[index % colors.length]);
      bulb.setAttribute("class", "bulb");
      bulb.style.animationDelay = (-(index * 0.23)).toFixed(2) + "s";
      bulb.style.animationDuration = (2.2 + (index % 4) * 0.35).toFixed(2) + "s";

      layer.appendChild(halo);
      layer.appendChild(bulb);
    });
  }

  /* ---------- 4) المعرض ---------- */

  const gallery = $("gallery");
  const lightbox = $("lightbox");
  const lbImg = $("lb-img");
  let currentPhoto = 0;

  function buildGallery() {
    if (!gallery || gallery.childElementCount) return;

    const photos = Array.isArray(SETTINGS.PHOTOS) ? SETTINGS.PHOTOS : [];

    photos.forEach((src, index) => {
      const figure = document.createElement("figure");
      figure.className = "shot";
      figure.style.transitionDelay = (index * 90) + "ms";

      const img = document.createElement("img");
      img.src = src;
      img.alt = "صورة رقم " + (index + 1);
      img.loading = "lazy";
      img.decoding = "async";

      figure.appendChild(img);
      figure.addEventListener("click", () => openLightbox(index));
      gallery.appendChild(figure);
    });

    // أول صورة تتظبط لو الصور مش موجودة
    gallery.querySelectorAll("img").forEach((img) => {
      img.addEventListener("error", () => {
        img.style.minHeight = "220px";
        img.style.opacity = "0.35";
      });
    });
  }

  function openLightbox(index) {
    const photos = SETTINGS.PHOTOS || [];
    if (!photos.length) return;
    currentPhoto = (index + photos.length) % photos.length;
    lbImg.src = photos[currentPhoto];
    lbImg.alt = "صورة رقم " + (currentPhoto + 1);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  function stepLightbox(direction) {
    openLightbox(currentPhoto + direction);
  }

  $("lb-close").addEventListener("click", closeLightbox);
  $("lb-prev").addEventListener("click", (e) => { e.stopPropagation(); stepLightbox(-1); });
  $("lb-next").addEventListener("click", (e) => { e.stopPropagation(); stepLightbox(1); });
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(1);
    if (e.key === "ArrowRight") stepLightbox(-1);
  });

  /* ---------- 5) العدّاد التنازلي ---------- */

  let countdownTimer = null;
  let celebrated = false;

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function setNumber(el, value) {
    if (!el) return;
    if (el.textContent !== value) {
      el.textContent = value;
      el.classList.add("tick");
      window.setTimeout(() => el.classList.remove("tick"), 280);
    }
  }

  function startCountdown() {
    const target = new Date(SETTINGS.TARGET_DATE).getTime();

    const daysEl = $("cd-days");
    const hoursEl = $("cd-hours");
    const minutesEl = $("cd-minutes");
    const secondsEl = $("cd-seconds");
    const countdownEl = $("countdown");
    const celebrateEl = $("celebrate");

    function tick() {
      const diff = target - Date.now();

      if (!isFinite(target)) {
        if (daysEl) daysEl.textContent = "--";
        return;
      }

      if (diff <= 0) {
        countdownEl.hidden = true;
        celebrateEl.hidden = false;
        if (!celebrated) {
          celebrated = true;
          burstConfetti();
        }
        if (countdownTimer) {
          window.clearInterval(countdownTimer);
          countdownTimer = null;
        }
        return;
      }

      const totalSeconds = Math.floor(diff / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      setNumber(daysEl, pad(days));
      setNumber(hoursEl, pad(hours));
      setNumber(minutesEl, pad(minutes));
      setNumber(secondsEl, pad(seconds));
    }

    tick();
    countdownTimer = window.setInterval(tick, 1000);
  }

  function burstConfetti() {
    const box = $("confetti");
    if (!box) return;
    const colors = ["#e6c27a", "#f7e5bb", "#8fd3b6", "#ffffff", "#e8a3a3"];

    for (let i = 0; i < 26; i += 1) {
      const piece = document.createElement("i");
      piece.style.left = (Math.random() * 100).toFixed(1) + "%";
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.8).toFixed(2) + "s";
      piece.style.animationDuration = (2 + Math.random() * 1.4).toFixed(2) + "s";
      piece.style.transform = "rotate(" + Math.round(Math.random() * 360) + "deg)";
      box.appendChild(piece);
    }
  }

  /* ---------- 6) ظهور العناصر بالتدريج ---------- */

  function setupReveal() {
    const items = document.querySelectorAll(".reveal, .shot");

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -6% 0px" });

    items.forEach((el) => observer.observe(el));
  }

  /* ---------- 7) نجوم الخلفية ---------- */

  function buildStars() {
    const stars = $("stars");
    const snow = $("snow");
    if (!stars || stars.childElementCount) return;

    const starCount = reduceMotion ? 20 : 70;
    for (let i = 0; i < starCount; i += 1) {
      const dot = document.createElement("span");
      dot.className = "star-dot";
      dot.style.left = (Math.random() * 100).toFixed(2) + "%";
      dot.style.top = (Math.random() * 100).toFixed(2) + "%";
      dot.style.animationDelay = (-Math.random() * 5).toFixed(2) + "s";
      dot.style.animationDuration = (3 + Math.random() * 4).toFixed(2) + "s";
      const size = Math.random() < 0.2 ? 3 : 2;
      dot.style.width = size + "px";
      dot.style.height = size + "px";
      stars.appendChild(dot);
    }

    if (snow && !reduceMotion) {
      for (let i = 0; i < 16; i += 1) {
        const flake = document.createElement("span");
        flake.className = "flake";
        flake.style.left = (Math.random() * 100).toFixed(2) + "%";
        flake.style.animationDuration = (11 + Math.random() * 12).toFixed(1) + "s";
        flake.style.animationDelay = (-Math.random() * 14).toFixed(1) + "s";
        flake.style.opacity = (0.25 + Math.random() * 0.45).toFixed(2);
        snow.appendChild(flake);
      }
    }
  }

})();

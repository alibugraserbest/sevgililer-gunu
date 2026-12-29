// =====================================================================
//  SEVGİLİLER GÜNÜ SİTESİ — ETKİLEŞİM VE ANİMASYONLAR (script.js)
// =====================================================================

(function () {
  "use strict";

  const cfg = window.SITE_CONFIG;

  // ---------- Yardımcı Fonksiyonlar ----------
  const $ = (id) => document.getElementById(id);
  const pad2 = (n) => String(n).padStart(2, "0");

  // ---------- Arka Plan Süzülen Kalpler ----------
  function initAmbientHearts() {
    const layer = $("ambientLayer");
    if (!layer) return;
    const symbols = ["♡", "♥", "❀", "♡"];
    const count = window.innerWidth < 600 ? 12 : 18;

    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "ambient-heart";
      span.textContent = symbols[i % symbols.length];
      span.style.left = `${Math.random() * 100}%`;
      span.style.fontSize = `${12 + Math.random() * 16}px`;
      span.style.animationDuration = `${13 + Math.random() * 14}s`;
      span.style.animationDelay = `${-Math.random() * 20}s`;
      span.style.setProperty("--drift", `${(Math.random() - 0.5) * 70}px`);
      layer.appendChild(span);
    }
  }

  // ---------- Kalp / Konfeti Patlaması ----------
  function launchHeartBurst(originYRatio = 0.5) {
    const canvas = $("confettiCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);

    const colors = ["#e983a6", "#f6afc7", "#d45d86", "#ffd3e2", "#ffffff", "#c94b75"];
    const particles = [];
    const total = 56;
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * originYRatio;

    for (let i = 0; i < total; i++) {
      const angle = (Math.PI * 2 * i) / total + (Math.random() - 0.5) * 0.4;
      const speed = 3 + Math.random() * 7;
      particles.push({
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        size: 7 + Math.random() * 9,
        color: colors[Math.floor(Math.random() * colors.length)],
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.16,
        alpha: 1,
        isHeart: Math.random() > 0.25,
      });
    }

    function drawMiniHeart(c, x, y, s, rot, color, alpha) {
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      c.globalAlpha = Math.max(0, alpha);
      c.fillStyle = color;
      c.beginPath();
      const topY = -s * 0.3;
      c.moveTo(0, s * 0.55);
      c.bezierCurveTo(-s * 0.9, topY, -s * 0.45, -s * 0.75, 0, -s * 0.22);
      c.bezierCurveTo(s * 0.45, -s * 0.75, s * 0.9, topY, 0, s * 0.55);
      c.fill();
      c.restore();
    }

    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = 0;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.16;
        p.vx *= 0.985;
        p.rot += p.vrot;
        p.alpha -= 0.013;

        if (p.alpha > 0) {
          alive++;
          if (p.isHeart) {
            drawMiniHeart(ctx, p.x, p.y, p.size, p.rot, p.color, p.alpha);
          } else {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.32, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }
      }

      if (alive > 0 && frame < 140) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    }

    requestAnimationFrame(tick);
  }

  // ---------- 1) GİRİŞ EKRANI (GG / AA / YYYY) ----------
  function initLockScreen() {
    $("loginEyebrow").textContent = cfg.login.eyebrow;
    $("loginTitle").textContent = cfg.login.title;
    $("loginSubtitle").textContent = cfg.login.subtitle;
    $("loginBtnText").textContent = cfg.login.buttonText;

    const inputDay = $("inputDay");
    const inputMonth = $("inputMonth");
    const inputYear = $("inputYear");
    const form = $("loginForm");
    const feedback = $("loginFeedback");
    const inputsGroup = $("dateInputsGroup");
    const lockScreen = $("lockScreen");
    const lockEmblem = $("lockEmblem");
    const mainContent = $("mainContent");

    const fields = [inputDay, inputMonth, inputYear];
    let wrongCount = 0;
    let unlocked = false;

    const expectedDay = pad2(parseInt(cfg.anniversary.day, 10));
    const expectedMonth = pad2(parseInt(cfg.anniversary.month, 10));
    const expectedYear = String(cfg.anniversary.year).trim();

    function isPasswordMatch() {
      const d = inputDay.value.trim();
      const m = inputMonth.value.trim();
      const y = inputYear.value.trim();
      if (!d || !m || y.length !== 4) return false;
      return (
        pad2(parseInt(d, 10)) === expectedDay &&
        pad2(parseInt(m, 10)) === expectedMonth &&
        y === expectedYear
      );
    }

    function performUnlock() {
      if (unlocked) return;
      unlocked = true;
      feedback.textContent = "Doğru tarih! Hoş geldin sevgilim 💗";
      feedback.classList.add("is-success");
      lockEmblem.classList.add("is-open");

      launchHeartBurst(0.45);

      mainContent.hidden = false;
      setTimeout(() => {
        lockScreen.classList.add("is-unlocked");
        document.body.classList.remove("is-locked");
        window.scrollTo(0, 0);
        initRevealObserver();
      }, 420);
    }

    function showWrongAttempt() {
      const hints = cfg.login.wrongHints;
      const hint = hints[Math.min(wrongCount, hints.length - 1)];
      wrongCount++;

      feedback.classList.remove("is-success");
      feedback.textContent = hint;

      inputsGroup.classList.remove("is-shaking");
      void inputsGroup.offsetWidth;
      inputsGroup.classList.add("is-shaking");
    }

    // Sayı filtreleme, otomatik sonraki kutuya geçiş ve yapıştırma desteği
    fields.forEach((input, idx) => {
      input.addEventListener("input", () => {
        input.value = input.value.replace(/\D/g, "");
        feedback.textContent = "";

        const maxLen = parseInt(input.getAttribute("maxlength"), 10);
        if (input.value.length >= maxLen && idx < fields.length - 1) {
          fields[idx + 1].focus();
          fields[idx + 1].select();
        }

        // Tam doğru tarih girilirse anında keyifle aç
        if (isPasswordMatch()) {
          input.blur();
          performUnlock();
        }
      });

      input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && input.value.length === 0 && idx > 0) {
          fields[idx - 1].focus();
        }
      });

      // "30.12.2022" veya "30122022" yapıştırılırsa 3 kutuya otomatik böl
      input.addEventListener("paste", (e) => {
        const pasted = (e.clipboardData || window.clipboardData).getData("text");
        const digits = pasted.replace(/\D/g, "");
        if (digits.length >= 8) {
          e.preventDefault();
          inputDay.value = digits.slice(0, 2);
          inputMonth.value = digits.slice(2, 4);
          inputYear.value = digits.slice(4, 8);
          if (isPasswordMatch()) {
            performUnlock();
          }
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (isPasswordMatch()) {
        performUnlock();
      } else {
        showWrongAttempt();
      }
    });

    // Alt bilgideki "Giriş ekranına dön" butonu
    $("relockBtn").addEventListener("click", () => {
      unlocked = false;
      wrongCount = 0;
      fields.forEach((f) => (f.value = ""));
      feedback.textContent = "";
      feedback.classList.remove("is-success");
      lockEmblem.classList.remove("is-open");
      lockScreen.classList.remove("is-unlocked");
      document.body.classList.add("is-locked");
      setTimeout(() => inputDay.focus(), 350);
    });

    // Masaüstünde ilk kutuyu otomatik odakla
    if (window.innerWidth >= 768) {
      inputDay.focus();
    }
  }

  // ---------- 2) KARŞILAMA & CANLI SAYAÇ ----------
  function initHeroAndCounter() {
    $("heroBadge").textContent = cfg.hero.badge;
    $("heroTitle").textContent = cfg.hero.title;
    $("heroSubtitle").textContent = cfg.hero.subtitle;
    $("counterDateText").textContent = cfg.anniversary.displayDate;
    $("counterTitle").textContent = cfg.hero.counterTitle;
    $("statInfinity").textContent = cfg.hero.infinityStatValue;
    $("statInfinityLabel").textContent = cfg.hero.infinityStatLabel;

    const startYear = parseInt(cfg.anniversary.year, 10);
    const startMonth = parseInt(cfg.anniversary.month, 10) - 1;
    const startDay = parseInt(cfg.anniversary.day, 10);
    const startDate = new Date(startYear, startMonth, startDay, 0, 0, 0);

    const elYears = $("cntYears");
    const elMonths = $("cntMonths");
    const elDays = $("cntDays");
    const elHours = $("cntHours");
    const elMinutes = $("cntMinutes");
    const elSeconds = $("cntSeconds");
    const elTotalDays = $("statTotalDays");
    const elTotalHours = $("statTotalHours");
    const elHeartbeats = $("statHeartbeats");

    function updateCounter() {
      const now = new Date();
      if (now < startDate) {
        return;
      }

      let years = now.getFullYear() - startDate.getFullYear();
      let months = now.getMonth() - startDate.getMonth();
      let days = now.getDate() - startDate.getDate();

      if (days < 0) {
        months -= 1;
        const daysInPrevMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
        days += daysInPrevMonth;
      }

      if (months < 0) {
        years -= 1;
        months += 12;
      }

      const hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();

      elYears.textContent = years;
      elMonths.textContent = months;
      elDays.textContent = days;
      elHours.textContent = pad2(hours);
      elMinutes.textContent = pad2(minutes);
      elSeconds.textContent = pad2(seconds);

      const diffMs = now.getTime() - startDate.getTime();
      const totalMinutes = Math.floor(diffMs / 60000);
      const totalHours = Math.floor(diffMs / 3600000);
      const totalDays = Math.floor(diffMs / 86400000);
      const approxBeats = totalMinutes * 72;

      elTotalDays.textContent = totalDays.toLocaleString("tr-TR");
      elTotalHours.textContent = totalHours.toLocaleString("tr-TR");
      elHeartbeats.textContent =
        approxBeats >= 1_000_000
          ? `${(approxBeats / 1_000_000).toFixed(1).replace(".", ",")}M+`
          : approxBeats.toLocaleString("tr-TR");
    }

    updateCounter();
    setInterval(updateCounter, 1000);
  }

  // ---------- 3) 10 FOTOĞRAFLIK POLAROİD ANILAR ----------
  // Hem "images/1.jpg" hem "images1.jpg" (ve farklı uzantı / büyük-küçük harf)
  // dosya adlarını otomatik dener, fotoğraf henüz eklenmediyse şık bir yer tutucu gösterir.
  function buildPhotoCandidates(configuredSrc, indexNumber) {
    const candidates = [];
    const addUnique = (path) => {
      if (path && !candidates.includes(path)) candidates.push(path);
    };

    addUnique(configuredSrc);

    const exts = ["jpg", "jpeg", "png", "webp", "JPG", "JPEG", "PNG"];
    for (const ext of exts) {
      addUnique(`images/${indexNumber}.${ext}`);
      addUnique(`images${indexNumber}.${ext}`);
    }
    for (const ext of exts) {
      addUnique(`images/images${indexNumber}.${ext}`);
    }
    return candidates;
  }

  function initGallery() {
    $("galleryEyebrow").textContent = cfg.gallery.eyebrow;
    $("galleryTitle").textContent = cfg.gallery.title;
    $("gallerySubtitle").textContent = cfg.gallery.subtitle;

    const grid = $("polaroidGrid");
    const lightbox = $("lightbox");
    const lightboxImg = $("lightboxImg");
    const lightboxCaption = $("lightboxCaption");
    const lightboxClose = $("lightboxClose");

    const tilts = [-1.6, 1.4, -1.1, 1.7, -1.3, 1.2, -1.5, 1.5, -1.2, 1.1];

    cfg.gallery.photos.forEach((photo, idx) => {
      const num = idx + 1;
      const item = document.createElement("div");
      item.className = "polaroid-item";
      item.style.setProperty("--tilt", `${tilts[idx % tilts.length]}deg`);

      item.innerHTML = `
        <div class="polaroid-inner" role="button" tabindex="0">
          <div class="polaroid-face polaroid-front">
            <div class="polaroid-photo-wrap">
              <img class="polaroid-photo" decoding="async" />
              <div class="polaroid-placeholder" hidden>
                <span class="polaroid-placeholder-icon" aria-hidden="true">📷</span>
                <span class="polaroid-placeholder-title">Fotoğraf ${num}</span>
              </div>
              <button type="button" class="polaroid-zoom-btn" aria-label="Fotoğrafı büyüt" title="Büyüt">⤢</button>
            </div>
            <div class="polaroid-footer">
              <p class="polaroid-caption"></p>
            </div>
          </div>
        </div>
      `;

      const inner = item.querySelector(".polaroid-inner");
      const img = item.querySelector(".polaroid-photo");
      const placeholder = item.querySelector(".polaroid-placeholder");
      const zoomBtn = item.querySelector(".polaroid-zoom-btn");

      inner.setAttribute("aria-label", `${photo.caption} - büyütmek için dokun`);
      img.alt = photo.caption;

      item.querySelector(".polaroid-caption").textContent = photo.caption;

      // Akıllı fotoğraf yükleyici
      const candidates = buildPhotoCandidates(photo.src, num);
      let attempt = 0;
      let loadedSrc = "";

      function tryNextSrc() {
        if (attempt < candidates.length) {
          img.src = candidates[attempt++];
        } else {
          img.hidden = true;
          zoomBtn.hidden = true;
          placeholder.hidden = false;
        }
      }

      img.addEventListener("load", () => {
        loadedSrc = img.currentSrc || img.src;
        img.hidden = false;
        placeholder.hidden = true;
        zoomBtn.hidden = false;
      });

      img.addEventListener("error", tryNextSrc);
      tryNextSrc();

      // Fotoğrafa tıklayınca tam ekran büyüt (Lightbox)
      function openLightbox() {
        if (!loadedSrc) return;
        lightboxImg.src = loadedSrc;
        lightboxImg.alt = photo.caption;
        lightboxCaption.textContent = photo.caption;
        lightbox.hidden = false;
      }

      inner.addEventListener("click", openLightbox);
      inner.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox();
        }
      });

      zoomBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openLightbox();
      });

      grid.appendChild(item);
    });

    function closeLightbox() {
      lightbox.hidden = true;
      lightboxImg.src = "";
    }

    lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
    });
  }

  // ---------- 4) "SENİ NEDEN SEVİYORUM?" KAVANOZU ----------
  function initLoveJar() {
    $("jarEyebrow").textContent = cfg.jar.eyebrow;
    $("jarTitle").textContent = cfg.jar.title;
    $("jarSubtitle").textContent = cfg.jar.subtitle;
    $("jarBtnText").textContent = cfg.jar.buttonText;
    $("reasonText").textContent = cfg.jar.emptyPrompt;

    const jarBtn = $("jarVisualBtn");
    const drawBtn = $("drawReasonBtn");
    const reasonCard = $("reasonCard");
    const reasonText = $("reasonText");
    const reasonCounter = $("reasonCounter");
    const popHearts = $("jarPopHearts");
    const cycleNote = $("jarCycleNote");

    const allReasons = [...cfg.jar.reasons];
    let currentIndex = 0;

    function spawnJarHearts() {
      popHearts.innerHTML = "";
      const symbols = ["♥", "♡", "💕", "♥"];
      for (let i = 0; i < 6; i++) {
        const h = document.createElement("span");
        h.className = "jar-mini-heart";
        h.textContent = symbols[i % symbols.length];
        h.style.setProperty("--tx", `${(Math.random() - 0.5) * 90}px`);
        h.style.setProperty("--ty", `${-45 - Math.random() * 55}px`);
        h.style.setProperty("--rot", `${(Math.random() - 0.5) * 50}deg`);
        h.style.animationDelay = `${i * 0.04}s`;
        popHearts.appendChild(h);
      }
    }

    function drawReason() {
      let wrapped = false;
      if (currentIndex >= allReasons.length) {
        currentIndex = 0;
        wrapped = true;
      }

      const nextReason = allReasons[currentIndex];
      currentIndex++;

      // Kavanoz sallanma + minik kalpler
      jarBtn.classList.remove("is-shaking");
      void jarBtn.offsetWidth;
      jarBtn.classList.add("is-shaking");
      spawnJarHearts();

      // Kart pop animasyonu
      reasonCard.classList.remove("is-popping");
      void reasonCard.offsetWidth;
      reasonCard.classList.add("is-popping");

      reasonCounter.textContent = `Sebep ${currentIndex} / ${allReasons.length}`;
      reasonText.textContent = `“${nextReason}”`;

      if (wrapped) {
        cycleNote.textContent =
          "Tüm sebepleri okudun ama seni sevme nedenlerim hiç bitmiyor... Başa dönüldü 💕";
      } else if (currentIndex === allReasons.length) {
        cycleNote.textContent =
          "Kavanozdaki 10 sebebin tamamını okudun! İstersen tekrar baştan okuyabilirsin ♡";
      } else {
        cycleNote.textContent = "";
      }
    }

    jarBtn.addEventListener("click", drawReason);
    drawBtn.addEventListener("click", drawReason);
  }

  // ---------- 5) MÜHÜRLÜ AŞK MEKTUBU ----------
  function initLoveLetter() {
    $("letterEyebrow").textContent = cfg.letter.eyebrow;
    $("letterTitle").textContent = cfg.letter.title;
    $("letterSubtitle").textContent = cfg.letter.subtitle;
    $("envelopeHint").textContent = cfg.letter.envelopeHint;
    $("letterDateLabel").textContent = cfg.letter.dateLabel;
    $("letterGreeting").textContent = cfg.letter.greeting;
    $("letterClosing").textContent = cfg.letter.closing;
    $("letterSignature").textContent = cfg.letter.signature;

    const bodyEl = $("letterBody");
    bodyEl.innerHTML = "";
    cfg.letter.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      bodyEl.appendChild(p);
    });

    const wrapper = $("envelopeWrapper");
    const trigger = $("envelopeTrigger");
    const sheet = $("letterSheet");
    const closeBtn = $("closeLetterBtn");

    trigger.addEventListener("click", () => {
      if (trigger.classList.contains("is-opening")) return;
      trigger.classList.add("is-opening");
      trigger.setAttribute("aria-expanded", "true");

      setTimeout(() => {
        wrapper.hidden = true;
        sheet.hidden = false;
        launchHeartBurst(0.55);
      }, 620);
    });

    closeBtn.addEventListener("click", () => {
      sheet.hidden = true;
      wrapper.hidden = false;
      trigger.classList.remove("is-opening");
      trigger.setAttribute("aria-expanded", "false");
    });
  }

  // ---------- TATLI KAPANIŞ SORUSU (Kaçan "Hayır" Butonu) ----------
  function initFunQuestion() {
    const section = $("funSection");
    if (!cfg.funQuestion || !cfg.funQuestion.enabled) {
      section.hidden = true;
      return;
    }

    const card = $("funCard");
    const qText = $("funQuestionText");
    const yesBtn = $("funYesBtn");
    const noBtn = $("funNoBtn");
    const actions = $("funActions");
    const response = $("funResponse");

    qText.textContent = cfg.funQuestion.question;
    yesBtn.textContent = cfg.funQuestion.yesText;
    noBtn.textContent = cfg.funQuestion.noText;

    let dodgeCount = 0;

    function dodgeNoButton(e) {
      if (e) e.preventDefault();
      const taunts = cfg.funQuestion.noTaunts;
      noBtn.textContent = taunts[dodgeCount % taunts.length];
      dodgeCount++;

      const cardRect = card.getBoundingClientRect();
      const qRect = qText.getBoundingClientRect();
      const btnW = Math.min(Math.max(noBtn.offsetWidth, 120), cardRect.width - 32);
      const btnH = Math.max(noBtn.offsetHeight, 44);
      const pad = 16;

      const minY = Math.min(
        cardRect.height - btnH - pad,
        Math.max(pad, qRect.bottom - cardRect.top + 12)
      );
      const maxX = Math.max(pad, cardRect.width - btnW - pad);
      const maxY = Math.max(minY, cardRect.height - btnH - pad);

      const nextX = pad + Math.random() * (maxX - pad);
      const nextY = minY + Math.random() * (maxY - minY);

      noBtn.classList.add("is-dodging");
      noBtn.style.left = `${nextX}px`;
      noBtn.style.top = `${nextY}px`;
    }

    noBtn.addEventListener("mouseenter", dodgeNoButton);
    noBtn.addEventListener("touchstart", dodgeNoButton, { passive: false });
    noBtn.addEventListener("click", dodgeNoButton);

    yesBtn.addEventListener("click", () => {
      actions.hidden = true;
      response.textContent = cfg.funQuestion.yesMessage;
      response.hidden = false;
      launchHeartBurst(0.6);
    });
  }

  // ---------- Scroll Reveal ----------
  let revealInitialized = false;
  function initRevealObserver() {
    if (revealInitialized) return;
    revealInitialized = true;

    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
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
      { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
  }

  // ---------- Başlat ----------
  $("footerText").textContent = cfg.footer.text;
  initAmbientHearts();
  initLockScreen();
  initHeroAndCounter();
  initGallery();
  initLoveJar();
  initLoveLetter();
  initFunQuestion();
})();

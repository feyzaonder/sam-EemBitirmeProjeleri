/* ==========================================================================
   SAMÜ EEM Bitirme Projeleri Portalı — Ana JavaScript Dosyası
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initCircuitBackground();
  initThemeToggle();
  initScrollEffects();
  initRevealObserver();
  initCurrentYear();
  initExcuseTranslator();
  initReadinessChecklist();
  initIdeaFilter();
  initFaqSearch();
  initContactForm();
});

/**
 * 0. Nezih Elektrik-Elektronik Arka Plan Animasyonu (Tüm Sayfalarda Ortak)
 *    PCB devre izleri, akan akım darbeleri ve ince osiloskop sinüs dalgası
 */
function initCircuitBackground() {
  if (document.querySelector(".eem-bg-scene")) return;

  const bgScene = document.createElement("div");
  bgScene.className = "eem-bg-scene";
  bgScene.setAttribute("aria-hidden", "true");
  bgScene.innerHTML = `
    <div class="eem-bg-orb eem-bg-orb--primary"></div>
    <div class="eem-bg-orb eem-bg-orb--accent"></div>
    <svg class="eem-circuit-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <!-- Sol Kenar PCB Devre Yolları -->
      <path class="circuit-trace-base" d="M -20 150 H 120 L 170 200 H 270 L 310 240 V 350" />
      <path class="circuit-pulse" d="M -20 150 H 120 L 170 200 H 270 L 310 240 V 350" />

      <path class="circuit-trace-base" d="M -20 520 H 95 L 145 470 H 225 L 265 510 V 660 L 315 710 H 410" />
      <path class="circuit-pulse circuit-pulse--amber" d="M -20 520 H 95 L 145 470 H 225 L 265 510 V 660 L 315 710 H 410" />

      <path class="circuit-trace-base" d="M 60 920 V 790 L 110 740 H 190" />

      <!-- Sağ Kenar PCB Devre Yolları -->
      <path class="circuit-trace-base" d="M 1460 190 H 1310 L 1260 240 H 1165 L 1120 285 V 410" />
      <path class="circuit-pulse circuit-pulse--slow" d="M 1460 190 H 1310 L 1260 240 H 1165 L 1120 285 V 410" />

      <path class="circuit-trace-base" d="M 1460 610 H 1340 L 1285 555 H 1190 L 1145 600 V 740 L 1090 795 H 990" />
      <path class="circuit-pulse" d="M 1460 610 H 1340 L 1285 555 H 1190 L 1145 600 V 740 L 1090 795 H 990" />

      <path class="circuit-trace-base" d="M 1370 -20 V 95 L 1320 145 H 1235" />
      <path class="circuit-pulse circuit-pulse--amber" d="M 1370 -20 V 95 L 1320 145 H 1235" />

      <!-- Alt Kısımda İnce Osiloskop Sinüs Dalgası -->
      <path class="circuit-sine" d="M -40 820 Q 50 770 140 820 T 320 820 T 500 820 T 680 820 T 860 820 T 1040 820 T 1220 820 T 1400 820 T 1540 820" />

      <!-- Devre Lehim Pedleri (Via / Düğüm Noktaları) -->
      <circle class="circuit-node" cx="120" cy="150" r="4" />
      <circle class="circuit-node" cx="270" cy="200" r="4" />
      <circle class="circuit-node--glow" cx="310" cy="350" r="4.5" />

      <circle class="circuit-node" cx="225" cy="470" r="4" />
      <circle class="circuit-node--glow circuit-node--glow-delay" cx="410" cy="710" r="4.5" />
      <circle class="circuit-node" cx="190" cy="740" r="4" />

      <circle class="circuit-node" cx="1310" cy="190" r="4" />
      <circle class="circuit-node--glow circuit-node--glow-delay" cx="1120" cy="410" r="4.5" />

      <circle class="circuit-node" cx="1190" cy="555" r="4" />
      <circle class="circuit-node--glow" cx="990" cy="795" r="4.5" />
      <circle class="circuit-node" cx="1235" cy="145" r="4" />
    </svg>
  `;

  document.body.prepend(bgScene);
}

/**
 * 1. Aydınlık / Karanlık Tema Yönetimi (localStorage destekli)
 */
function initThemeToggle() {
  const htmlEl = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const iconEl = toggleBtn ? toggleBtn.querySelector("i") : null;

  const savedTheme = localStorage.getItem("samu-eem-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

  applyTheme(initialTheme);

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    const current = htmlEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("samu-eem-theme", next);
  });

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    if (iconEl) {
      iconEl.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
    }
    if (toggleBtn) {
      toggleBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Aydınlık temaya geç" : "Karanlık temaya geç"
      );
    }
  }
}

/**
 * 2. Navbar kaydırma gölgesi ve üst okuma ilerleme çubuğu
 */
function initScrollEffects() {
  const navbar = document.querySelector(".eem-navbar");
  const progressBar = document.querySelector(".scroll-progress");

  const onScroll = () => {
    const scrollTop = window.scrollY;

    if (navbar) {
      navbar.classList.toggle("is-scrolled", scrollTop > 12);
    }

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/**
 * 3. Kaydırma ile yumuşak görünme (IntersectionObserver)
 */
function initRevealObserver() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * 4. Footer yıl bilgisi
 */
function initCurrentYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/**
 * 5. Ana Sayfa — Bahane -> Mühendis Dili Çeviricisi
 */
function initExcuseTranslator() {
  const btnContainer = document.getElementById("excuseButtons");
  const quoteEl = document.getElementById("excuseQuote");
  const answerEl = document.getElementById("excuseAnswer");
  if (!btnContainer || !quoteEl || !answerEl) return;

  const items = [
    {
      quote: '"Çalışıyordu ama şimdi çalışmıyor hocam..."',
      answer:
        "Sunumdan en az 24 saat önce sistemi kararlı testten geçirip kısa bir çalışma videosu kaydettik. Anlık bir donanım arızasında bile ölçüm logları ve yedek bağlantı şemasıyla sistemi 2 dakikada ayağa kaldırabiliyoruz."
    },
    {
      quote: '"Hocam yaptık ama bozuldu..."',
      answer:
        "Ön testlerde güç katındaki aşırı ısınmayı fark ettik; koruma diyodu ve soğutucu ekleyerek ikinci revizyonu hazırladık. Arızanın kök nedenini ve çözümünü raporda deneysel verilerle belgeledik."
    },
    {
      quote: '"Kablo yolda temassızlık yaptı herhalde..."',
      answer:
        "Breadboard bağlantıları yerine lehimli delikli plaket/PCB ve kilitli konnektör kullandık. Devreyi taşınabilir bir muhafaza kutusuna sabitlediğimiz için taşıma sırasında bağlantı kopma riski ortadan kalktı."
    },
    {
      quote: '"Raporu bu gece toparlayıp yükleyeceğim hocam..."',
      answer:
        "Raporu dönem ortasında fakülte yazım şablonu üzerinde başlattık. Tüm şekil/tablo atıfları, kaynakça ve 70×100 cm poster yerleşimi teslim tarihinden önce danışman kontrolünden geçirildi."
    }
  ];

  btnContainer.addEventListener("click", (event) => {
    const button = event.target.closest("[data-excuse]");
    if (!button) return;

    const index = Number(button.getAttribute("data-excuse"));
    const selected = items[index];
    if (!selected) return;

    btnContainer.querySelectorAll(".excuse-chip").forEach((chip) => chip.classList.remove("is-active"));
    button.classList.add("is-active");

    quoteEl.textContent = selected.quote;
    answerEl.textContent = selected.answer;
  });
}

/**
 * 6. Kurallar Sayfası — İnteraktif "Sunuma Hazır mısın?" Kontrol Listesi
 */
function initReadinessChecklist() {
  const container = document.getElementById("readinessChecklist");
  const percentEl = document.getElementById("checklistPercent");
  const barEl = document.getElementById("checklistBar");
  const statusEl = document.getElementById("checklistStatus");
  const resetBtn = document.getElementById("resetChecklistBtn");

  if (!container || !percentEl || !barEl || !statusEl) return;

  const storageKey = "samu-eem-checklist-v1";
  const checkboxes = Array.from(container.querySelectorAll("input[type='checkbox']"));

  // Kaydedilmiş durumu geri yükle
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    checkboxes.forEach((cb) => {
      const id = cb.getAttribute("data-check-id");
      if (saved[id]) cb.checked = true;
    });
  } catch {
    // localStorage verisi bozuksa yok say
  }

  const updateUI = () => {
    const state = {};
    let checkedCount = 0;

    checkboxes.forEach((cb) => {
      const id = cb.getAttribute("data-check-id");
      const label = cb.closest(".checklist-item");
      state[id] = cb.checked;
      if (cb.checked) checkedCount += 1;
      if (label) label.classList.toggle("is-checked", cb.checked);
    });

    const percent = Math.round((checkedCount / checkboxes.length) * 100);
    percentEl.textContent = `%${percent}`;
    barEl.style.width = `${percent}%`;
    barEl.className = "progress-bar progress-bar-striped progress-bar-animated";

    if (percent === 0) {
      barEl.classList.add("bg-secondary");
      statusEl.textContent = "Başlayalım! Tamamladığın kontrolleri işaretle.";
    } else if (percent < 40) {
      barEl.classList.add("bg-danger");
      statusEl.textContent = 'Aman dikkat! "Çalışıyordu ama şimdi çalışmıyor" bölgesindesin.';
    } else if (percent < 80) {
      barEl.classList.add("bg-warning");
      statusEl.textContent = "İyi yoldasın, birkaç kritik kontrolü daha tamamlaman gerekiyor.";
    } else if (percent < 100) {
      barEl.classList.add("bg-info");
      statusEl.textContent = "Neredeyse hazır! Son rötuşları da tamamlayıp rahatla.";
    } else {
      barEl.classList.add("bg-success");
      statusEl.textContent = "Tebrikler! Jüri karşısına gerçek bir mühendis gibi çıkmaya hazırsın.";
    }

    localStorage.setItem(storageKey, JSON.stringify(state));
  };

  checkboxes.forEach((cb) => cb.addEventListener("change", updateUI));

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      checkboxes.forEach((cb) => {
        cb.checked = false;
      });
      updateUI();
    });
  }

  updateUI();
}

/**
 * 7. Fikirler Sayfası — Kategori Filtreleme
 */
function initIdeaFilter() {
  const filterGroup = document.getElementById("ideaFilterButtons");
  const ideaCards = document.querySelectorAll(".idea-item");
  if (!filterGroup || !ideaCards.length) return;

  filterGroup.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;

    const filter = button.getAttribute("data-filter");
    filterGroup.querySelectorAll(".excuse-chip").forEach((chip) => chip.classList.remove("is-active"));
    button.classList.add("is-active");

    ideaCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      const show = filter === "all" || category === filter;
      card.classList.toggle("d-none", !show);
    });
  });
}

/**
 * 8. Fikirler Sayfası — Anlık SSS Arama
 */
function initFaqSearch() {
  const searchInput = document.getElementById("faqSearchInput");
  const faqItems = document.querySelectorAll(".faq-item");
  const emptyState = document.getElementById("faqEmptyState");
  if (!searchInput || !faqItems.length) return;

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLocaleLowerCase("tr-TR");
    let visibleCount = 0;

    faqItems.forEach((item) => {
      const text = item.textContent.toLocaleLowerCase("tr-TR");
      const match = text.includes(query);
      item.classList.toggle("d-none", !match);
      if (match) visibleCount += 1;
    });

    if (emptyState) {
      emptyState.classList.toggle("d-none", visibleCount > 0);
    }
  });
}

/**
 * 9. İletişim Sayfası — İstemci Tarafı Form Doğrulama
 */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const successBox = document.getElementById("contactSuccess");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      if (successBox) successBox.classList.add("d-none");
      return;
    }

    form.classList.remove("was-validated");
    form.reset();
    if (successBox) {
      successBox.classList.remove("d-none");
      successBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  });
}

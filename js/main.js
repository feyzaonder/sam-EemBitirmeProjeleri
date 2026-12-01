/* ==========================================================================
   SAMÜ EEM Bitirme Projeleri Portalı — Ana JavaScript Dosyası
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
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

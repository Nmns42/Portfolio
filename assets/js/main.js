/* =========================================================
   main.js — Rendu dynamique, modales, filtres, toast, i18n
   ========================================================= */
(function () {
  "use strict";

  const D = window.PORTFOLIO_DATA;
  const I18N = window.I18N;
  let currentLang = "fr";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const t = (key) => (I18N[currentLang] && I18N[currentLang][key]) || I18N.fr[key] || key;
  const icons = () => { if (window.lucide) window.lucide.createIcons(); };
  const tagsHTML = (tags, cls = "") => `<div class="tags">${tags.map((x) => `<span class="tag ${cls}">${esc(x)}</span>`).join("")}</div>`;

  /* ---------- Marquee ---------- */
  function renderMarquee() {
    const items = D.marquee.map((m) => `<span class="marquee-item">${esc(m)}</span>`).join("");
    $("#marqueeTrack").innerHTML = items + items; // doublé pour la boucle infinie
  }

  /* ---------- Compétences ---------- */
  function renderSkills() {
    $("#skillsGrid").innerHTML = D.skills.map((s, i) => `
      <article class="card clickable" data-aos="fade-up" data-aos-delay="${(i % 4) * 70}" data-modal="skill" data-id="${s.id}" tabindex="0">
        <div class="card-icon"><i data-lucide="${s.icon}"></i></div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.text)}</p>
        ${tagsHTML(s.tags)}
        <button class="read-more" type="button"><span data-i18n="btn.readmore">${t("btn.readmore")}</span><i data-lucide="arrow-right"></i></button>
      </article>`).join("");

    $("#softSkills").innerHTML = D.softSkills.map((s) => `<span class="chip">${esc(s)}</span>`).join("");

    $("#languages").innerHTML = D.languages.map((l) => `
      <div class="lang-row">
        <div class="lang-label"><span>${esc(l.name)}</span><span>${esc(l.level)}</span></div>
        <div class="bar"><span style="width:${l.pct}%"></span></div>
      </div>`).join("");
  }

  /* ---------- Formations ---------- */
  function renderFormations() {
    $("#formationsGrid").innerHTML = D.formations.map((f, i) => `
      <article class="card clickable" data-aos="fade-up" data-aos-delay="${i * 100}" data-modal="formation" data-id="${f.id}" tabindex="0">
        <div class="card-icon"><i data-lucide="${f.icon}"></i></div>
        <span class="card-meta mono">${esc(f.year)}</span>
        <h3>${esc(f.title)}</h3>
        <div class="card-sub">
          <span><i data-lucide="building-2"></i>${esc(f.school)}</span>
          <span><i data-lucide="award"></i>Diplôme : ${esc(f.diploma)}</span>
        </div>
        <p>${esc(f.summary)}</p>
        <button class="read-more" type="button"><span data-i18n="btn.readmore">${t("btn.readmore")}</span><i data-lucide="arrow-right"></i></button>
      </article>`).join("");
  }

  /* ---------- Expériences ---------- */
  function renderExperiences() {
    $("#experiencesGrid").innerHTML = D.experiences.map((e, i) => `
      <article class="card clickable" data-aos="fade-up" data-aos-delay="${i * 100}" data-modal="experience" data-id="${e.id}" tabindex="0">
        <div class="card-icon"><i data-lucide="${e.icon}"></i></div>
        <span class="card-meta mono">${esc(e.year)} · ${esc(e.location)}</span>
        <h3>${esc(e.title)}</h3>
        <div class="card-sub">
          <span><i data-lucide="briefcase"></i>${esc(e.company)}</span>
          <span><i data-lucide="badge-check"></i>${esc(e.status)}</span>
        </div>
        <p>${esc(e.summary)}</p>
        <button class="read-more" type="button"><span data-i18n="btn.readmore">${t("btn.readmore")}</span><i data-lucide="arrow-right"></i></button>
      </article>`).join("");
  }

  /* ---------- Projets ---------- */
  function projectCard(p, i) {
    return `
      <article class="card clickable project-card" data-aos="fade-up" data-aos-delay="${i * 80}" data-modal="project" data-id="${p.id}" data-category="${p.category}" tabindex="0">
        <i data-lucide="arrow-up-right" class="open-hint"></i>
        <div class="card-icon"><i data-lucide="${p.icon}"></i></div>
        <span class="card-meta mono">${esc(p.meta)}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        ${tagsHTML(p.tags, p.group === "acad" ? "green" : "")}
      </article>`;
  }
  function renderProjects() {
    $("#projectFilters").innerHTML = D.projectFilters.map((f, i) =>
      `<button class="filter-btn${i === 0 ? " active" : ""}" data-filter="${f.id}" type="button">${esc(f.label)}</button>`).join("");
    $("#projectsPerso").innerHTML = D.projects.filter((p) => p.group === "perso").map(projectCard).join("");
    $("#projectsAcad").innerHTML = D.projects.filter((p) => p.group === "acad").map(projectCard).join("");
  }
  function applyFilter(filter) {
    $$(".filter-btn").forEach((b) => b.classList.toggle("active", b.dataset.filter === filter));
    $$(".project-card").forEach((c) => c.classList.toggle("is-hidden", filter !== "all" && c.dataset.category !== filter));
    $$(".project-group").forEach((g) => g.classList.toggle("hidden", !g.querySelector(".project-card:not(.is-hidden)")));
    if (window.AOS) window.AOS.refresh();
  }

  /* ---------- Divers ---------- */
  function renderDivers() {
    $("#diversGrid").innerHTML = D.divers.map((d, i) => `
      <article class="card divers-card clickable" data-aos="fade-up" data-aos-delay="${i * 80}" data-modal="divers" data-id="${d.id}" tabindex="0">
        <div class="card-icon"><i data-lucide="${d.icon}"></i></div>
        <span class="card-meta mono">${esc(d.since)}</span>
        <h3>${esc(d.title)}</h3>
        <p>${esc(d.text)}</p>
        <button class="read-more" type="button"><span data-i18n="btn.readmore">${t("btn.readmore")}</span><i data-lucide="arrow-right"></i></button>
      </article>`).join("");
  }

  /* ---------- Modales ---------- */
  const overlay = $("#modalOverlay");
  const content = $("#modalContent");
  let lastFocus = null;

  const headerItem = (label, value, full) =>
    `<div class="mh-item${full ? " full" : ""}"><span class="mh-label">${esc(label)}</span><span class="mh-value">${esc(value)}</span></div>`;
  const stepsHTML = (sections) => `<div class="steps">${sections.map((s, i) => `
      <div class="step"><h4><span class="num">0${i + 1}</span>${esc(s.title)}</h4><p>${esc(s.text)}</p></div>`).join("")}</div>`;

  function buildModal(type, id) {
    if (type === "formation") {
      const f = D.formations.find((x) => x.id === id);
      return `
        <span class="modal-kicker mono">// FORMATION</span>
        <h2 id="modalTitle">${esc(f.title)}</h2>
        <div class="modal-header-grid">
          ${headerItem("Établissement", f.school)}
          ${headerItem("Année", f.year)}
          ${headerItem("Obtention du diplôme", f.diploma)}
          ${headerItem("Statut de l'étudiante", f.status)}
          ${headerItem("Formation", f.formation, true)}
        </div>
        ${stepsHTML(f.sections)}`;
    }
    if (type === "experience") {
      const e = D.experiences.find((x) => x.id === id);
      return `
        <span class="modal-kicker mono">// EXPÉRIENCE PROFESSIONNELLE</span>
        <h2 id="modalTitle">${esc(e.title)}</h2>
        <div class="modal-header-grid">
          ${headerItem("Entreprise / Établissement", e.company)}
          ${headerItem("Année", e.year)}
          ${headerItem("Statut", e.status)}
          ${headerItem("Localisation", e.location)}
        </div>
        ${stepsHTML(e.sections)}`;
    }
    if (type === "project") {
      const p = D.projects.find((x) => x.id === id);
      return `
        <span class="modal-kicker mono">// ${esc(p.meta.toUpperCase())}</span>
        <h2 id="modalTitle">${esc(p.title)}</h2>
        ${tagsHTML(p.tags, p.group === "acad" ? "green" : "")}
        <div class="modal-header-grid">
          ${headerItem("Type", p.group === "acad" ? "Projet académique — BUT R&T, IUT de Blagnac" : "Projet personnel & innovation", true)}
        </div>
        <p class="modal-text">${esc(p.details)}</p>`;
    }
    if (type === "skill") {
      const k = D.skills.find((x) => x.id === id);
      return `
        <span class="modal-kicker mono">// COMPÉTENCE BUT R&T</span>
        <h2 id="modalTitle">${esc(k.title)}</h2>
        ${tagsHTML(k.tags)}
        <p class="modal-text">${esc(k.text)}</p>
        ${stepsHTML(k.sections)}`;
    }
    if (type === "divers") {
      const d = D.divers.find((x) => x.id === id);
      return `
        <span class="modal-kicker mono">// CENTRE D'INTÉRÊT · ${esc(d.since.toUpperCase())}</span>
        <h2 id="modalTitle">${esc(d.title)}</h2>
        <p class="modal-text">${esc(d.text)}</p>
        ${stepsHTML(d.sections)}`;
    }
    if (type === "legal") {
      return `
        <span class="modal-kicker mono">// LÉGAL · MISE À JOUR LE 12/12/2026</span>
        <h2 id="modalTitle">Mentions légales & Confidentialité</h2>
        <div class="modal-text legal-text">
      <h3 class="legal-h">1. Mentions légales</h3>
      <h3>Éditrice du site</h3>
      <p>Nura MEHDI NAFAA, particulier (site personnel non commercial).<br>
        Email : nura.mehdinafaa@ikmail.com · Téléphone : 06 04 02 17 39</p>
      <h3>Responsable de la publication</h3>
      <p>Nura MEHDI NAFAA.</p>
      <h3>Hébergement</h3>
      <p>Ce site est hébergé par <strong>GitHub Pages</strong>, service de GitHub, Inc.<br>88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis.<br>Contact : <a href="https://support.github.com/contact" target="_blank" rel="noopener">support.github.com/contact</a></p>
      <h3>Propriété intellectuelle</h3>
      <p>Les textes, la photo et le CV présents sur ce site appartiennent à Nura MEHDI NAFAA. Toute reproduction ou réutilisation, totale ou partielle, sans autorisation écrite est interdite.
        Les polices (Bai Jamjuree, Space Mono : SIL Open Font License 1.1), la bibliothèque AOS (licence MIT) et les icônes Lucide (licence ISC) restent la propriété de leurs auteurs et sont utilisées conformément à leur licence.</p>
      <h3>Responsabilité</h3>
      <p>Les informations de ce site sont fournies à titre indicatif et peuvent évoluer. L'éditrice ne peut être tenue responsable du contenu des sites externes vers lesquels des liens pourraient renvoyer.</p>
    
      <h3 class="legal-h">2. Politique de confidentialité</h3>
      <h3>Données collectées</h3>
      <p>Ce site ne contient aucun formulaire, aucun compte utilisateur et aucun outil de mesure d'audience. Il ne collecte pas directement de données personnelles sur ses visiteurs.</p>
      <h3>Cookies</h3>
      <p>Ce site ne dépose aucun cookie et n'utilise pas le stockage local du navigateur. Aucun bandeau de consentement n'est donc nécessaire.</p>
      <h3>Services tiers</h3>
      <p>Pour afficher les polices, les animations et les icônes, votre navigateur télécharge des fichiers depuis :</p>
      <ul>
        <li><strong>Google Fonts</strong> (fonts.googleapis.com, fonts.gstatic.com), opéré par Google ;</li>
        <li><strong>unpkg</strong> (unpkg.com), réseau de diffusion de bibliothèques JavaScript ;</li>
        <li><strong>GitHub Pages</strong>, l'hébergeur du site, qui peut enregistrer l'adresse IP des visiteurs à des fins de sécurité.</li>
      </ul>
      <p>Comme pour tout téléchargement, ces services reçoivent votre adresse IP et des informations techniques sur votre navigateur. Leur traitement relève de leurs propres politiques de confidentialité.</p>
      <h3>Si vous me contactez</h3>
      <p>Si vous m'écrivez par email ou m'appelez, vos coordonnées et votre message servent uniquement à vous répondre dans le cadre d'une recherche de stage. Ils ne sont ni transmis à des tiers ni utilisés à d'autres fins, et sont supprimés au plus tard un an après notre dernier échange.</p>
      <h3>Vos droits</h3>
      <p>Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition et de limitation sur vos données. Pour les exercer, écrivez à nura.mehdinafaa@ikmail.com.
        Vous pouvez également adresser une réclamation à la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener">www.cnil.fr</a>).</p>
    </div>`;
    }
    if (type === "credits") {
      const c = D.credits;
      return `
        <span class="modal-kicker mono">// LICENSES & CREDITS</span>
        <h2 id="modalTitle">Crédits & Stack technique</h2>
        <table class="credits-table">
          <thead><tr><th>Ressource</th><th>Usage</th><th>Licence</th></tr></thead>
          <tbody>${c.stack.map((s) => `<tr><td>${esc(s.name)}</td><td>${esc(s.role)}</td><td>${esc(s.license)}</td></tr>`).join("")}</tbody>
        </table>
        <div class="changelog">${c.changelog.map((v) => `
          <h3><span class="tag green">${esc(v.version)}</span> Changelog · <span class="mono muted" style="font-size:13px">${esc(v.date)}</span></h3>
          <ul>${v.items.map((it) => `<li>${esc(it)}</li>`).join("")}</ul>`).join("")}
        </div>`;
    }
    return "";
  }

  function openModal(type, id) {
    lastFocus = document.activeElement;
    content.innerHTML = buildModal(type, id);
    content.scrollTop = 0;
    icons();
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    setTimeout(() => $("#modalX").focus(), 50);
  }
  function closeModal() {
    if (!overlay.classList.contains("open")) return;
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (lastFocus) lastFocus.focus();
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function showToast(msg) {
    const toast = $("#toast");
    $("#toastText").textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }
  async function copyEmail() {
    const email = D.contact.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = email; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (err) { /* ignore */ }
      ta.remove();
    }
    showToast(t("toast.copied"));
  }

  /* ---------- Langue ---------- */
  function setLang(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$(".lang-switch button").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    try { localStorage.setItem("nmn-lang", lang); } catch (e) { /* ignore */ }
  }

  /* ---------- Navigation ---------- */
  function initNav() {
    const navbar = $("#navbar");
    const burger = $("#burger");
    const links = $("#navLinks");
    const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    burger.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    $$("a", links).forEach((a) => a.addEventListener("click", () => {
      links.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }));

    // Lien actif selon la section visible
    const sections = $$("main section[id]");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          $$("a", links).forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => io.observe(s));
  }

  /* ---------- Photo fallback ---------- */
  function initPhoto() {
    const img = $("#profileImg");
    if (!img) return; // pas de photo dans le HTML : on garde le fallback
    const hide = () => img.classList.add("hidden");
    img.addEventListener("error", hide);
    if (img.complete && img.naturalWidth === 0) hide();
  }

  /* ---------- Événements globaux ---------- */
  function initEvents() {
    document.addEventListener("click", (e) => {
      const filterBtn = e.target.closest(".filter-btn");
      if (filterBtn) { applyFilter(filterBtn.dataset.filter); return; }
      const card = e.target.closest("[data-modal]");
      if (card) { openModal(card.dataset.modal, card.dataset.id); return; }
      const langBtn = e.target.closest(".lang-switch button");
      if (langBtn) { setLang(langBtn.dataset.lang); }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
      if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("article[data-modal]")) {
        e.preventDefault();
        openModal(e.target.dataset.modal, e.target.dataset.id);
      }
    });
    overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });
    $("#modalX").addEventListener("click", closeModal);
    $("#modalClose").addEventListener("click", closeModal);
    $("#openCredits").addEventListener("click", () => openModal("credits"));
    $("#openLegal").addEventListener("click", () => openModal("legal"));
    $("#copyEmail").addEventListener("click", copyEmail);
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderMarquee();
    renderSkills();
    renderFormations();
    renderExperiences();
    renderProjects();
    renderDivers();
    icons();
    initNav();
    initPhoto();
    initEvents();

    let saved = "fr";
    try { saved = localStorage.getItem("nmn-lang") || "fr"; } catch (e) { /* ignore */ }
    setLang(saved);

    if (window.AOS) window.AOS.init({ duration: 700, once: true, offset: 60, easing: "ease-out-cubic" });
  });
})();

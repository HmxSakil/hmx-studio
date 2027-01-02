(function () {
  "use strict";

  const CATALOG = window.HMX_CATALOG;
  if (!CATALOG || !Array.isArray(CATALOG.apps) || !CATALOG.apps.length) return;

  const ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 20h16"/>',
    expand: '<path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>',
    play: '<polygon points="6 4 20 12 6 20 6 4"/>',
    pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
    menu: '<path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/>',
    close: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    "chevron-left": '<path d="m15 18-6-6 6-6"/>',
    "chevron-right": '<path d="m9 18 6-6-6-6"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  };

  function iconSvg(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }

  function hydrateIcons(root) {
    (root || document).querySelectorAll("[data-ico]").forEach((el) => {
      el.innerHTML = iconSvg(el.getAttribute("data-ico"));
    });
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function safeUrl(url) {
    if (!url || typeof url !== "string") return "";
    const trimmed = url.trim();
    if (/^https:\/\//i.test(trimmed) || trimmed.startsWith("./")) return trimmed;
    return "";
  }

  function isConstrainedNetwork() {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!conn) return false;
    return Boolean(conn.saveData) || conn.effectiveType === "slow-2g" || conn.effectiveType === "2g" || conn.effectiveType === "3g";
  }

  const state = {
    app: resolveApp(),
    heroIndex: 0,
    walkIndex: 0,
    lightboxIndex: 0,
    ecoCategory: "All",
    launcherCategory: "All",
    launcherQuery: "",
    motionPaused: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    heroPaused: isConstrainedNetwork(),
    heroVideoArmed: false,
    heroInView: true,
    walkInView: false,
  };

  function resolveApp() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("app");
    return CATALOG.apps.find((a) => a.id === id) || CATALOG.apps[0];
  }

  const els = {
    scrollProgressBar: document.getElementById("scroll-progress-bar"),
    studioDock: document.getElementById("studio-dock"),
    headerSearchInput: document.getElementById("header-search-input"),
    headerSearchResults: document.getElementById("header-search-results"),
    heroIcon: document.getElementById("hero-icon"),
    heroAppName: document.getElementById("hero-app-name"),
    heroMeta: document.getElementById("hero-meta"),
    heroTitle: document.getElementById("hero-title"),
    heroPitch: document.getElementById("hero-pitch"),
    heroPrimaryLabel: document.getElementById("hero-primary-label"),
    heroPlatforms: document.getElementById("hero-platforms"),
    heroClipTabs: document.getElementById("hero-clip-tabs"),
    heroClipCaption: document.getElementById("hero-clip-caption"),
    heroPoster: document.getElementById("hero-poster"),
    heroVideo: document.getElementById("hero-video"),
    heroPlayToggle: document.getElementById("hero-play-toggle"),
    heroTallyFill: document.getElementById("hero-tally-fill"),
    heroStage: document.getElementById("hero-stage"),
    heroPhoneRig: document.getElementById("hero-phone-rig"),
    heroPhoneSheen: document.getElementById("hero-phone-sheen"),
    ecoFilters: document.getElementById("eco-filters"),
    ecosystemGrid: document.getElementById("ecosystem-grid"),
    capBento: document.getElementById("cap-bento"),
    walkList: document.getElementById("walk-list"),
    walkImg: document.getElementById("walk-img"),
    walkVideo: document.getElementById("walk-video"),
    walkCaption: document.getElementById("walk-caption"),
    walkExpandBtn: document.getElementById("walk-expand-btn"),
    screenRail: document.getElementById("screen-rail"),
    railPrev: document.getElementById("rail-prev"),
    railNext: document.getElementById("rail-next"),
    railScrubberBar: document.getElementById("rail-scrubber-bar"),
    privacyBadge: document.getElementById("privacy-badge"),
    privacyHeading: document.getElementById("privacy-heading"),
    privacySummary: document.getElementById("privacy-summary"),
    privacyPoints: document.getElementById("privacy-points"),
    privacyVaultImg: document.getElementById("privacy-vault-img"),
    privacyShotBtn: document.getElementById("privacy-shot-btn"),
    faqList: document.getElementById("faq-list"),
    ctaIcon: document.getElementById("cta-icon"),
    ctaHeading: document.getElementById("cta-heading"),
    ctaRelease: document.getElementById("cta-release"),
    ctaActions: document.getElementById("cta-actions"),
    footerNote: document.getElementById("footer-note"),
    motionToggle: document.getElementById("motion-toggle"),
    menuToggle: document.getElementById("menu-toggle"),
    mobileMenu: document.getElementById("mobile-menu"),
    modal: document.getElementById("modal"),
    modalTitle: document.getElementById("modal-title"),
    modalBody: document.getElementById("modal-body"),
    modalClose: document.getElementById("modal-close"),
  };

  let mediaSeq = 0;
  function setMedia(imgEl, vidEl, posterSrc, clipSrc, alt, shouldPlay) {
    const reqId = ++mediaSeq;
    vidEl._reqId = reqId;
    imgEl.src = posterSrc;
    imgEl.alt = alt || "";
    vidEl.pause();
    vidEl.classList.remove("is-ready");
    vidEl.removeAttribute("src");
    vidEl.load();

    if (clipSrc && shouldPlay && !state.motionPaused) {
      vidEl.poster = posterSrc;
      vidEl.src = clipSrc;
      vidEl.load();
      const reveal = () => {
        if (vidEl._reqId !== reqId) return;
        vidEl.classList.add("is-ready");
        vidEl.removeEventListener("playing", reveal);
      };
      vidEl.addEventListener("playing", reveal);
      vidEl.play().catch(() => {
        if (vidEl._reqId === reqId) vidEl.classList.remove("is-ready");
      });
    }
  }

  function renderDock() {
    if (!els.studioDock) return;
    const pills = CATALOG.apps.map((app) => {
      const active = app.id === state.app.id;
      return (
        '<a class="dock-pill' +
        (active ? " is-active" : "") +
        '" href="?app=' +
        encodeURIComponent(app.id) +
        '"' +
        (active ? ' aria-current="page"' : "") +
        ">" +
        '<img src="' +
        escapeHtml(app.icon) +
        '" width="22" height="22" alt="">' +
        "<span>" +
        escapeHtml(app.name) +
        "</span>" +
        (active ? '<span class="dock-pill-new" aria-hidden="true"></span>' : "") +
        "</a>"
      );
    });

    pills.push(
      '<span class="dock-spacer" aria-hidden="true"></span>' +
        '<span class="dock-store-note">HMX Studio · Official App Store</span>'
    );

    els.studioDock.innerHTML = pills.join("");
    hydrateIcons(els.studioDock);
  }

  function renderHero() {
    const app = state.app;
    document.title = app.name + " — " + CATALOG.brand.name;
    if (app.accent) {
      document.documentElement.style.setProperty("--accent", app.accent);
      if (window.HMX_SCENE) window.HMX_SCENE.setAccent(app.accent);
    }
    els.heroIcon.src = app.icon;
    els.heroAppName.textContent = app.name;
    if (els.heroMeta) {
      els.heroMeta.textContent = "";
      els.heroMeta.hidden = true;
    }
    els.heroTitle.textContent = app.headline;
    els.heroPitch.textContent = app.pitch;
    els.heroPrimaryLabel.textContent = "Download";

    els.heroPlatforms.innerHTML = app.platforms
      .map(
        (p, idx) =>
          '<span class="platform-item"><span class="platform-dot' +
          (idx > 0 ? " secondary" : "") +
          '"></span><span>' +
          escapeHtml(p.name) +
          " · " +
          escapeHtml(p.format) +
          " · " +
          escapeHtml(p.size) +
          "</span></span>"
      )
      .join("");

    els.heroClipTabs.innerHTML =
      '<span class="segmented-glider" id="hero-glider" aria-hidden="true"></span>' +
      app.heroClips
        .map(
          (c, idx) =>
            '<button type="button" class="clip-tab" role="tab" aria-selected="' +
            (idx === state.heroIndex ? "true" : "false") +
            '" data-hero-clip="' +
            idx +
            '">' +
            escapeHtml(c.label) +
            "</button>"
        )
        .join("");

    selectHeroClip(state.heroIndex);
    requestAnimationFrame(positionHeroGlider);
  }

  function positionHeroGlider() {
    const glider = document.getElementById("hero-glider");
    const activeBtn = els.heroClipTabs.querySelector('.clip-tab[aria-selected="true"]');
    if (!glider || !activeBtn) return;
    glider.style.width = activeBtn.offsetWidth + "px";
    glider.style.transform = "translateX(" + activeBtn.offsetLeft + "px)";
  }

  function selectHeroClip(index) {
    const clips = state.app.heroClips;
    if (!clips || !clips.length) return;
    state.heroIndex = (index + clips.length) % clips.length;
    const item = clips[state.heroIndex];

    els.heroClipTabs.querySelectorAll(".clip-tab").forEach((btn, idx) => {
      btn.setAttribute("aria-selected", idx === state.heroIndex ? "true" : "false");
    });
    positionHeroGlider();
    els.heroClipCaption.textContent = item.caption;
    const pct = 100 / clips.length;
    els.heroTallyFill.style.width = pct + "%";
    els.heroTallyFill.style.transform = "translateX(" + state.heroIndex * 100 + "%)";

    const play =
      Boolean(item.clip) &&
      state.heroVideoArmed &&
      state.heroInView &&
      !state.heroPaused &&
      !state.motionPaused;
    setMedia(els.heroPoster, els.heroVideo, item.poster, item.clip, item.alt, play);
    updateHeroPlayButton();
  }

  function updateHeroPlayButton() {
    const item = state.app.heroClips[state.heroIndex];
    const hasClip = Boolean(item && item.clip);
    els.heroPlayToggle.hidden = !hasClip;
    const paused = state.heroPaused || state.motionPaused;
    els.heroPlayToggle.setAttribute("aria-pressed", paused ? "true" : "false");
    els.heroPlayToggle.setAttribute("aria-label", paused ? "Play preview clip" : "Pause preview clip");
    els.heroPlayToggle.innerHTML = '<span class="ico">' + iconSvg(paused ? "play" : "pause") + "</span>";
  }

  function getCategories() {
    const set = new Set(["All"]);
    CATALOG.apps.forEach((a) => {
      if (a.category) set.add(a.category);
    });
    return Array.from(set);
  }

  function renderStore() {
    const cats = getCategories();
    if (els.ecoFilters) {
      els.ecoFilters.hidden = cats.length <= 2 && CATALOG.apps.length <= 1;
      els.ecoFilters.innerHTML = cats
        .map(
          (cat) =>
            '<button type="button" class="eco-filter-btn" role="tab" aria-selected="' +
            (state.ecoCategory === cat ? "true" : "false") +
            '" data-eco-cat="' +
            escapeHtml(cat) +
            '">' +
            escapeHtml(cat) +
            "</button>"
        )
        .join("");
    }

    const filtered = CATALOG.apps.filter(
      (a) => state.ecoCategory === "All" || a.category === state.ecoCategory
    );

    const single = filtered.length === 1;
    els.ecosystemGrid.classList.toggle("is-single", single);

    const cards = filtered.map((app) => {
      const active = app.id === state.app.id;
      const thumbs = (app.storeThumbs || []).slice(0, 3);
      const thumbsHtml = thumbs.length
        ? '<div class="store-preview-strip">' +
          thumbs
            .map(
              (src, i) =>
                '<button type="button" class="store-preview-shot" data-open="lightbox" data-index="' +
                (i === 2 ? 5 : i) +
                '" aria-label="Inspect ' +
                escapeHtml(app.name) +
                ' preview"><img src="' +
                escapeHtml(src) +
                '" alt="" loading="lazy"></button>'
            )
            .join("") +
          "</div>"
        : "";

      const infoHtml =
        '<div class="store-info-col">' +
        '<div class="store-head">' +
        '<div class="store-app-ident">' +
        '<img src="' +
        escapeHtml(app.icon) +
        '" width="60" height="60" alt="">' +
        "<div><h3>" +
        escapeHtml(app.name) +
        '</h3><div class="store-app-meta">' +
        escapeHtml(app.category || "App") +
        " · Free · Zero Ads" +
        "</div></div></div>" +
        (active
          ? '<button type="button" class="btn-pill btn-pill-primary btn-pill-sm" data-open="download">Download</button>'
          : '<a class="btn-pill btn-pill-glass btn-pill-sm" href="?app=' +
            encodeURIComponent(app.id) +
            '">View app</a>') +
        "</div>" +
        '<p class="store-desc">' +
        escapeHtml(app.pitch) +
        "</p>" +
        '<div class="store-foot">' +
        '<span class="mono-meta">' +
        escapeHtml(app.platforms.map((p) => p.name + " " + p.size).join(" · ")) +
        "</span>" +
        '<span class="safe-inline"><span class="ico ico-xs" data-ico="shield" aria-hidden="true"></span><span>100% Safe</span></span>' +
        "</div>" +
        "</div>";

      if (single) {
        return '<article class="store-card store-card-wide">' + infoHtml + thumbsHtml + "</article>";
      }

      return (
        '<article class="store-card">' +
        infoHtml +
        thumbsHtml +
        "</article>"
      );
    });

    els.ecosystemGrid.innerHTML = cards.join("");
    hydrateIcons(els.ecosystemGrid);
  }

  function renderCapabilities() {
    const cap = state.app.capabilities;
    if (!cap) return;

    const cardHtml = (item, cls) =>
      '<article class="cap-card ' +
      cls +
      '">' +
      '<div class="cap-body">' +
      "<div>" +
      (item.tag ? '<span class="cap-tag">' + escapeHtml(item.tag) + "</span>" : "") +
      "<h3>" +
      escapeHtml(item.title) +
      "</h3><p>" +
      escapeHtml(item.text) +
      "</p></div>" +
      '<button type="button" class="cap-link" data-open="lightbox" data-index="' +
      Number(item.screenIndex || 0) +
      '">Inspect screen</button>' +
      "</div>" +
      '<div class="cap-shot"><div class="cap-device-bezel"><div class="cap-device-screen"><img src="' +
      escapeHtml(item.image) +
      '" alt="' +
      escapeHtml(item.alt) +
      '" loading="lazy"></div></div></div>' +
      "</article>";

    els.capBento.innerHTML =
      cardHtml(cap.lead, "cap-lead") +
      cardHtml(cap.tall, "cap-tall") +
      cap.row.map((r) => cardHtml(r, "cap-third")).join("");
  }

  function renderWalkthrough() {
    const items = state.app.walkthrough || [];
    els.walkList.innerHTML = items
      .map(
        (item, idx) =>
          '<button type="button" class="walk-item" role="tab" aria-selected="' +
          (idx === state.walkIndex ? "true" : "false") +
          '" data-walk-idx="' +
          idx +
          '">' +
          '<div class="walk-item-title">' +
          escapeHtml(item.title) +
          "</div>" +
          '<p class="walk-item-desc">' +
          escapeHtml(item.summary) +
          "</p>" +
          "</button>"
      )
      .join("");

    selectWalk(state.walkIndex);
  }

  function selectWalk(index) {
    const items = state.app.walkthrough || [];
    if (!items.length) return;
    state.walkIndex = Math.max(0, Math.min(index, items.length - 1));
    const item = items[state.walkIndex];

    els.walkList.querySelectorAll(".walk-item").forEach((btn, idx) => {
      btn.setAttribute("aria-selected", idx === state.walkIndex ? "true" : "false");
    });

    const playWalk = Boolean(item.clip) && state.walkInView && !state.motionPaused && !isConstrainedNetwork();
    setMedia(els.walkImg, els.walkVideo, item.image, item.clip, item.alt, playWalk);
    els.walkCaption.textContent = item.title;

    const matchIdx = state.app.gallery.findIndex((g) => g.image === item.image);
    els.walkExpandBtn.setAttribute("data-open", "lightbox");
    els.walkExpandBtn.setAttribute("data-index", String(matchIdx >= 0 ? matchIdx : 0));
  }

  function renderGallery() {
    const gallery = state.app.gallery || [];
    els.screenRail.innerHTML = gallery
      .map(
        (item, idx) =>
          '<button type="button" class="screen-card" data-open="lightbox" data-index="' +
          idx +
          '" aria-label="Inspect ' +
          escapeHtml(item.title) +
          ' full screen">' +
          '<span class="screen-thumb"><img src="' +
          escapeHtml(item.image) +
          '" alt="' +
          escapeHtml(item.alt) +
          '" loading="lazy">' +
          (item.clip ? '<span class="screen-clip-tag">Live clip</span>' : "") +
          "</span>" +
          '<span><span class="screen-card-title">' +
          escapeHtml(item.title) +
          '</span><span class="screen-card-sub">' +
          escapeHtml(item.text) +
          "</span></span>" +
          "</button>"
      )
      .join("");
    updateScrubber();
  }

  function updateScrubber() {
    const rail = els.screenRail;
    const maxScroll = Math.max(1, rail.scrollWidth - rail.clientWidth);
    const ratio = rail.scrollLeft / maxScroll;
    const thumbPct = Math.max(18, Math.min(100, (rail.clientWidth / Math.max(1, rail.scrollWidth)) * 100));
    els.railScrubberBar.style.width = thumbPct + "%";
    const travel = (100 - thumbPct) / thumbPct;
    els.railScrubberBar.style.transform = "translateX(" + ratio * travel * 100 + "%)";
  }

  function renderPrivacy() {
    const priv = state.app.privacy;
    if (!priv) return;
    els.privacyBadge.textContent = priv.badge || "100% Safe & Private";
    els.privacyHeading.textContent = priv.title;
    els.privacySummary.textContent = priv.summary;
    if (priv.vaultImage) els.privacyVaultImg.src = priv.vaultImage;

    const matchIdx = state.app.gallery.findIndex((g) => g.image === priv.settingsImage);
    els.privacyShotBtn.setAttribute("data-open", "lightbox");
    els.privacyShotBtn.setAttribute("data-index", String(matchIdx >= 0 ? matchIdx : state.app.gallery.length - 1));

    els.privacyPoints.innerHTML = priv.points
      .map(
        (p) =>
          '<div class="privacy-row"><dt>' +
          escapeHtml(p.label) +
          '</dt><dd><span class="privacy-val">' +
          escapeHtml(p.value) +
          "</span>" +
          escapeHtml(p.detail) +
          "</dd></div>"
      )
      .join("");
  }

  function renderFaq() {
    const faq = state.app.faq || [];
    els.faqList.innerHTML = faq
      .map(
        ([q, a], idx) =>
          '<details class="faq-item"' +
          (idx === 0 ? " open" : "") +
          "><summary><span>" +
          escapeHtml(q) +
          '</span><span class="faq-plus" aria-hidden="true">' +
          iconSvg("plus") +
          '</span></summary><p class="faq-answer">' +
          escapeHtml(a) +
          "</p></details>"
      )
      .join("");
  }

  function renderCta() {
    const app = state.app;
    els.ctaIcon.src = app.icon;
    els.ctaHeading.textContent = "Get " + app.name;
    els.ctaRelease.textContent = "100% Safe & Ad-Free · " + app.updated;
    els.ctaActions.innerHTML = app.platforms
      .map((p, idx) => {
        const href = safeUrl(p.url);
        return (
          '<a class="btn-pill ' +
          (idx === 0 ? "btn-pill-primary" : "btn-pill-glass") +
          '" href="' +
          escapeHtml(href || "#") +
          '" download>' +
          '<span class="ico">' +
          iconSvg("download") +
          "</span><span>" +
          escapeHtml(p.name) +
          " (" +
          escapeHtml(p.size) +
          ")</span></a>"
        );
      })
      .join("");
    els.footerNote.textContent = CATALOG.brand.footerNote;
  }

  /* Dialogs */
  function openModal(title, html, opts) {
    els.modal.classList.toggle("is-lightbox", Boolean(opts && opts.lightbox));
    els.modalTitle.textContent = title;
    els.modalBody.innerHTML = html;
    hydrateIcons(els.modalBody);
    if (!els.modal.open) els.modal.showModal();
  }

  function openDownloadModal() {
    const app = state.app;
    const rows = app.platforms
      .map((p, idx) => {
        const href = safeUrl(p.url);
        const action = href
          ? '<a class="btn-pill ' +
            (idx === 0 ? "btn-pill-primary" : "btn-pill-glass") +
            ' btn-pill-sm" href="' +
            escapeHtml(href) +
            '" download>Download ' +
            escapeHtml(p.format.split(" ")[0]) +
            "</a>"
          : '<span class="dl-pending">Ready for live release link</span>';
        return (
          '<div class="dl-card' +
          (idx === 0 ? " is-primary" : "") +
          '">' +
          '<div><div class="dl-title">' +
          escapeHtml(p.name) +
          '</div><div class="dl-meta">' +
          escapeHtml(p.format) +
          " · " +
          escapeHtml(p.size) +
          " · " +
          escapeHtml(p.requirement) +
          '</div><p class="dl-note">' +
          escapeHtml(p.notes) +
          "</p></div>" +
          "<div>" +
          action +
          "</div></div>"
        );
      })
      .join("");

    openModal(
      "Download " + app.name,
      '<div class="dl-stack">' +
        rows +
        '<p class="dl-note">100% safe and ad-free. Choose Android or Windows above to download.</p></div>'
    );
  }

  function triggerDirectDownload(platformId) {
    const app = state.app;
    const target =
      (platformId && app.platforms.find((p) => p.id === platformId)) ||
      app.platforms[0];
    const href = target && safeUrl(target.url);
    if (!href) {
      openDownloadModal();
      return;
    }
    const a = document.createElement("a");
    a.href = href;
    a.setAttribute("download", "");
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function renderLauncherItems() {
    const q = state.launcherQuery.trim().toLowerCase();
    const cat = state.launcherCategory;
    const matched = CATALOG.apps.filter((app) => {
      const catOk = cat === "All" || app.category === cat;
      const textOk =
        !q ||
        app.name.toLowerCase().includes(q) ||
        (app.pitch || "").toLowerCase().includes(q) ||
        (app.category || "").toLowerCase().includes(q);
      return catOk && textOk;
    });

    const list = matched
      .map((app) => {
        const active = app.id === state.app.id;
        return (
          '<div class="dl-card' +
          (active ? " is-primary" : "") +
          '">' +
          '<div style="display:flex;align-items:center;gap:14px">' +
          '<img src="' +
          escapeHtml(app.icon) +
          '" width="44" height="44" style="border-radius:10px" alt="">' +
          '<div><div class="dl-title">' +
          escapeHtml(app.name) +
          '</div><div class="dl-meta">' +
          escapeHtml(app.category || "App") +
          " · " +
          escapeHtml(app.status) +
          "</div></div></div>" +
          (active
            ? '<span class="dl-pending">Viewing</span>'
            : '<a class="btn-pill btn-pill-glass btn-pill-sm" href="?app=' +
              encodeURIComponent(app.id) +
              '">Open</a>') +
          "</div>"
        );
      })
      .join("");

    const empty =
      '<div class="dl-card"><div><div class="dl-title">No apps in this category yet</div><p class="dl-note">Upcoming HMX Studio releases added to catalog.js will appear here automatically.</p></div></div>';

    const box = document.getElementById("launcher-results");
    if (box) box.innerHTML = list || empty;
  }

  function openAppsModal() {
    state.launcherQuery = "";
    state.launcherCategory = "All";
    const cats = getCategories().filter((c) => c !== "Upcoming");
    const filterHtml = cats
      .map(
        (cat) =>
          '<button type="button" class="eco-filter-btn" role="tab" aria-selected="' +
          (cat === "All" ? "true" : "false") +
          '" data-launch-cat="' +
          escapeHtml(cat) +
          '">' +
          escapeHtml(cat) +
          "</button>"
      )
      .join("");

    openModal(
      "HMX Studio Store",
      '<div class="launcher-search-row">' +
        '<input type="search" id="launcher-search" class="launcher-input" placeholder="Search HMX Studio apps" aria-label="Search HMX Studio apps">' +
        (cats.length > 2
          ? '<div class="segmented-bar segmented-sm" role="tablist">' + filterHtml + "</div>"
          : "") +
        "</div>" +
        '<div class="dl-stack" id="launcher-results"></div>'
    );
    renderLauncherItems();

    const input = document.getElementById("launcher-search");
    if (input) {
      input.addEventListener("input", () => {
        state.launcherQuery = input.value;
        renderLauncherItems();
      });
    }
  }

  function openLightbox(index) {
    const gallery = state.app.gallery || [];
    if (!gallery.length) return;
    state.lightboxIndex = (index + gallery.length) % gallery.length;
    const item = gallery[state.lightboxIndex];
    const playClip = Boolean(item.clip) && !state.motionPaused;

    const media = playClip
      ? '<video src="' +
        escapeHtml(item.clip) +
        '" poster="' +
        escapeHtml(item.image) +
        '" autoplay muted loop playsinline></video>'
      : '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.alt) + '">';

    const html =
      '<div class="lightbox-stage">' +
      '<button type="button" class="icon-btn lightbox-nav" data-lb-step="-1" aria-label="Previous screen"><span class="ico" data-ico="chevron-left"></span></button>' +
      '<div class="lightbox-view">' +
      '<div class="lightbox-media-box">' +
      media +
      "</div>" +
      '<div class="lightbox-caption"><span class="lightbox-count">' +
      (state.lightboxIndex + 1) +
      " / " +
      gallery.length +
      "</span><p>" +
      escapeHtml(item.text) +
      "</p></div>" +
      "</div>" +
      '<button type="button" class="icon-btn lightbox-nav" data-lb-step="1" aria-label="Next screen"><span class="ico" data-ico="chevron-right"></span></button>' +
      "</div>";

    openModal(item.title, html, { lightbox: true });
  }

  function applyMotionState() {
    document.documentElement.setAttribute("data-motion", state.motionPaused ? "paused" : "live");
    els.motionToggle.setAttribute("aria-pressed", state.motionPaused ? "true" : "false");
    els.motionToggle.textContent = state.motionPaused ? "Resume motion" : "Pause motion";
    if (window.HMX_SCENE) window.HMX_SCENE.setPaused(state.motionPaused);
    if (state.motionPaused && els.heroPhoneRig) {
      els.heroPhoneRig.style.transform = "";
    }
    selectHeroClip(state.heroIndex);
    selectWalk(state.walkIndex);
  }

  /* 3D Interactive Pointer Tilt + Specular Glass Sheen */
  function initPhone3D() {
    const rig = els.heroPhoneRig;
    const stage = els.heroStage;
    const sheen = els.heroPhoneSheen;
    if (!rig || !stage) return;

    let rx = 0, ry = 0, tx = 0, ty = 0;
    let sx = 32, sy = 18;

    function tick() {
      if (!state.motionPaused) {
        rx += (tx - rx) * 0.08;
        ry += (ty - ry) * 0.08;
        rig.style.transform =
          "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
        if (sheen) {
          sheen.style.setProperty("--sx", sx.toFixed(1) + "%");
          sheen.style.setProperty("--sy", sy.toFixed(1) + "%");
        }
      }
      requestAnimationFrame(tick);
    }

    stage.addEventListener("pointermove", (e) => {
      if (state.motionPaused) return;
      const r = stage.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      const ny = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
      ty = nx * 10;
      tx = -ny * 7;
      sx = 50 + nx * 36;
      sy = 50 + ny * 36;
    });

    stage.addEventListener("pointerleave", () => {
      tx = 0;
      ty = 0;
      sx = 32;
      sy = 18;
    });

    requestAnimationFrame(tick);
  }

  /* Cursor Rim-Light + Scroll Progress + Section Choreography */
  function initMotionPolish() {
    document.addEventListener(
      "pointermove",
      (e) => {
        const card = e.target.closest(".cap-card, .store-card");
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      },
      { passive: true }
    );

    const arch = document.querySelector(".keynote-arch-img");
    const updateScroll = () => {
      if (els.scrollProgressBar) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.max(0, Math.min(100, (window.scrollY / max) * 100));
        els.scrollProgressBar.style.width = pct.toFixed(1) + "%";
      }
      if (arch && !state.motionPaused && window.scrollY < 1100) {
        arch.style.transform = "translate3d(0," + (window.scrollY * 0.14).toFixed(1) + "px,0) scale(1.03)";
      }
    };
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", positionHeroGlider, { passive: true });
    updateScroll();

    const sections = document.querySelectorAll(".section .container");
    sections.forEach((s) => s.setAttribute("data-reveal", ""));
    if ("IntersectionObserver" in window && !state.motionPaused) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((ent) => {
            if (ent.isIntersecting) {
              ent.target.classList.add("is-visible");
              io.unobserve(ent.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
      );
      sections.forEach((s) => io.observe(s));
    } else {
      sections.forEach((s) => s.classList.add("is-visible"));
    }
  }

  /* Events */
  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    if (opener) {
      const kind = opener.getAttribute("data-open");
      if (!els.mobileMenu.hidden) {
        els.mobileMenu.hidden = true;
        els.menuToggle.setAttribute("aria-expanded", "false");
      }
      if (kind === "download") triggerDirectDownload();
      else if (kind === "apps") openAppsModal();
      else if (kind === "lightbox") openLightbox(Number(opener.getAttribute("data-index") || 0));
      return;
    }

    const heroTab = e.target.closest("[data-hero-clip]");
    if (heroTab) {
      selectHeroClip(Number(heroTab.getAttribute("data-hero-clip")));
      return;
    }

    const walkBtn = e.target.closest("[data-walk-idx]");
    if (walkBtn) {
      selectWalk(Number(walkBtn.getAttribute("data-walk-idx")));
      return;
    }

    const lbStep = e.target.closest("[data-lb-step]");
    if (lbStep) {
      openLightbox(state.lightboxIndex + Number(lbStep.getAttribute("data-lb-step")));
      return;
    }

    const ecoBtn = e.target.closest("[data-eco-cat]");
    if (ecoBtn) {
      state.ecoCategory = ecoBtn.getAttribute("data-eco-cat");
      renderStore();
      return;
    }

    const launchBtn = e.target.closest("[data-launch-cat]");
    if (launchBtn) {
      state.launcherCategory = launchBtn.getAttribute("data-launch-cat");
      els.modalBody.querySelectorAll("[data-launch-cat]").forEach((b) => {
        b.setAttribute(
          "aria-selected",
          b.getAttribute("data-launch-cat") === state.launcherCategory ? "true" : "false"
        );
      });
      renderLauncherItems();
    }
  });

  els.heroPlayToggle.addEventListener("click", () => {
    state.heroVideoArmed = true;
    state.heroPaused = !state.heroPaused;
    selectHeroClip(state.heroIndex);
  });

  els.railPrev.addEventListener("click", () => {
    els.screenRail.scrollBy({ left: -290, behavior: state.motionPaused ? "auto" : "smooth" });
  });

  els.railNext.addEventListener("click", () => {
    els.screenRail.scrollBy({ left: 290, behavior: state.motionPaused ? "auto" : "smooth" });
  });

  els.screenRail.addEventListener("scroll", updateScrubber, { passive: true });
  window.addEventListener("resize", updateScrubber, { passive: true });

  els.motionToggle.addEventListener("click", () => {
    state.motionPaused = !state.motionPaused;
    applyMotionState();
  });

  els.menuToggle.addEventListener("click", () => {
    const open = els.mobileMenu.hidden;
    els.mobileMenu.hidden = !open;
    els.menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  els.mobileMenu.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      els.mobileMenu.hidden = true;
      els.menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  els.modalClose.addEventListener("click", () => els.modal.close());
  els.modal.addEventListener("click", (e) => {
    if (e.target === els.modal) els.modal.close();
  });

  document.addEventListener("keydown", (e) => {
    if (!els.modal.open || !els.modal.classList.contains("is-lightbox")) return;
    if (e.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
    else if (e.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
  });

  /* Live Integrated Header Search Bar */
  function initHeaderSearch() {
    const input = els.headerSearchInput;
    const panel = els.headerSearchResults;
    if (!input || !panel) return;

    function update() {
      const q = input.value.trim().toLowerCase();
      const matches = CATALOG.apps.filter(
        (a) =>
          !q ||
          a.name.toLowerCase().includes(q) ||
          (a.category || "").toLowerCase().includes(q) ||
          (a.pitch || "").toLowerCase().includes(q)
      );
      if (!matches.length) {
        panel.innerHTML = '<div class="hs-empty">No matching apps found</div>';
      } else {
        panel.innerHTML = matches
          .map(
            (a) =>
              '<a class="hs-item" href="?app=' +
              encodeURIComponent(a.id) +
              '">' +
              '<span class="hs-item-left"><img src="' +
              escapeHtml(a.icon) +
              '" width="30" height="30" alt=""><span><span class="hs-item-title">' +
              escapeHtml(a.name) +
              '</span><span class="hs-item-sub">' +
              escapeHtml(a.category || "App") +
              " · Free & Ad-Free" +
              "</span></span></span>" +
              '<span class="mono-meta">Open</span></a>'
          )
          .join("");
      }
      panel.hidden = false;
    }

    input.addEventListener("focus", update);
    input.addEventListener("input", update);
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".header-search")) panel.hidden = true;
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        panel.hidden = true;
        input.blur();
      }
    });
  }

  /* Defer heavy MP4 playback until after first paint & only while visible in viewport */
  function initLazyVideos() {
    const armHero = () => {
      if (state.heroVideoArmed) return;
      state.heroVideoArmed = true;
      if (state.heroInView && !state.heroPaused && !state.motionPaused) {
        selectHeroClip(state.heroIndex);
      }
    };
    const scheduleArm = () => {
      if (isConstrainedNetwork()) return;
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(() => setTimeout(armHero, 900), { timeout: 1800 });
      } else {
        setTimeout(armHero, 1200);
      }
    };
    if (els.heroStage) {
      els.heroStage.addEventListener("pointerdown", armHero, { once: true, passive: true });
    }
    if (document.readyState === "complete") scheduleArm();
    else window.addEventListener("load", scheduleArm, { once: true });

    if ("IntersectionObserver" in window) {
      const heroSec = document.getElementById("overview");
      if (heroSec) {
        new IntersectionObserver(
          (entries) => {
            const visible = entries.some((e) => e.isIntersecting);
            state.heroInView = visible;
            if (!visible) {
              els.heroVideo.pause();
            } else if (state.heroVideoArmed && !state.heroPaused && !state.motionPaused) {
              if (!els.heroVideo.getAttribute("src")) selectHeroClip(state.heroIndex);
              else els.heroVideo.play().catch(() => {});
            }
          },
          { threshold: 0.1 }
        ).observe(heroSec);
      }

      const walkSec = document.getElementById("walkthrough");
      if (walkSec) {
        new IntersectionObserver(
          (entries) => {
            const visible = entries.some((e) => e.isIntersecting);
            if (visible === state.walkInView) return;
            state.walkInView = visible;
            if (!visible) {
              els.walkVideo.pause();
            } else if (!state.motionPaused && !isConstrainedNetwork()) {
              selectWalk(state.walkIndex);
            }
          },
          { rootMargin: "160px 0px", threshold: 0.05 }
        ).observe(walkSec);
      }
    }
  }

  /* Init — prioritize above-the-fold Hero paint on frame 1, hydrate below-the-fold on next frame */
  hydrateIcons(document);
  renderDock();
  renderHero();
  renderStore();
  applyMotionState();
  initHeaderSearch();
  requestAnimationFrame(() => {
    renderCapabilities();
    renderWalkthrough();
    renderGallery();
    renderPrivacy();
    renderFaq();
    renderCta();
    initLazyVideos();
    initPhone3D();
    initMotionPolish();
  });
})();

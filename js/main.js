(() => {
  const DEFAULT_LANG = navigator.language?.toLowerCase().startsWith("es") ? "es" : "en";
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  const savedLang = safeStorageGet("portfolioLang");
  const initialLang = isValidLang(urlLang)
    ? urlLang
    : isValidLang(savedLang)
      ? savedLang
      : DEFAULT_LANG;

  let currentLang = initialLang;
  let currentFilter = "all";
  let activeProjectId = null;
  let activeSlideIndex = 0;
  let lightboxZoomed = false;
  let modalDidSwipe = false;
  let lbDidSwipe = false;

  const dom = {
    html: document.documentElement,
    siteNav: document.getElementById("site-nav"),
    menuToggle: document.getElementById("menu-toggle"),
    themeToggle: document.getElementById("theme-toggle"),
    printCvBtn: document.getElementById("print-cv-btn"),
    cvLink: document.getElementById("cv-link"),
    portfolioPdfLink: document.getElementById("portfolio-pdf-link"),
    heroName: document.getElementById("hero-name"),
    heroLocation: document.getElementById("hero-location"),
    heroEmail: document.getElementById("hero-email"),
    contactEmailDisplay: document.getElementById("contact-email-display"),
    contactMailtoBtn: document.getElementById("contact-mailto-btn"),
    copyEmailBtn: document.getElementById("copy-email-btn"),
    socialLinks: document.getElementById("social-links"),
    projectsGrid: document.getElementById("projects-grid"),
    experienceList: document.getElementById("experience-list"),
    skillsGrid: document.getElementById("skills-grid"),
    educationList: document.getElementById("education-list"),
    footerName: document.getElementById("footer-name"),
    currentYear: document.getElementById("current-year"),
    filtersWrap: document.querySelector(".filters"),
    modal: document.getElementById("project-modal"),
    modalClose: document.getElementById("modal-close"),
    modalMedia: document.getElementById("modal-media"),
    galleryPrev: document.getElementById("gallery-prev"),
    galleryNext: document.getElementById("gallery-next"),
    galleryCounter: document.getElementById("gallery-counter"),
    galleryCaption: document.getElementById("gallery-caption"),
    galleryThumbs: document.getElementById("gallery-thumbs"),
    modalTags: document.getElementById("modal-tags"),
    modalTitle: document.getElementById("modal-title"),
    modalRole: document.getElementById("modal-role"),
    modalYear: document.getElementById("modal-year"),
    modalOverview: document.getElementById("modal-overview"),
    modalHighlights: document.getElementById("modal-highlights"),
    modalTools: document.getElementById("modal-tools"),
    modalExternal: document.getElementById("modal-external"),
    lightbox: document.getElementById("lightbox"),
    lightboxStage: document.getElementById("lightbox-stage"),
    lightboxContent: document.getElementById("lightbox-content"),
    lightboxCounter: document.getElementById("lightbox-counter"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    lightboxPrev: document.getElementById("lightbox-prev"),
    lightboxNext: document.getElementById("lightbox-next"),
    lightboxZoom: document.getElementById("lightbox-zoom"),
    lightboxClose: document.getElementById("lightbox-close"),
  };

  function isValidLang(value) {
    return value === "es" || value === "en";
  }

  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Silencioso en modos privados con restricciones de almacenamiento
    }
  }

  function getTranslation(lang, keyPath) {
    return keyPath.split(".").reduce((acc, key) => acc?.[key], TRANSLATIONS[lang]);
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function getCategoryLabel(category) {
    return TRANSLATIONS[currentLang].filters[category] || category;
  }

  function getLocalizedCaption(caption) {
    if (!caption) return "";
    if (typeof caption === "string") return caption;
    return caption[currentLang] || caption.es || caption.en || "";
  }

  function getProjectGallery(project) {
    if (Array.isArray(project.gallery) && project.gallery.length > 0) {
      return project.gallery;
    }
    const items = [];
    if (project.video) {
      items.push({ type: "video", src: project.video, poster: project.image || "" });
    } else if (project.image) {
      items.push({ type: "image", src: project.image });
    }
    return items.length > 0 ? items : [{ type: "image", src: "" }];
  }

  function pauseMediaIn(container) {
    if (!container) return;
    container.querySelectorAll("video").forEach((video) => {
      video.pause();
    });
  }

  function preloadNeighborImages(gallery, index) {
    if (gallery.length <= 1) return;
    [index - 1, index + 1].forEach((rawIdx) => {
      const idx = ((rawIdx % gallery.length) + gallery.length) % gallery.length;
      const item = gallery[idx];
      if (item && item.type !== "video" && item.src) {
        const pre = new Image();
        pre.src = item.src;
      }
    });
  }

  function setLightboxZoom(zoomed) {
    lightboxZoomed = Boolean(zoomed);
    if (!dom.lightbox) return;
    dom.lightbox.classList.toggle("is-zoomed", lightboxZoomed);
    if (dom.lightboxZoom) {
      dom.lightboxZoom.setAttribute("aria-pressed", String(lightboxZoomed));
      dom.lightboxZoom.setAttribute(
        "aria-label",
        lightboxZoomed
          ? currentLang === "es" ? "Alejar imagen" : "Zoom out"
          : currentLang === "es" ? "Acercar imagen" : "Zoom in"
      );
    }
    if (dom.lightboxStage) {
      dom.lightboxStage.scrollTop = 0;
      dom.lightboxStage.scrollLeft = 0;
    }
  }

  function buildCardMedia(container, project) {
    container.textContent = "";
    container.classList.remove("is-fallback");

    const localized = project[currentLang];
    const fallback = createEl("div", "media-fallback");
    fallback.append(
      createEl("span", "fallback-kicker", project.categories.map(getCategoryLabel).join(" · ")),
      createEl("span", "fallback-title", localized.title)
    );

    if (!project.image) {
      container.classList.add("is-fallback");
      container.append(fallback);
      return;
    }

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = localized.title;
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => {
      container.classList.add("is-fallback");
    });

    container.append(img, fallback);
  }

  function createExpandButton(onClick) {
    const btn = createEl("button", "media-expand-btn");
    btn.type = "button";
    const label = currentLang === "es" ? "Ampliar" : "Expand";
    btn.setAttribute("aria-label", currentLang === "es" ? "Abrir en pantalla completa" : "Open fullscreen");
    btn.innerHTML = `<span aria-hidden="true">⤢</span><span>${label}</span>`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      onClick();
    });
    return btn;
  }

  function renderGallerySlide(project, gallery) {
    if (!dom.modalMedia) return;
    pauseMediaIn(dom.modalMedia);

    activeSlideIndex = ((activeSlideIndex % gallery.length) + gallery.length) % gallery.length;
    const item = gallery[activeSlideIndex];
    const caption = getLocalizedCaption(item.caption);
    const localized = project[currentLang];

    dom.modalMedia.textContent = "";
    dom.modalMedia.classList.remove("is-fallback");

    const fallback = createEl("div", "media-fallback");
    fallback.append(
      createEl(
        "span",
        "fallback-kicker",
        item.type === "video" ? "VIDEO" : project.categories.map(getCategoryLabel).join(" · ")
      ),
      createEl("span", "fallback-title", caption || localized.title)
    );

    if (!item.src) {
      dom.modalMedia.classList.add("is-fallback");
      dom.modalMedia.append(fallback);
    } else if (item.type === "video") {
      const video = document.createElement("video");
      video.src = item.src;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      if (item.poster) video.poster = item.poster;
      video.addEventListener("error", () => {
        dom.modalMedia.classList.add("is-fallback");
      });
      dom.modalMedia.append(video, fallback);
      if (dom.lightbox) {
        dom.modalMedia.append(createExpandButton(() => openLightbox(video.currentTime || 0)));
      }
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = caption || localized.title;
      img.decoding = "async";
      img.draggable = false;
      img.addEventListener("error", () => {
        dom.modalMedia.classList.add("is-fallback");
      });
      img.addEventListener("click", () => {
        if (modalDidSwipe) return;
        openLightbox(0);
      });
      dom.modalMedia.append(img, fallback);
      if (dom.lightbox) {
        dom.modalMedia.append(createExpandButton(() => openLightbox(0)));
      }
    }

    const hasMultiple = gallery.length > 1;
    if (dom.galleryPrev) dom.galleryPrev.hidden = !hasMultiple;
    if (dom.galleryNext) dom.galleryNext.hidden = !hasMultiple;
    if (dom.galleryCounter) {
      dom.galleryCounter.hidden = !hasMultiple;
      if (hasMultiple) {
        dom.galleryCounter.textContent = `${activeSlideIndex + 1} / ${gallery.length}`;
      }
    }

    if (dom.galleryCaption) {
      if (caption) {
        dom.galleryCaption.textContent = caption;
        dom.galleryCaption.hidden = false;
      } else {
        dom.galleryCaption.textContent = "";
        dom.galleryCaption.hidden = true;
      }
    }

    if (dom.galleryThumbs) {
      const thumbButtons = dom.galleryThumbs.querySelectorAll(".gallery-thumb");
      thumbButtons.forEach((btn, idx) => {
        const isCurrent = idx === activeSlideIndex;
        btn.setAttribute("aria-current", String(isCurrent));
        if (isCurrent) {
          btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        }
      });
    }
  }

  function renderLightboxSlide(project, gallery, direction = 0, startTime = 0) {
    if (!dom.lightbox || !dom.lightboxContent) return;
    pauseMediaIn(dom.lightboxContent);
    setLightboxZoom(false);

    activeSlideIndex = ((activeSlideIndex % gallery.length) + gallery.length) % gallery.length;
    const item = gallery[activeSlideIndex];
    const caption = getLocalizedCaption(item.caption);
    const localized = project[currentLang];

    dom.lightboxContent.textContent = "";
    dom.lightboxContent.style.transition = "";
    dom.lightboxContent.style.transform = "";
    dom.lightboxContent.style.opacity = "";
    dom.lightboxContent.classList.remove("slide-from-left", "slide-from-right");

    if (direction !== 0) {
      void dom.lightboxContent.offsetWidth;
      dom.lightboxContent.classList.add(direction > 0 ? "slide-from-right" : "slide-from-left");
    }

    if (item.type === "video") {
      if (dom.lightboxZoom) dom.lightboxZoom.hidden = true;
      const video = document.createElement("video");
      video.src = item.src;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      if (item.poster) video.poster = item.poster;
      if (startTime > 0) {
        video.addEventListener(
          "loadedmetadata",
          () => {
            video.currentTime = startTime;
          },
          { once: true }
        );
      }
      dom.lightboxContent.append(video);
    } else {
      if (dom.lightboxZoom) dom.lightboxZoom.hidden = false;
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = caption || localized.title;
      img.loading = "eager";
      img.decoding = "async";
      img.draggable = false;
      img.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        setLightboxZoom(!lightboxZoomed);
      });
      img.addEventListener("click", (e) => {
        if (lbDidSwipe) return;
        if (lightboxZoomed) {
          e.stopPropagation();
          setLightboxZoom(false);
        }
      });
      dom.lightboxContent.append(img);
    }

    const hasMultiple = gallery.length > 1;
    if (dom.lightboxPrev) dom.lightboxPrev.hidden = !hasMultiple;
    if (dom.lightboxNext) dom.lightboxNext.hidden = !hasMultiple;
    if (dom.lightboxCounter) {
      dom.lightboxCounter.hidden = !hasMultiple;
      dom.lightboxCounter.textContent = `${activeSlideIndex + 1} / ${gallery.length}`;
    }

    if (dom.lightboxCaption) {
      if (caption) {
        dom.lightboxCaption.textContent = caption;
        dom.lightboxCaption.hidden = false;
      } else {
        dom.lightboxCaption.textContent = "";
        dom.lightboxCaption.hidden = true;
      }
    }

    preloadNeighborImages(gallery, activeSlideIndex);
  }

  function openLightbox(startTime = 0) {
    if (!dom.lightbox || !activeProjectId) return;
    const project = PROJECTS.find((p) => p.id === activeProjectId);
    if (!project) return;
    const gallery = getProjectGallery(project);
    if (!gallery[activeSlideIndex]?.src) return;

    pauseMediaIn(dom.modalMedia);
    renderLightboxSlide(project, gallery, 0, startTime);
    if (!dom.lightbox.open) dom.lightbox.showModal();
  }

  function closeLightbox() {
    if (dom.lightbox?.open) dom.lightbox.close();
  }

  function stepGallery(delta) {
    if (!activeProjectId) return;
    const project = PROJECTS.find((p) => p.id === activeProjectId);
    if (!project) return;
    const gallery = getProjectGallery(project);
    if (gallery.length <= 1) return;
    activeSlideIndex += delta;
    if (dom.lightbox?.open) {
      renderLightboxSlide(project, gallery, delta);
    } else {
      renderGallerySlide(project, gallery);
    }
  }

  function attachSwipe(areaEl, getMoveEl, options) {
    if (!areaEl) return;
    let active = false;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let dx = 0;

    function resetDrag() {
      const moveEl = getMoveEl();
      if (moveEl) {
        moveEl.style.transition = "transform 180ms ease, opacity 180ms ease";
        moveEl.style.transform = "";
        moveEl.style.opacity = "";
      }
      active = false;
      dragging = false;
      dx = 0;
    }

    areaEl.addEventListener("pointerdown", (e) => {
      if (options.isDisabled?.()) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.target.closest("button, a")) return;

      const video = e.target.closest("video");
      if (video) {
        if (e.pointerType === "mouse") return;
        const rect = video.getBoundingClientRect();
        if (e.clientY > rect.bottom - 64) return;
      }

      active = true;
      dragging = false;
      startX = e.clientX;
      startY = e.clientY;
      dx = 0;
      options.setSwiped?.(false);
    });

    window.addEventListener("pointermove", (e) => {
      if (!active) return;
      const curX = e.clientX - startX;
      const curY = e.clientY - startY;

      if (!dragging) {
        if (Math.abs(curX) < 12) return;
        if (Math.abs(curY) > Math.abs(curX) * 1.15) {
          active = false;
          return;
        }
        dragging = true;
        options.setSwiped?.(true);
      }

      dx = curX;
      const moveEl = getMoveEl();
      if (moveEl) {
        moveEl.style.transition = "none";
        moveEl.style.transform = `translateX(${dx * 0.8}px)`;
        moveEl.style.opacity = String(Math.max(0.45, 1 - Math.abs(dx) / 520));
      }
    });

    function finishPointer() {
      if (!active) return;
      const finalDx = dx;
      const wasDragging = dragging;
      resetDrag();

      if (wasDragging) {
        if (Math.abs(finalDx) >= 55) {
          stepGallery(finalDx < 0 ? 1 : -1);
        }
        window.setTimeout(() => options.setSwiped?.(false), 60);
      }
    }

    window.addEventListener("pointerup", finishPointer);
    window.addEventListener("pointercancel", finishPointer);
  }

  function renderGalleryThumbs(project, gallery) {
    if (!dom.galleryThumbs) return;
    dom.galleryThumbs.textContent = "";
    if (gallery.length <= 1) {
      dom.galleryThumbs.hidden = true;
      return;
    }

    dom.galleryThumbs.hidden = false;
    gallery.forEach((item, index) => {
      const thumbBtn = createEl("button", "gallery-thumb");
      thumbBtn.type = "button";
      thumbBtn.setAttribute("aria-current", String(index === activeSlideIndex));
      thumbBtn.setAttribute(
        "aria-label",
        getLocalizedCaption(item.caption) || `${project[currentLang].title} ${index + 1}`
      );

      const previewSrc = item.thumb || (item.type === "video" ? item.poster : item.src);
      const fallbackText =
        item.type === "video" ? "VID" : String(index + 1).padStart(2, "0");
      const fallbackEl = createEl("span", "thumb-fallback", fallbackText);

      if (previewSrc) {
        const img = document.createElement("img");
        img.src = previewSrc;
        img.alt = "";
        img.loading = "lazy";
        img.decoding = "async";
        img.addEventListener("error", () => {
          thumbBtn.classList.add("is-fallback");
        });
        thumbBtn.append(img, fallbackEl);
      } else {
        thumbBtn.classList.add("is-fallback");
        thumbBtn.append(fallbackEl);
      }

      if (item.type === "video") {
        thumbBtn.append(createEl("span", "thumb-play", "▶"));
      }

      thumbBtn.addEventListener("click", () => {
        activeSlideIndex = index;
        renderGallerySlide(project, gallery);
      });

      dom.galleryThumbs.append(thumbBtn);
    });
  }

  function applyStaticConfig() {
    if (dom.heroName) dom.heroName.textContent = SITE_CONFIG.fullName;
    if (dom.footerName) dom.footerName.textContent = SITE_CONFIG.fullName;
    if (dom.heroEmail) {
      dom.heroEmail.textContent = SITE_CONFIG.email;
      dom.heroEmail.href = `mailto:${SITE_CONFIG.email}`;
    }
    if (dom.contactEmailDisplay) {
      dom.contactEmailDisplay.textContent = SITE_CONFIG.email;
      dom.contactEmailDisplay.href = `mailto:${SITE_CONFIG.email}`;
    }
    if (dom.contactMailtoBtn) dom.contactMailtoBtn.href = `mailto:${SITE_CONFIG.email}`;
    if (dom.currentYear) dom.currentYear.textContent = String(new Date().getFullYear());

    if (dom.portfolioPdfLink) {
      if (SITE_CONFIG.showPortfolioPdf && SITE_CONFIG.docs.portfolioPdf) {
        dom.portfolioPdfLink.href = SITE_CONFIG.docs.portfolioPdf;
        dom.portfolioPdfLink.hidden = false;
      } else {
        dom.portfolioPdfLink.hidden = true;
      }
    }

    if (dom.socialLinks) {
      const socialLabels = {
        linkedin: "LinkedIn",
        behance: "Behance",
        github: "GitHub",
      };
      dom.socialLinks.textContent = "";
      Object.entries(SITE_CONFIG.social).forEach(([network, url]) => {
        if (!url) return;
        const link = createEl("a", "", `${socialLabels[network] || network} ↗`);
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        dom.socialLinks.append(link);
      });
    }
  }

  function renderProjects() {
    if (!dom.projectsGrid) return;
    dom.projectsGrid.textContent = "";
    const filtered =
      currentFilter === "all"
        ? PROJECTS
        : PROJECTS.filter((project) => project.categories.includes(currentFilter));

    filtered.forEach((project) => {
      const data = project[currentLang];
      const card = createEl("article", "project-card");

      const media = createEl("div", "card-media");
      buildCardMedia(media, project);

      const body = createEl("div", "card-body");

      const tags = createEl("div", "card-tags");
      project.categories.forEach((category) => {
        tags.append(createEl("span", "tag", getCategoryLabel(category)));
      });

      const title = createEl("h3", "card-title", data.title);
      const role = createEl("p", "card-role", data.role);
      const summary = createEl("p", "card-summary", data.summary);

      const footer = createEl("div", "card-footer");
      const year = createEl("span", "card-year", project.year);
      const openBtn = createEl("button", "card-action", TRANSLATIONS[currentLang].card.viewCase);
      openBtn.type = "button";
      openBtn.addEventListener("click", () => openProjectModal(project.id));

      footer.append(year, openBtn);
      body.append(tags, title, role, summary, footer);
      card.append(media, body);
      dom.projectsGrid.append(card);
    });
  }

  function renderExperience() {
    if (!dom.experienceList) return;
    dom.experienceList.textContent = "";
    EXPERIENCE.forEach((entry) => {
      const localized = entry[currentLang];
      const item = createEl("li", "timeline-item");

      const aside = createEl("div");
      aside.append(
        createEl("div", "timeline-period", entry.period[currentLang]),
        createEl("div", "timeline-location", entry.location[currentLang])
      );

      const content = createEl("div", "timeline-content");
      content.append(
        createEl("h3", "", localized.role),
        createEl("p", "timeline-org", localized.organization)
      );

      const list = createEl("ul", "detail-list");
      localized.bullets.forEach((text) => list.append(createEl("li", "", text)));
      content.append(list);

      item.append(aside, content);
      dom.experienceList.append(item);
    });
  }

  function renderSkills() {
    if (!dom.skillsGrid) return;
    dom.skillsGrid.textContent = "";
    SKILL_GROUPS.forEach((group) => {
      const card = createEl("article", "skill-card");
      card.append(createEl("h3", "", group[currentLang].title));

      const list = createEl("ul", "tool-pills");
      group.tools.forEach((tool) => list.append(createEl("li", "", tool)));
      card.append(list);

      dom.skillsGrid.append(card);
    });
  }

  function renderEducation() {
    if (!dom.educationList) return;
    dom.educationList.textContent = "";
    EDUCATION.forEach((item) => {
      const localized = item[currentLang];
      const card = createEl("article", "education-card");

      const top = createEl("div", "education-top");
      top.append(
        createEl("h3", "", localized.degree),
        createEl("span", "education-period", item.period[currentLang])
      );

      card.append(
        top,
        createEl("p", "education-school", localized.school),
        createEl("p", "education-meta", localized.details)
      );
      dom.educationList.append(card);
    });
  }

  function populateModal(project) {
    const data = project[currentLang];
    const gallery = getProjectGallery(project);

    renderGalleryThumbs(project, gallery);
    renderGallerySlide(project, gallery);

    if (dom.modalTags) {
      dom.modalTags.textContent = "";
      project.categories.forEach((category) => {
        dom.modalTags.append(createEl("span", "tag", getCategoryLabel(category)));
      });
    }

    if (dom.modalTitle) dom.modalTitle.textContent = data.title;
    if (dom.modalRole) dom.modalRole.textContent = data.role;
    if (dom.modalYear) dom.modalYear.textContent = project.year;
    if (dom.modalOverview) dom.modalOverview.textContent = data.overview;

    if (dom.modalHighlights) {
      dom.modalHighlights.textContent = "";
      data.highlights.forEach((point) => {
        dom.modalHighlights.append(createEl("li", "", point));
      });
    }

    if (dom.modalTools) {
      dom.modalTools.textContent = "";
      project.tools.forEach((tool) => {
        dom.modalTools.append(createEl("li", "", tool));
      });
    }

    if (dom.modalExternal) {
      if (project.externalUrl) {
        dom.modalExternal.href = project.externalUrl;
        dom.modalExternal.hidden = false;
      } else {
        dom.modalExternal.hidden = true;
      }
    }
  }

  function openProjectModal(projectId) {
    if (!dom.modal) return;
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;
    activeProjectId = projectId;
    activeSlideIndex = 0;
    populateModal(project);
    dom.modal.showModal();
    document.body.classList.add("modal-open");
  }

  function closeProjectModal() {
    if (dom.modal?.open) dom.modal.close();
  }

  function setLanguage(lang) {
    if (!isValidLang(lang)) return;
    currentLang = lang;
    safeStorageSet("portfolioLang", lang);

    const t = TRANSLATIONS[lang];
    dom.html.lang = lang;
    document.title = t.meta.title;

    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute("content", t.meta.description);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const value = getTranslation(lang, el.dataset.i18n);
      if (value) el.textContent = value;
    });

    if (dom.heroLocation) dom.heroLocation.textContent = SITE_CONFIG.location[lang];
    if (dom.cvLink) dom.cvLink.href = lang === "es" ? SITE_CONFIG.docs.cvEs : SITE_CONFIG.docs.cvEn;

    dom.siteNav?.setAttribute("aria-label", t.aria.mainNav);
    dom.filtersWrap?.setAttribute("aria-label", t.aria.filters);
    dom.themeToggle?.setAttribute("aria-label", t.aria.toggleTheme);
    dom.modalClose?.setAttribute("aria-label", t.modal.close);

    const prevLabel = lang === "es" ? "Archivo anterior" : "Previous item";
    const nextLabel = lang === "es" ? "Siguiente archivo" : "Next item";
    dom.galleryPrev?.setAttribute("aria-label", prevLabel);
    dom.galleryNext?.setAttribute("aria-label", nextLabel);
    dom.lightboxPrev?.setAttribute("aria-label", prevLabel);
    dom.lightboxNext?.setAttribute("aria-label", nextLabel);
    dom.lightboxClose?.setAttribute(
      "aria-label",
      lang === "es" ? "Cerrar vista ampliada" : "Close fullscreen view"
    );
    dom.lightbox?.setAttribute(
      "aria-label",
      lang === "es" ? "Vista ampliada" : "Fullscreen view"
    );

    if (dom.menuToggle && dom.siteNav) {
      dom.menuToggle.setAttribute(
        "aria-label",
        dom.siteNav.classList.contains("is-open") ? t.aria.closeMenu : t.aria.openMenu
      );
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    setTheme(dom.html.getAttribute("data-theme") || "light");

    renderProjects();
    renderExperience();
    renderSkills();
    renderEducation();

    if (activeProjectId && dom.modal?.open) {
      const currentProject = PROJECTS.find((p) => p.id === activeProjectId);
      if (currentProject) populateModal(currentProject);
    }
  }

  function setTheme(theme) {
    const valid = theme === "dark" ? "dark" : "light";
    dom.html.setAttribute("data-theme", valid);
    if (dom.themeToggle) {
      dom.themeToggle.setAttribute("aria-pressed", String(valid === "dark"));
      dom.themeToggle.setAttribute(
        "title",
        valid === "dark"
          ? currentLang === "es" ? "Cambiar a modo claro" : "Switch to light mode"
          : currentLang === "es" ? "Cambiar a modo oscuro" : "Switch to dark mode"
      );
    }
    safeStorageSet("portfolioTheme", valid);
  }

  function initTheme() {
    const stored = safeStorageGet("portfolioTheme");
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
      return;
    }
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
  }

  function copyEmail() {
    const email = SITE_CONFIG.email;
    const labelCopied = TRANSLATIONS[currentLang].contact.emailCopied;

    const showFeedback = () => {
      if (!dom.copyEmailBtn) return;
      dom.copyEmailBtn.textContent = labelCopied;
      window.setTimeout(() => {
        dom.copyEmailBtn.textContent = TRANSLATIONS[currentLang].contact.copyEmail;
      }, 2000);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(showFeedback)
        .catch(() => fallbackCopy(email, showFeedback));
      return;
    }
    fallbackCopy(email, showFeedback);
  }

  function fallbackCopy(text, onDone) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.append(temp);
    temp.select();
    try {
      document.execCommand("copy");
      onDone();
    } finally {
      temp.remove();
    }
  }

  function initScrollSpy() {
    if (!("IntersectionObserver" in window) || !dom.siteNav) return;
    const navLinks = Array.from(dom.siteNav.querySelectorAll('a[href^="#"]'));
    const sections = navLinks
      .map((link) => document.querySelector(link.getAttribute("href")))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* Eventos */
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      document.querySelectorAll(".filter-btn").forEach((other) => {
        other.setAttribute("aria-pressed", String(other === btn));
      });
      renderProjects();
    });
  });

  if (dom.themeToggle) {
    dom.themeToggle.addEventListener("click", () => {
      const current = dom.html.getAttribute("data-theme") || "dark";
      setTheme(current === "dark" ? "light" : "dark");
    });
  } else {
    console.warn('No se encontró el botón con id="theme-toggle" en index.html');
  }

  dom.menuToggle?.addEventListener("click", () => {
    if (!dom.siteNav) return;
    const isOpen = dom.siteNav.classList.toggle("is-open");
    dom.menuToggle.setAttribute("aria-expanded", String(isOpen));
    dom.menuToggle.setAttribute(
      "aria-label",
      isOpen ? TRANSLATIONS[currentLang].aria.closeMenu : TRANSLATIONS[currentLang].aria.openMenu
    );
  });

  dom.siteNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      dom.siteNav.classList.remove("is-open");
      dom.menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  dom.printCvBtn?.addEventListener("click", () => window.print());
  dom.copyEmailBtn?.addEventListener("click", copyEmail);

  dom.galleryPrev?.addEventListener("click", () => stepGallery(-1));
  dom.galleryNext?.addEventListener("click", () => stepGallery(1));

  dom.lightboxPrev?.addEventListener("click", (e) => {
    e.stopPropagation();
    stepGallery(-1);
  });
  dom.lightboxNext?.addEventListener("click", (e) => {
    e.stopPropagation();
    stepGallery(1);
  });
  dom.lightboxZoom?.addEventListener("click", (e) => {
    e.stopPropagation();
    setLightboxZoom(!lightboxZoomed);
  });
  dom.lightboxClose?.addEventListener("click", closeLightbox);

  dom.lightbox?.addEventListener("click", (e) => {
    if (lbDidSwipe) return;
    if (
      e.target === dom.lightbox ||
      e.target === dom.lightboxStage ||
      e.target === dom.lightboxContent
    ) {
      closeLightbox();
    }
  });

  dom.lightbox?.addEventListener("close", () => {
    pauseMediaIn(dom.lightboxContent);
    if (dom.lightboxContent) dom.lightboxContent.textContent = "";
    setLightboxZoom(false);
    if (activeProjectId && dom.modal?.open) {
      const project = PROJECTS.find((p) => p.id === activeProjectId);
      if (project) renderGallerySlide(project, getProjectGallery(project));
    }
  });

  attachSwipe(dom.modalMedia, () => dom.modalMedia?.querySelector("img, video"), {
    isDisabled: () => !dom.modal?.open || Boolean(dom.lightbox?.open),
    setSwiped: (val) => {
      modalDidSwipe = val;
    },
  });

  attachSwipe(dom.lightboxStage, () => dom.lightboxContent, {
    isDisabled: () => !dom.lightbox?.open || lightboxZoomed,
    setSwiped: (val) => {
      lbDidSwipe = val;
    },
  });

  document.addEventListener("keydown", (event) => {
    if (!activeProjectId) return;
    if (!dom.lightbox?.open && !dom.modal?.open) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepGallery(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepGallery(1);
    }
  });

  dom.modalClose?.addEventListener("click", closeProjectModal);
  dom.modal?.addEventListener("click", (event) => {
    if (event.target === dom.modal) closeProjectModal();
  });
  dom.modal?.addEventListener("close", () => {
    if (dom.lightbox?.open) dom.lightbox.close();
    pauseMediaIn(dom.modalMedia);
    document.body.classList.remove("modal-open");
    if (dom.modalMedia) dom.modalMedia.textContent = "";
    if (dom.galleryThumbs) dom.galleryThumbs.textContent = "";
    activeProjectId = null;
    activeSlideIndex = 0;
  });

  /* Inicio */
  applyStaticConfig();
  initTheme();
  setLanguage(currentLang);
  initScrollSpy();
})();
// CIV_L3: Sistemas Estructurales Metálicos — Apple Neomorphic Controller
// Giant central image stage, 4-Model Steel 3D Lab, Weld/Thermal/Joint Dial Calculator, Study Hub & Quiz

document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY_THEME = 'se_theme';
  const STORAGE_KEY_CHK = 'se_checklist_state';

  const state = {
    currentSlide: 0,
    totalSlides: PRESENTATION.totalSlides,
    currentView: 'slides',
    galleryMode: false,
    galleryChapter: 'all',
    filmstripCollapsed: false,
    studySubview: 'flashcards',
    checklistPhase: 'all',
    theme: localStorage.getItem(STORAGE_KEY_THEME) || 'light',
    // Lightbox
    zoomLevel: 1, panX: 0, panY: 0, isPanning: false, panStartX: 0, panStartY: 0,
    // Calculator
    calcMode: 'weld',
    weldM: 145,
    weldH: 250,
    weldE: 7.1,
    thermL: 36,
    thermDT: 40,
    jntDir: 'paralela',
    jntCol: 'doble',
    jntBeam: 'doble',
    // Quiz
    quizIndex: 0, quizScore: 0, quizAnswers: {},
    // 3D
    viewer3DInstance: null, pending3DModel: null
  };

  document.documentElement.setAttribute('data-theme', state.theme);

  const viewBtns = document.querySelectorAll('.view-mode-btn');
  const viewPanes = document.querySelectorAll('.view-pane');
  const brandHomeBtn = document.getElementById('brandHomeBtn');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');

  const slidesShowcase = document.getElementById('slidesShowcase');
  const slidesGallery = document.getElementById('slidesGallery');
  const specimenFrame = document.getElementById('specimenFrame');
  const mainSlideImg = document.getElementById('mainSlideImg');
  const slideCounterBadge = document.getElementById('slideCounterBadge');
  const slideChapterLabel = document.getElementById('slideChapterLabel');
  const slideNormTag = document.getElementById('slideNormTag');
  const slideTitleDisplay = document.getElementById('slideTitleDisplay');
  const slideSubtitleDisplay = document.getElementById('slideSubtitleDisplay');
  const slideMetricsGrid = document.getElementById('slideMetricsGrid');
  const slideHighlightsList = document.getElementById('slideHighlightsList');
  const slideCompactSpecs = document.getElementById('slideCompactSpecs');
  const slideHintCaption = document.getElementById('slideHintCaption');
  const slideDetailDrawer = document.getElementById('slideDetailDrawer');
  const slideDetailText = document.getElementById('slideDetailText');
  const toggleDetailBtn = document.getElementById('toggleDetailBtn');
  const closeDetailBtn = document.getElementById('closeDetailBtn');
  const slideContextActionBtn = document.getElementById('slideContextActionBtn');
  const slideContextActionLabel = document.getElementById('slideContextActionLabel');
  const prevSlideBtn = document.getElementById('prevSlideBtn');
  const nextSlideBtn = document.getElementById('nextSlideBtn');
  const zoomInBtn = document.getElementById('zoomInBtn');
  const toggleGalleryModeBtn = document.getElementById('toggleGalleryModeBtn');
  const backToShowcaseBtn = document.getElementById('backToShowcaseBtn');
  const toggleFilmstripBtn = document.getElementById('toggleFilmstripBtn');
  const filmstripDrawer = document.getElementById('filmstripDrawer');
  const filmstripContainer = document.getElementById('filmstripContainer');
  const chapterPillsContainer = document.getElementById('chapterPillsContainer');
  const galleryGridContainer = document.getElementById('galleryGridContainer');
  const galleryFilterTrack = document.getElementById('galleryFilterTrack');

  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxViewport = lightboxModal ? lightboxModal.querySelector('.lightbox-viewport') : null;
  const closeLightboxBtn = document.getElementById('closeLightboxBtn');
  const lightboxZoomRange = document.getElementById('lightboxZoomRange');
  const lightboxZoomVal = document.getElementById('lightboxZoomVal');
  const resetLightboxZoomBtn = document.getElementById('resetLightboxZoomBtn');

  const quizModal = document.getElementById('quizModal');
  const openTestBtn = document.getElementById('openTestBtn');
  const closeQuizBtn = document.getElementById('closeQuizBtn');
  const quizQuestionText = document.getElementById('quizQuestionText');
  const quizOptionsContainer = document.getElementById('quizOptionsContainer');
  const quizExplanationBox = document.getElementById('quizExplanationBox');
  const quizExplanationText = document.getElementById('quizExplanationText');
  const quizSlideLinkBtn = document.getElementById('quizSlideLinkBtn');
  const quizCurrentNum = document.getElementById('quizCurrentNum');
  const quizTotalNum = document.getElementById('quizTotalNum');
  const quizProgressBar = document.getElementById('quizProgressBar');
  const quizNextBtn = document.getElementById('quizNextBtn');
  const quizResultsBox = document.getElementById('quizResultsBox');
  const quizFinalPct = document.getElementById('quizFinalPct');
  const quizFinalScore = document.getElementById('quizFinalScore');
  const quizScoreMsg = document.getElementById('quizScoreMsg');
  const restartQuizBtn = document.getElementById('restartQuizBtn');

  function syncSliderFill(slider) {
    if (!slider) return;
    const min = parseFloat(slider.min) || 0;
    const max = parseFloat(slider.max) || 100;
    const val = parseFloat(slider.value) || 0;
    const pct = Math.min(Math.max(((val - min) / (max - min)) * 100, 0), 100);
    slider.style.setProperty('--slider-pct', `${pct.toFixed(1)}%`);
  }

  document.querySelectorAll('.neo-slider').forEach(s => {
    syncSliderFill(s);
    s.addEventListener('input', () => syncSliderFill(s));
  });

  // 1. Navigation & Theme
  function switchView(viewName, options = {}) {
    state.currentView = viewName;
    viewBtns.forEach(b => b.classList.toggle('is-active', b.dataset.view === viewName));
    viewPanes.forEach(p => p.classList.toggle('is-visible', p.id === `view-${viewName}`));
    if (viewName === 'study' && options.subview) switchStudySubview(options.subview);
    if (viewName === 'viewer3d') {
      if (options.model) state.pending3DModel = options.model;
      if (!state.viewer3DInstance) {
        setTimeout(() => {
          state.viewer3DInstance = new GroundingViewer3D('webgl-canvas-container');
          if (state.pending3DModel) {
            state.viewer3DInstance.loadModel(state.pending3DModel);
            state.pending3DModel = null;
          }
        }, 60);
      } else {
        setTimeout(() => {
          state.viewer3DInstance.onWindowResize();
          if (state.pending3DModel) {
            state.viewer3DInstance.loadModel(state.pending3DModel);
            state.pending3DModel = null;
          }
        }, 30);
      }
    }
  }

  viewBtns.forEach(b => b.addEventListener('click', () => switchView(b.dataset.view)));
  if (brandHomeBtn) brandHomeBtn.addEventListener('click', () => { setGalleryMode(false); switchView('slides'); });

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', state.theme);
      localStorage.setItem(STORAGE_KEY_THEME, state.theme);
      if (state.viewer3DInstance) state.viewer3DInstance.setTheme(state.theme);
    });
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else if (document.exitFullscreen) document.exitFullscreen();
  }
  if (fullscreenBtn) fullscreenBtn.addEventListener('click', toggleFullscreen);

  // 2. Giant Specimen Showcase & Preload
  PRESENTATION.slides.forEach(s => { const im = new Image(); im.src = s.image; });

  function fitSpecimenImage() {
    if (!mainSlideImg || !specimenFrame) return;
    mainSlideImg.style.width = '100%';
    mainSlideImg.style.height = '100%';
  }

  if (mainSlideImg) {
    mainSlideImg.addEventListener('load', () => { fitSpecimenImage(); mainSlideImg.classList.remove('is-switching'); });
    mainSlideImg.addEventListener('dblclick', () => openLightbox());
  }

  function initChapterRail() {
    if (!chapterPillsContainer) return;
    chapterPillsContainer.innerHTML = '';
    PRESENTATION.chapters.forEach(ch => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chapter-dot-btn';
      btn.dataset.chapterId = ch.id;
      btn.innerHTML = `<span class="chapter-dot"></span><span>${ch.shortName}</span>`;
      btn.addEventListener('click', () => goToSlide(ch.slideStart - 1));
      chapterPillsContainer.appendChild(btn);
    });
  }

  function initFilmstrip() {
    if (!filmstripContainer) return;
    filmstripContainer.innerHTML = '';
    PRESENTATION.slides.forEach((slide, idx) => {
      const thumb = document.createElement('button');
      thumb.type = 'button';
      thumb.className = 'thumb-plate';
      thumb.title = `${String(slide.id).padStart(2, '0')} · ${slide.title}`;
      thumb.innerHTML = `<img src="${slide.image}" alt="${slide.title}" /><span class="thumb-num">${String(slide.id).padStart(2, '0')}</span>`;
      thumb.addEventListener('click', () => goToSlide(idx));
      filmstripContainer.appendChild(thumb);
    });
    filmstripContainer.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); filmstripContainer.scrollLeft += e.deltaY; }
    }, { passive: false });
  }

  function renderSlide(index) {
    if (index < 0 || index >= state.totalSlides) return;
    state.currentSlide = index;
    const slide = PRESENTATION.slides[index];

    if (slideDetailDrawer) slideDetailDrawer.hidden = true;
    if (toggleDetailBtn) toggleDetailBtn.classList.remove('is-pressed');

    if (mainSlideImg) {
      mainSlideImg.classList.add('is-switching');
      mainSlideImg.alt = slide.title;
      if (mainSlideImg.getAttribute('src') === slide.image && mainSlideImg.complete && mainSlideImg.naturalWidth > 0) {
        fitSpecimenImage();
        requestAnimationFrame(() => mainSlideImg.classList.remove('is-switching'));
      } else {
        mainSlideImg.src = slide.image;
        if (mainSlideImg.complete && mainSlideImg.naturalWidth > 0) {
          fitSpecimenImage();
          requestAnimationFrame(() => mainSlideImg.classList.remove('is-switching'));
        }
      }
    }

    const numStr = String(slide.id).padStart(2, '0');
    if (slideCounterBadge) slideCounterBadge.textContent = `${numStr} / ${state.totalSlides}`;
    if (slideChapterLabel) slideChapterLabel.textContent = slide.chapterName;
    if (slideNormTag) slideNormTag.textContent = slide.normative;
    if (slideTitleDisplay) slideTitleDisplay.textContent = slide.title;
    if (slideSubtitleDisplay) slideSubtitleDisplay.textContent = slide.subtitle;
    if (slideDetailText) slideDetailText.textContent = slide.summary;
    if (slideHintCaption) slideHintCaption.textContent = slide.subtitle;

    if (slideCompactSpecs) {
      slideCompactSpecs.innerHTML = slide.metrics.map((m, i) => `
        <span class="compact-chip ${i === 0 ? 'is-copper' : ''}"><strong>${m.value}</strong><span>${m.label}</span></span>
      `).join('');
    }
    if (slideMetricsGrid) {
      slideMetricsGrid.innerHTML = slide.metrics.map((m, i) => `
        <div class="metric-tile"><span class="metric-val ${i === 0 ? 'is-copper' : ''}">${m.value}</span><span class="metric-label">${m.label}</span></div>
      `).join('');
    }
    if (slideHighlightsList) {
      slideHighlightsList.innerHTML = slide.highlights.map(h => `<li>${h}</li>`).join('');
    }

    if (slideContextActionBtn && slideContextActionLabel && slide.actionLink) {
      slideContextActionLabel.textContent = slide.actionLink.view === 'viewer3d' ? 'Ver en 3D' : 'Cálculo';
      slideContextActionBtn.onclick = () => switchView(slide.actionLink.view, { model: slide.actionLink.model });
    }

    if (filmstripContainer) {
      Array.from(filmstripContainer.children).forEach((el, idx) => {
        const active = idx === index;
        el.classList.toggle('is-active', active);
        if (active) el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
    }
    if (chapterPillsContainer) {
      Array.from(chapterPillsContainer.children).forEach(el => {
        el.classList.toggle('is-active', parseInt(el.dataset.chapterId, 10) === slide.chapterId);
      });
    }
  }

  function nextSlide() { renderSlide((state.currentSlide + 1) % state.totalSlides); }
  function prevSlide() { renderSlide((state.currentSlide - 1 + state.totalSlides) % state.totalSlides); }
  function goToSlide(index) { setGalleryMode(false); if (state.currentView !== 'slides') switchView('slides'); renderSlide(index); }
  function toggleFilmstrip() {
    state.filmstripCollapsed = !state.filmstripCollapsed;
    if (filmstripDrawer) filmstripDrawer.classList.toggle('collapsed', state.filmstripCollapsed);
    if (toggleFilmstripBtn) toggleFilmstripBtn.classList.toggle('is-pressed', state.filmstripCollapsed);
  }
  function setGalleryMode(enabled) {
    state.galleryMode = enabled;
    if (slidesShowcase) slidesShowcase.hidden = enabled;
    if (slidesGallery) slidesGallery.hidden = !enabled;
  }

  function renderGallery() {
    if (!galleryGridContainer) return;
    galleryGridContainer.innerHTML = '';
    const items = state.galleryChapter === 'all'
      ? PRESENTATION.slides
      : PRESENTATION.slides.filter(s => String(s.chapterId) === String(state.galleryChapter));
    items.forEach(slide => {
      const idx = PRESENTATION.slides.findIndex(s => s.id === slide.id);
      const card = document.createElement('article');
      card.className = 'gallery-card';
      card.innerHTML = `
        <div class="gallery-thumb">
          <img src="${slide.image}" alt="${slide.title}" />
          <span class="gallery-badge">${String(slide.id).padStart(2, '0')}</span>
        </div>
        <div class="gallery-info">
          <span class="gallery-title">${slide.title}</span>
          <span class="gallery-norm">${slide.normative}</span>
        </div>`;
      card.addEventListener('click', () => goToSlide(idx));
      galleryGridContainer.appendChild(card);
    });
  }

  if (galleryFilterTrack) {
    galleryFilterTrack.querySelectorAll('.seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.galleryChapter = btn.dataset.chapter;
        galleryFilterTrack.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('is-active', b === btn));
        renderGallery();
      });
    });
  }

  if (prevSlideBtn) prevSlideBtn.addEventListener('click', prevSlide);
  if (nextSlideBtn) nextSlideBtn.addEventListener('click', nextSlide);
  if (toggleFilmstripBtn) toggleFilmstripBtn.addEventListener('click', toggleFilmstrip);
  if (toggleGalleryModeBtn) toggleGalleryModeBtn.addEventListener('click', () => setGalleryMode(true));
  if (backToShowcaseBtn) backToShowcaseBtn.addEventListener('click', () => setGalleryMode(false));

  if (toggleDetailBtn && slideDetailDrawer) {
    toggleDetailBtn.addEventListener('click', () => {
      const show = slideDetailDrawer.hidden;
      slideDetailDrawer.hidden = !show;
      toggleDetailBtn.classList.toggle('is-pressed', show);
    });
  }
  if (closeDetailBtn && slideDetailDrawer) {
    closeDetailBtn.addEventListener('click', () => {
      slideDetailDrawer.hidden = true;
      if (toggleDetailBtn) toggleDetailBtn.classList.remove('is-pressed');
    });
  }

  // 3. Lightbox
  function updateLightboxTransform() {
    if (lightboxImg) lightboxImg.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoomLevel})`;
  }
  function openLightbox() {
    if (!lightboxModal || !lightboxImg) return;
    const slide = PRESENTATION.slides[state.currentSlide];
    lightboxImg.src = slide.image;
    lightboxImg.alt = slide.title;
    if (lightboxTitle) lightboxTitle.textContent = `${String(slide.id).padStart(2, '0')} · ${slide.title}`;
    if (lightboxViewport) lightboxViewport.classList.remove('is-photo');
    state.zoomLevel = 1; state.panX = 0; state.panY = 0;
    if (lightboxZoomRange) { lightboxZoomRange.value = 100; syncSliderFill(lightboxZoomRange); }
    if (lightboxZoomVal) lightboxZoomVal.textContent = '100%';
    updateLightboxTransform();
    lightboxModal.hidden = false;
  }
  function closeLightbox() { if (lightboxModal) lightboxModal.hidden = true; }

  if (zoomInBtn) zoomInBtn.addEventListener('click', openLightbox);
  if (closeLightboxBtn) closeLightboxBtn.addEventListener('click', closeLightbox);
  if (lightboxModal) lightboxModal.addEventListener('click', (e) => { if (e.target === lightboxModal) closeLightbox(); });
  if (lightboxZoomRange) lightboxZoomRange.addEventListener('input', (e) => {
    const pct = parseInt(e.target.value, 10); state.zoomLevel = pct / 100;
    if (lightboxZoomVal) lightboxZoomVal.textContent = `${pct}%`; updateLightboxTransform();
  });
  if (resetLightboxZoomBtn) resetLightboxZoomBtn.addEventListener('click', () => {
    state.zoomLevel = 1; state.panX = 0; state.panY = 0;
    if (lightboxZoomRange) { lightboxZoomRange.value = 100; syncSliderFill(lightboxZoomRange); }
    if (lightboxZoomVal) lightboxZoomVal.textContent = '100%'; updateLightboxTransform();
  });
  if (lightboxImg) {
    lightboxImg.addEventListener('mousedown', (e) => { e.preventDefault(); state.isPanning = true; state.panStartX = e.clientX - state.panX; state.panStartY = e.clientY - state.panY; lightboxImg.style.cursor = 'grabbing'; });
    window.addEventListener('mousemove', (e) => { if (!state.isPanning) return; state.panX = e.clientX - state.panStartX; state.panY = e.clientY - state.panStartY; updateLightboxTransform(); });
    window.addEventListener('mouseup', () => { state.isPanning = false; if (lightboxImg) lightboxImg.style.cursor = 'grab'; });
    lightboxImg.addEventListener('wheel', (e) => {
      e.preventDefault(); state.zoomLevel = Math.min(Math.max(state.zoomLevel + (e.deltaY > 0 ? -0.18 : 0.18), 0.8), 4);
      const pct = Math.round(state.zoomLevel * 100);
      if (lightboxZoomRange) { lightboxZoomRange.value = pct; syncSliderFill(lightboxZoomRange); }
      if (lightboxZoomVal) lightboxZoomVal.textContent = `${pct}%`; updateLightboxTransform();
    });
    lightboxImg.addEventListener('dblclick', () => { if (resetLightboxZoomBtn) resetLightboxZoomBtn.click(); });
  }

  // 4. Precision Tri-Mode Steel Calculator (Soldadura · Dilatación · Juntas 1–5)
  function initCalculator() {
    const pWeld = document.getElementById('panelWeld');
    const pTherm = document.getElementById('panelThermal');
    const pJnt = document.getElementById('panelJoint');
    const jntBeamWrap = document.getElementById('jntBeamWrap');
    const kicker = document.getElementById('calcKicker');
    const heading = document.getElementById('calcHeading');
    const gCap = document.getElementById('gaugeCaption');
    const mainR = document.getElementById('calcMainReadout');
    const mainU = document.getElementById('calcMainUnit');
    const verd = document.getElementById('calcResultVerdict');
    const lLab = document.getElementById('readoutLeftLabel');
    const lVal = document.getElementById('readoutLeftVal');
    const rLab = document.getElementById('readoutRightLabel');
    const rVal = document.getElementById('readoutRightVal');
    const foot = document.getElementById('calcFootnote');
    const arc = document.getElementById('gaugeArcFill');
    const ARC = 480.66;

    function bindSeg(id, cb) {
      const grp = document.getElementById(id);
      if (!grp) return;
      grp.querySelectorAll('.seg-btn').forEach(btn => btn.addEventListener('click', () => {
        grp.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('is-active', b === btn));
        cb(btn.dataset.val);
        recalc();
      }));
    }

    bindSeg('calcModeGroup', (v) => {
      state.calcMode = v;
      if (pWeld) pWeld.hidden = v !== 'weld';
      if (pTherm) pTherm.hidden = v !== 'thermal';
      if (pJnt) pJnt.hidden = v !== 'joint';
    });
    bindSeg('jntDirGroup', (v) => { state.jntDir = v; });
    bindSeg('jntColGroup', (v) => { state.jntCol = v; });
    bindSeg('jntBeamGroup', (v) => { state.jntBeam = v; });

    function bindPair(sId, iId, key, min, max) {
      const s = document.getElementById(sId), i = document.getElementById(iId);
      if (s) s.addEventListener('input', () => { state[key] = parseFloat(s.value); if (i) i.value = s.value; recalc(); });
      if (i) i.addEventListener('input', () => {
        const v = Math.min(Math.max(parseFloat(i.value) || min, min), max);
        state[key] = v;
        if (s) { s.value = v; syncSliderFill(s); }
        recalc();
      });
    }
    bindPair('weldMSlider', 'weldMInput', 'weldM', 40, 320);
    bindPair('thermLSlider', 'thermLInput', 'thermL', 8, 80);
    bindPair('thermDTSlider', 'thermDTInput', 'thermDT', 15, 70);

    document.querySelectorAll('.stepper-btn').forEach(btn => btn.addEventListener('click', () => {
      const t = btn.dataset.target, step = parseFloat(btn.dataset.step);
      if (t === 'weldH') {
        state.weldH = Math.min(Math.max(state.weldH + step, 130), 450);
        document.getElementById('valWeldH').textContent = state.weldH;
        const approxIpe = Math.round((state.weldH + 50) / 30) * 30;
        document.getElementById('valWeldProfile').textContent = approxIpe;
      }
      if (t === 'weldE') {
        state.weldE = Math.min(Math.max(Math.round((state.weldE + step) * 10) / 10, 4.0), 14.0);
        document.getElementById('valWeldE').textContent = state.weldE.toFixed(1);
      }
      recalc();
    }));

    function recalc() {
      if (state.calcMode === 'weld') {
        const minM = Math.round(state.weldH * 0.5);
        const maxM = Math.round(state.weldH * (2 / 3));
        const pct = Math.round((state.weldM / state.weldH) * 100);
        const gMax = (0.60 * state.weldE).toFixed(1);
        const isArt = state.weldM >= minM && state.weldM <= maxM;
        const isSemi = state.weldM > maxM;

        kicker.innerHTML = 'UNIONES · CRITERIO ½–⅔ h<sub>alma</sub>';
        heading.textContent = 'Soldadura de Nudo';
        gCap.innerHTML = 'RELACIÓN m / h<sub>alma</sub>';
        mainR.textContent = pct;
        mainU.textContent = '%';
        verd.className = `verdict-pill ${isArt ? 'is-ok' : 'is-fail'}`;
        verd.innerHTML = `<span class="verdict-led"></span><span>${isArt ? 'ARTICULADO' : isSemi ? 'SEMIRRÍGIDO' : 'CORTA (< ½)'}</span>`;
        lLab.innerHTML = 'Garganta g<sub>máx</sub>';
        lVal.textContent = `${gMax} mm`;
        rLab.textContent = 'Rango Articulado';
        rVal.textContent = `${minM} – ${maxM} mm`;
        foot.innerHTML = 'Regla de examen: ½ h<sub>alma</sub> ≤ m ≤ ⅔ h<sub>alma</sub> · g<sub>máx</sub> ≈ 0,60 · e.';
        const ratio = Math.min(Math.max(pct / 100, 0.08), 1);
        arc.style.strokeDashoffset = (ARC * (1 - ratio)).toFixed(1);
        arc.classList.toggle('is-warn', isSemi);
        arc.classList.toggle('is-fail', !isArt && !isSemi);

      } else if (state.calcMode === 'thermal') {
        const alpha = 1.2e-5;
        const dlMm = alpha * (state.thermL * 1000) * state.thermDT;
        const ok40 = state.thermL <= 40;
        const colisoMm = Math.ceil(dlMm + 10);

        kicker.textContent = 'JUNTAS · LÍMITE REGLAMENTARIO 40 m';
        heading.textContent = 'Dilatación Térmica';
        gCap.textContent = 'ALARGAMIENTO ΔL';
        mainR.textContent = dlMm.toFixed(1);
        mainU.textContent = 'mm';
        verd.className = `verdict-pill ${ok40 ? 'is-ok' : 'is-fail'}`;
        verd.innerHTML = `<span class="verdict-led"></span><span>${ok40 ? 'SIN JUNTA (≤ 40 m)' : 'EXIGE JUNTA (> 40 m)'}</span>`;
        lLab.textContent = 'Holgura Coliso (e)';
        lVal.textContent = `≥ ${colisoMm} mm`;
        rLab.textContent = 'Fórmula Acero';
        rVal.textContent = `1,2e-5 · ${state.thermL}m · ${state.thermDT}°C`;
        foot.textContent = 'En juntas de doble pilar: separación mínima 5 cm · Sin junta en cimentación.';
        const ratio = Math.min(Math.max(state.thermL / 60, 0.1), 1);
        arc.style.strokeDashoffset = (ARC * (1 - ratio)).toFixed(1);
        arc.classList.toggle('is-warn', state.thermL > 34 && state.thermL <= 40);
        arc.classList.toggle('is-fail', !ok40);

      } else {
        const showBeam = state.jntDir === 'perpendicular' && state.jntCol === 'unico';
        if (jntBeamWrap) jntBeamWrap.classList.toggle('is-dimmed', !showBeam);

        let tipo = 1, code = 'JD1', desc = '2 pilares · ≥ 5 cm', sol = 'Independiente';
        if (state.jntDir === 'paralela' && state.jntCol === 'doble') { tipo = 1; code = 'JD1'; desc = '2 pilares · ≥ 5 cm'; sol = 'Slide 40–41'; }
        else if (state.jntDir === 'paralela' && state.jntCol === 'unico') { tipo = 2; code = 'JD2'; desc = '1 pilar · apoyo coliso'; sol = 'Slide 42–43'; }
        else if (state.jntDir === 'perpendicular' && state.jntCol === 'doble') { tipo = 3; code = 'JDA'; desc = '2 pilares · 2 vigas'; sol = 'Slide 44'; }
        else if (state.jntBeam === 'doble') { tipo = 4; code = 'JDB'; desc = '1 pilar · 2 vigas'; sol = 'Slide 45–47'; }
        else { tipo = 5; code = 'JDC'; desc = '1 pilar · forjado desliz.'; sol = 'Slide 48'; }

        kicker.textContent = 'MATRIZ CIV_L3 · 5 TIPOS DE JUNTA';
        heading.textContent = 'Selector de Juntas';
        gCap.textContent = 'SOLUCIÓN EXACTA';
        mainR.textContent = `T${tipo}`;
        mainU.textContent = '';
        verd.className = 'verdict-pill is-ok';
        verd.innerHTML = `<span class="verdict-led"></span><span>CÓDIGO ${code}</span>`;
        lLab.textContent = 'Configuración';
        lVal.textContent = desc;
        rLab.textContent = 'Cimentación';
        rVal.textContent = `SIN JUNTA · ${sol}`;
        foot.textContent = 'En cimentación NUNCA se divide la zapata (1 o 2 placas base sobre zapata común).';
        const ratio = tipo / 5;
        arc.style.strokeDashoffset = (ARC * (1 - ratio)).toFixed(1);
        arc.classList.remove('is-warn', 'is-fail');
      }
    }

    recalc();
  }

  // 5. Study Hub
  function switchStudySubview(subview) {
    state.studySubview = subview;
    document.querySelectorAll('.study-tab').forEach(b => b.classList.toggle('is-active', b.dataset.subview === subview));
    document.querySelectorAll('.study-subpane').forEach(p => p.classList.toggle('is-visible', p.id === `study-${subview}`));
  }
  document.querySelectorAll('.study-tab').forEach(b => b.addEventListener('click', () => switchStudySubview(b.dataset.subview)));

  function initFlashcards() {
    const c = document.getElementById('flashcardsContainer');
    if (!c) return;
    c.innerHTML = '';
    FLASHCARDS.forEach(card => {
      const sc = document.createElement('div');
      sc.className = 'fc-scene';
      sc.innerHTML = `
        <div class="fc-card">
          <div class="fc-face fc-front">
            <div><div class="fc-top"><span class="norm-badge">${card.tag}</span><span class="micro-label">${card.category}</span></div><h3 class="fc-title">${card.title}</h3></div>
            <p class="fc-body">${card.front}</p>
            <div class="fc-foot"><span>Ficha 0${card.id}</span><span class="fc-flip-cue">Girar ↻</span></div>
          </div>
          <div class="fc-face fc-back">
            <div><div class="fc-top"><span class="norm-badge">${card.tag}</span><span class="micro-label" style="color:var(--copper-accent);">REGLA CLAVE</span></div><h3 class="fc-title">${card.title}</h3></div>
            <div class="fc-body">${card.back.replace(/\n/g, '<br/>')}</div>
            <div class="fc-foot"><span>Toca para volver</span><span>↺</span></div>
          </div>
        </div>`;
      sc.addEventListener('click', () => sc.querySelector('.fc-card').classList.toggle('is-flipped'));
      c.appendChild(sc);
    });
  }

  function initChecklist() {
    const list = document.getElementById('checklistItemsContainer');
    const bar = document.getElementById('checklistProgressBar');
    const cnt = document.getElementById('checklistProgressCount');
    const resetBtn = document.getElementById('resetChecklistBtn');
    const filter = document.getElementById('checklistPhaseFilter');
    if (!list) return;

    const getSaved = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY_CHK) || '{}'); } catch { return {}; } };
    const updateProg = () => {
      const s = getSaved(), t = CHECKLIST_ITEMS.length, d = CHECKLIST_ITEMS.filter(i => s[i.id]).length;
      const pct = Math.round((d / t) * 100);
      if (bar) bar.style.width = `${pct}%`;
      if (cnt) cnt.textContent = `${d} / ${t} · ${pct}%`;
    };
    const render = () => {
      const s = getSaved();
      list.innerHTML = '';
      const items = state.checklistPhase === 'all' ? CHECKLIST_ITEMS : CHECKLIST_ITEMS.filter(i => i.phaseKey === state.checklistPhase);
      items.forEach(item => {
        const done = !!s[item.id];
        const row = document.createElement('div');
        row.className = `chk-row ${done ? 'is-done' : ''}`;
        row.setAttribute('role', 'checkbox');
        row.setAttribute('aria-checked', String(done));
        row.tabIndex = 0;
        row.innerHTML = `
          <span class="chk-keycap" aria-hidden="true"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg></span>
          <div class="chk-content">
            <div class="chk-head">${item.critical ? '<span class="critical-dot" title="Punto crítico"></span>' : ''}<span class="chk-title">${item.title}</span><span class="norm-badge">${item.standard}</span></div>
            <p class="chk-desc">${item.description}</p>
          </div>`;
        const toggle = () => {
          const cur = getSaved(); cur[item.id] = !cur[item.id];
          localStorage.setItem(STORAGE_KEY_CHK, JSON.stringify(cur));
          row.classList.toggle('is-done', cur[item.id]);
          row.setAttribute('aria-checked', String(cur[item.id]));
          updateProg();
        };
        row.addEventListener('click', toggle);
        row.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); } });
        list.appendChild(row);
      });
      updateProg();
    };
    if (filter) filter.querySelectorAll('.seg-btn').forEach(btn => btn.addEventListener('click', () => {
      state.checklistPhase = btn.dataset.phase;
      filter.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('is-active', b === btn));
      render();
    }));
    if (resetBtn) resetBtn.addEventListener('click', () => { localStorage.removeItem(STORAGE_KEY_CHK); render(); });
    render();
  }

  function initTemario() {
    const c = document.getElementById('temarioModulesContainer');
    const inp = document.getElementById('temarioSearchInput');
    if (!c) return;
    const render = (f = '') => {
      c.innerHTML = '';
      const term = f.trim().toLowerCase();
      COURSE_MODULES.forEach((mod, idx) => {
        const mt = mod.topics.filter(t => t.title.toLowerCase().includes(term) || t.content.toLowerCase().includes(term));
        if (term && !mod.title.toLowerCase().includes(term) && !mod.normativeRef.toLowerCase().includes(term) && mt.length === 0) return;
        const show = (term && mt.length > 0) ? mt : mod.topics;
        const card = document.createElement('article');
        card.className = `acc-card ${(Boolean(term) || idx === 0) ? 'is-open' : ''}`;
        card.innerHTML = `
          <button class="acc-trigger" type="button">
            <div class="acc-trigger-left">
              <span class="micro-label" style="color:var(--copper-accent);">${mod.code} · ${mod.normativeRef}</span>
              <h3 class="acc-title">${mod.title}</h3>
              <p class="acc-summary">${mod.summary}</p>
            </div>
            <span class="btn-3d-round btn-round-sm acc-chevron" aria-hidden="true"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span>
          </button>
          <div class="acc-body">${show.map(t => `<div class="topic-box"><h4>${t.title}</h4><p>${t.content.replace(/\n/g, '<br/>')}</p></div>`).join('')}</div>`;
        card.querySelector('.acc-trigger').addEventListener('click', () => card.classList.toggle('is-open'));
        c.appendChild(card);
      });
    };
    if (inp) inp.addEventListener('input', (e) => render(e.target.value));
    render();
  }

  // 6. Quiz Modal
  function openQuiz() {
    if (!quizModal) return;
    state.quizIndex = 0; state.quizScore = 0; state.quizAnswers = {};
    if (quizResultsBox) quizResultsBox.hidden = true;
    if (quizQuestionText) quizQuestionText.hidden = false;
    if (quizOptionsContainer) quizOptionsContainer.hidden = false;
    renderQuizQ(0);
    quizModal.hidden = false;
  }
  function closeQuiz() { if (quizModal) quizModal.hidden = true; }
  function renderQuizQ(i) {
    const q = PRESENTATION.quiz[i]; if (!q) return;
    if (quizCurrentNum) quizCurrentNum.textContent = i + 1;
    if (quizTotalNum) quizTotalNum.textContent = PRESENTATION.quiz.length;
    if (quizProgressBar) quizProgressBar.style.width = `${((i + 1) / PRESENTATION.quiz.length) * 100}%`;
    if (quizQuestionText) quizQuestionText.textContent = q.question;
    if (quizExplanationBox) quizExplanationBox.hidden = true;
    if (quizNextBtn) quizNextBtn.hidden = true;
    if (quizOptionsContainer) {
      quizOptionsContainer.innerHTML = '';
      q.options.forEach((txt, idx) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'quiz-opt-btn';
        b.innerHTML = `<span class="quiz-opt-letter">${String.fromCharCode(65 + idx)}</span><span>${txt}</span>`;
        b.addEventListener('click', () => answerQuiz(idx));
        quizOptionsContainer.appendChild(b);
      });
    }
  }
  function answerQuiz(sel) {
    if (state.quizAnswers[state.quizIndex] !== undefined) return;
    const q = PRESENTATION.quiz[state.quizIndex];
    state.quizAnswers[state.quizIndex] = sel;
    const ok = sel === q.correct;
    if (ok) state.quizScore++;
    Array.from(quizOptionsContainer.children).forEach((b, idx) => {
      b.disabled = true;
      const l = b.querySelector('.quiz-opt-letter');
      if (idx === q.correct) { b.classList.add('is-correct'); if (l) l.textContent = '✓'; }
      else if (idx === sel && !ok) { b.classList.add('is-wrong'); if (l) l.textContent = '✕'; }
      else b.classList.add('is-muted');
    });
    if (quizExplanationBox) {
      quizExplanationBox.hidden = false;
      if (quizExplanationText) quizExplanationText.textContent = q.explanation;
      if (quizSlideLinkBtn) {
        quizSlideLinkBtn.textContent = `Ver lámina ${String(q.slideRef).padStart(2, '0')} →`;
        quizSlideLinkBtn.onclick = () => { closeQuiz(); goToSlide(q.slideRef - 1); };
      }
    }
    if (quizNextBtn) {
      quizNextBtn.hidden = false;
      quizNextBtn.textContent = state.quizIndex === PRESENTATION.quiz.length - 1 ? 'Ver resultado' : 'Siguiente →';
    }
  }
  function showQuizResults() {
    if (quizQuestionText) quizQuestionText.hidden = true;
    if (quizOptionsContainer) quizOptionsContainer.hidden = true;
    if (quizExplanationBox) quizExplanationBox.hidden = true;
    if (quizNextBtn) quizNextBtn.hidden = true;
    if (quizResultsBox) {
      quizResultsBox.hidden = false;
      const tot = PRESENTATION.quiz.length, pct = Math.round((state.quizScore / tot) * 100);
      if (quizFinalPct) quizFinalPct.textContent = `${pct}%`;
      if (quizFinalScore) quizFinalScore.textContent = `${state.quizScore} / ${tot}`;
      if (quizScoreMsg) quizScoreMsg.textContent = pct >= 85
        ? 'Dominio sobresaliente de estructuras metálicas, nudos, DB-SE-AE y juntas.'
        : pct >= 65 ? 'Buen nivel. Repasa los 5 tipos de junta y la regla ½–⅔ del alma.'
        : 'Conviene repasar soldadura de nudos, arriostramientos y juntas de dilatación.';
    }
  }

  if (openTestBtn) openTestBtn.addEventListener('click', openQuiz);
  if (closeQuizBtn) closeQuizBtn.addEventListener('click', closeQuiz);
  if (restartQuizBtn) restartQuizBtn.addEventListener('click', openQuiz);
  if (quizModal) quizModal.addEventListener('click', (e) => { if (e.target === quizModal) closeQuiz(); });
  if (quizNextBtn) quizNextBtn.addEventListener('click', () => {
    if (state.quizIndex < PRESENTATION.quiz.length - 1) { state.quizIndex++; renderQuizQ(state.quizIndex); }
    else showQuizResults();
  });

  // 7. Shortcuts
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    const modalOpen = (lightboxModal && !lightboxModal.hidden) || (quizModal && !quizModal.hidden);
    if (e.key === 'Escape') {
      if (lightboxModal && !lightboxModal.hidden) closeLightbox();
      if (quizModal && !quizModal.hidden) closeQuiz();
      if (slideDetailDrawer && !slideDetailDrawer.hidden) { slideDetailDrawer.hidden = true; if (toggleDetailBtn) toggleDetailBtn.classList.remove('is-pressed'); }
      return;
    }
    if (modalOpen) return;
    if (state.currentView === 'slides' && !state.galleryMode) {
      if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); nextSlide(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); prevSlide(); }
      else if (e.key.toLowerCase() === 'b') { e.preventDefault(); toggleFilmstrip(); }
      else if (e.key.toLowerCase() === 'z') { e.preventDefault(); openLightbox(); }
    }
    if (e.key.toLowerCase() === 'f') { e.preventDefault(); toggleFullscreen(); }
    else if (e.key.toLowerCase() === 't') { e.preventDefault(); openQuiz(); }
  });

  // Boot
  initChapterRail();
  initFilmstrip();
  renderGallery();
  renderSlide(0);
  initCalculator();
  initFlashcards();
  initChecklist();
  initTemario();
});

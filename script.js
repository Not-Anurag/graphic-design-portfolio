(() => {
  'use strict';

  const ARTWORKS = [
    {
      title: 'Gun Park — Shiro Oni',
      category: 'Poster Masking',
      src: 'assets/posters/gun-park-shiro-oni.jpg',
      accent: '#ef4444',
      glow: 'rgba(239, 68, 68, 0.55)',
      description:
        'Lookism tribute poster featuring layered character masking over distressed halftone display typography and crimson grunge textures.'
    },
    {
      title: 'Marin Kitagawa — Cosplayer',
      category: 'Poster Masking',
      src: 'assets/posters/marin-kitagawa-cosplayer.jpg',
      accent: '#f87171',
      glow: 'rgba(248, 113, 113, 0.5)',
      description:
        'Editorial character poster blending clean subject cutouts, geometric diamond framing, Japanese accents, and classic serif lockups.'
    },
    {
      title: 'Sung Jin-Woo — Shadow Monarch',
      category: 'Poster Masking',
      src: 'assets/posters/sung-jin-woo-solo-leveling.jpg',
      accent: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.5)',
      description:
        'Solo Leveling composition pairing an eye-slit letter mask inside "SOLO" with deep abyssal blues and shadow army framing.'
    },
    {
      title: 'Goo Kim — Weapon Master',
      category: 'Poster Masking',
      src: 'assets/posters/goo-kim-weapon-master.jpg',
      accent: '#e5e7eb',
      glow: 'rgba(229, 231, 235, 0.42)',
      description:
        'High-contrast monochrome textured Lookism spread with glowing chrome-edged typography masked behind the character silhouette.'
    },
    {
      title: 'Jang Wonyoung — IVE Star',
      category: 'Graphic Design',
      src: 'assets/posters/jang-wonyoung-ive.jpg',
      accent: '#f472b6',
      glow: 'rgba(244, 114, 182, 0.55)',
      description:
        'Y2K pop-inspired graphic poster mixing liquid chrome shapes, star framing, layered paper cutouts, and bubblegum pink typography.'
    },
    {
      title: 'Daniel Park — Ultra Instinct',
      category: 'Poster Masking',
      src: 'assets/posters/daniel-park-lookism.jpg',
      accent: '#dc2626',
      glow: 'rgba(220, 38, 38, 0.55)',
      description:
        'Dual-figure Lookism poster combining blackletter gothic typography, halftone silhouettes, and sharp crimson brush energy.'
    },
    {
      title: 'Air Jordan 1 — University Blue',
      category: 'Graphic Design',
      src: 'assets/posters/air-jordan-1-university-blue.jpg',
      accent: '#60a5fa',
      glow: 'rgba(96, 165, 250, 0.55)',
      description:
        'Split-panel streetwear product poster featuring sneaker cutouts, halftone dot grids, retro box stacks, and technical spec tables.'
    },
    {
      title: 'Vogue Dresser — Ft. Marin',
      category: 'Editorial & Album',
      src: 'assets/posters/vogue-marin-kitagawa.jpg',
      accent: '#d6b48a',
      glow: 'rgba(214, 180, 138, 0.48)',
      description:
        'Magazine cover study layering character depth directly over a classic serif masthead with multi-column editorial micro-copy.'
    },
    {
      title: 'Steve Harrington — Stranger Things',
      category: 'Poster Masking',
      src: 'assets/posters/steve-harrington-stranger-things.jpg',
      accent: '#e11d48',
      glow: 'rgba(225, 29, 72, 0.55)',
      description:
        'Crimson retro-print tribute collage built from multi-frame masking, distressed paper grain, and custom display letterforms.'
    },
    {
      title: 'Roronoa Zoro — Pirate Hunter',
      category: 'Poster Masking',
      src: 'assets/posters/roronoa-zoro-one-piece.jpg',
      accent: '#f9a8d4',
      glow: 'rgba(249, 168, 212, 0.48)',
      description:
        'One Piece manga panel poster pairing dusty charcoal textures with blush-pink monochrome toning and sharp grid borders.'
    },
    {
      title: 'LOUdis — Minimal',
      category: 'Editorial & Album',
      src: 'assets/posters/loudis-minimal-album.jpg',
      accent: '#818cf8',
      glow: 'rgba(129, 140, 248, 0.55)',
      description:
        'Atmospheric single/album cover artwork merging an indigo silhouette backdrop, chromatic bloom, and ornate gold calligraphy.'
    },
    {
      title: 'Virat Kohli — 018 The G.O.A.T.',
      category: 'Sports & Auto',
      src: 'assets/posters/virat-kohli-018.jpg',
      accent: '#f97316',
      glow: 'rgba(249, 115, 22, 0.55)',
      description:
        'RCB cricket tribute poster with gritty dust overlays, fiery orange halftone framing, and bold condensed career typography.'
    },
    {
      title: 'Dodge Challenger SRT Hellcat',
      category: 'Sports & Auto',
      src: 'assets/posters/dodge-challenger-hellcat.jpg',
      accent: '#fb7185',
      glow: 'rgba(251, 113, 133, 0.55)',
      description:
        'Automotive poster collage uniting aggressive front-end masking, crimson halftone washes, chrome sigilism, and performance specs.'
    }
  ];

  // DOM Elements
  const track = document.getElementById('carouselTrack');
  const viewport = document.getElementById('carouselViewport');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const autoplayToggle = document.getElementById('autoplayToggle');
  const autoplayLabel = document.getElementById('autoplayLabel');
  const slideCounter = document.getElementById('slideCounter');
  const progressFill = document.getElementById('progressFill');
  const dotsContainer = document.getElementById('carouselDots');
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));

  // Lightbox Elements
  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightboxBackdrop');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxIndex = document.getElementById('lightboxIndex');
  const lightboxTag = document.getElementById('lightboxTag');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  // Contact / Toast Elements
  const toastEl = document.getElementById('toast');
  const briefForm = document.getElementById('briefForm');
  const copyBriefBtn = document.getElementById('copyBriefBtn');
  const copyButtons = Array.from(document.querySelectorAll('[data-copy]'));

  // State
  let activeFilter = 'all';
  let filteredWorks = [...ARTWORKS];
  let currentIndex = 0;
  let lightboxPos = 0;
  let autoplayEnabled = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let autoplayTimer = null;
  let isHoveringCarousel = false;
  let toastTimeout = null;

  // Pointer drag state
  let pointerDown = false;
  let startX = 0;
  let dragDelta = 0;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  function renderCarousel() {
    track.innerHTML = '';
    dotsContainer.innerHTML = '';

    filteredWorks.forEach((item, idx) => {
      const tile = document.createElement('article');
      tile.className = 'poster-tile';
      tile.tabIndex = 0;
      tile.setAttribute('role', 'button');
      tile.setAttribute('aria-label', `${item.title} (${item.category}) — click to inspect`);
      tile.style.setProperty('--tile-accent', item.accent);
      tile.style.setProperty('--tile-glow', item.glow);

      tile.innerHTML = `
        <span class="tile-index">${pad2(idx + 1)}</span>
        <img src="${item.src}" alt="${item.title} — ${item.category} by Not.Ybhav" loading="${idx < 5 ? 'eager' : 'lazy'}" />
        <div class="tile-overlay">
          <div class="tile-meta">
            <span class="tile-category">${item.category}</span>
            <h3 class="tile-title">${item.title}</h3>
          </div>
          <span class="tile-inspect">Inspect ↗</span>
        </div>
      `;

      const img = tile.querySelector('img');
      img.addEventListener('load', () => {
        updateTrackPosition();
      });

      tile.addEventListener('click', (e) => {
        if (Math.abs(dragDelta) > 8) return;

        // On touch devices, first tap pops up & reveals color; second tap opens lightbox
        const isTouchLike = window.matchMedia('(hover: none)').matches;
        if (isTouchLike && !tile.classList.contains('is-touch-active')) {
          document.querySelectorAll('.poster-tile.is-touch-active').forEach((el) => {
            el.classList.remove('is-touch-active');
          });
          tile.classList.add('is-touch-active');
          currentIndex = idx;
          updateTrackPosition();
          return;
        }

        e.preventDefault();
        openLightbox(idx);
      });

      tile.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(idx);
        }
      });

      track.appendChild(tile);

      // Pagination dot
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot-btn';
      dot.setAttribute('aria-label', `Go to slide ${idx + 1}: ${item.title}`);
      dot.addEventListener('click', () => {
        goToSlide(idx);
      });
      dotsContainer.appendChild(dot);
    });

    currentIndex = 0;
    requestAnimationFrame(updateTrackPosition);
  }

  function updateTrackPosition() {
    const tiles = Array.from(track.children);
    if (!tiles.length) return;

    const firstTile = tiles[0];
    const targetTile = tiles[currentIndex] || firstTile;
    const rawOffset = targetTile.offsetLeft - firstTile.offsetLeft;
    const maxOffset = Math.max(0, track.scrollWidth - viewport.clientWidth);
    const clampedOffset = Math.min(rawOffset, maxOffset);

    track.style.transform = `translate3d(${-clampedOffset}px, 0, 0)`;

    // Update counter & progress bar
    const total = tiles.length;
    slideCounter.textContent = `${pad2(currentIndex + 1)} / ${pad2(total)}`;
    const progressPct = total > 1 ? ((currentIndex + 1) / total) * 100 : 100;
    progressFill.style.width = `${progressPct}%`;

    // Update active dot
    Array.from(dotsContainer.children).forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === currentIndex);
    });
  }

  function goToSlide(nextIdx) {
    const total = filteredWorks.length;
    if (!total) return;
    currentIndex = ((nextIdx % total) + total) % total;
    updateTrackPosition();
    restartAutoplay();
  }

  function slideOneByOne(step) {
    goToSlide(currentIndex + step);
  }

  // Auto-Slide Management
  function startAutoplay() {
    stopAutoplay();
    if (!autoplayEnabled || isHoveringCarousel || lightbox.classList.contains('is-open')) {
      return;
    }
    autoplayTimer = setInterval(() => {
      slideOneByOne(1);
    }, 3400);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function restartAutoplay() {
    if (autoplayEnabled) startAutoplay();
  }

  function syncAutoplayUI() {
    autoplayToggle.classList.toggle('is-playing', autoplayEnabled);
    autoplayToggle.setAttribute('aria-pressed', String(autoplayEnabled));
    autoplayLabel.textContent = autoplayEnabled ? 'Auto' : 'Paused';
  }

  // Filter Pills
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      if (filter === activeFilter) return;

      activeFilter = filter;
      filterBtns.forEach((b) => {
        const isCurrent = b === btn;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-selected', String(isCurrent));
      });

      filteredWorks =
        filter === 'all'
          ? [...ARTWORKS]
          : ARTWORKS.filter((item) => item.category === filter);

      renderCarousel();
      restartAutoplay();
    });
  });

  // Carousel Transport Controls
  prevBtn.addEventListener('click', () => slideOneByOne(-1));
  nextBtn.addEventListener('click', () => slideOneByOne(1));

  autoplayToggle.addEventListener('click', () => {
    autoplayEnabled = !autoplayEnabled;
    syncAutoplayUI();
    if (autoplayEnabled) {
      startAutoplay();
    } else {
      stopAutoplay();
    }
  });

  // Pause auto-slide cleanly on hover or focus inside carousel
  viewport.addEventListener('mouseenter', () => {
    isHoveringCarousel = true;
    stopAutoplay();
  });

  viewport.addEventListener('mouseleave', () => {
    isHoveringCarousel = false;
    startAutoplay();
  });

  // Keyboard navigation on carousel
  viewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      slideOneByOne(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      slideOneByOne(-1);
    }
  });

  // Pointer drag / swipe support (slides one-by-one on release)
  viewport.addEventListener('pointerdown', (e) => {
    pointerDown = true;
    startX = e.clientX;
    dragDelta = 0;
  });

  window.addEventListener('pointermove', (e) => {
    if (!pointerDown) return;
    dragDelta = e.clientX - startX;
  });

  window.addEventListener('pointerup', () => {
    if (!pointerDown) return;
    pointerDown = false;
    if (Math.abs(dragDelta) > 45) {
      slideOneByOne(dragDelta < 0 ? 1 : -1);
    }
    setTimeout(() => {
      dragDelta = 0;
    }, 50);
  });

  window.addEventListener('resize', () => {
    requestAnimationFrame(updateTrackPosition);
  });

  // Lightbox Modal
  function openLightbox(idx) {
    lightboxPos = idx;
    updateLightboxContent();
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    stopAutoplay();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    startAutoplay();
  }

  function updateLightboxContent() {
    const total = filteredWorks.length;
    const item = filteredWorks[lightboxPos];
    if (!item) return;

    lightboxImg.src = item.src;
    lightboxImg.alt = `${item.title} — ${item.category} by Not.Ybhav`;
    lightboxIndex.textContent = `${pad2(lightboxPos + 1)} / ${pad2(total)}`;
    lightboxTag.textContent = item.category;
    lightboxTag.style.color = item.accent;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.description;
  }

  function stepLightbox(dir) {
    const total = filteredWorks.length;
    if (!total) return;
    lightboxPos = ((lightboxPos + dir) % total + total) % total;
    updateLightboxContent();
    goToSlide(lightboxPos);
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxBackdrop.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', () => stepLightbox(-1));
  lbNext.addEventListener('click', () => stepLightbox(1));

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });

  // Copy Buttons
  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  // Commission Brief Form
  function buildBriefText() {
    const name = document.getElementById('clientName').value.trim() || 'Client';
    const type = document.getElementById('projectType').value;
    const notes =
      document.getElementById('projectNotes').value.trim() ||
      'Looking to collaborate on a custom visual design.';

    return `Hey Not.Ybhav!\n\nName / Handle: ${name}\nProject Type: ${type}\nConcept / Details:\n${notes}\n`;
  }

  briefForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const type = document.getElementById('projectType').value;
    const name = document.getElementById('clientName').value.trim() || 'Inquiry';
    const subject = encodeURIComponent(`[Commission] ${type} — ${name}`);
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:notybhav@gmail.com?subject=${subject}&body=${body}`;
    showToast('Opening email client...');
  });

  copyBriefBtn.addEventListener('click', async () => {
    const text = buildBriefText();
    try {
      await navigator.clipboard.writeText(text);
      showToast('Brief copied — ready to paste on Instagram (@not.ybhav)!');
    } catch {
      showToast('Copy failed — please copy your brief manually.');
    }
  });

  // =========================================================================
  // Tilted Brick-Pattern Film Reel Background (Top-to-Bottom + Motion Blur)
  // =========================================================================
  function initHeroFilmReel() {
    const heroSection = document.getElementById('heroSection');
    const stageEl = heroSection ? heroSection.querySelector('.hero-reel-stage') : null;
    const wallEl = document.getElementById('heroReelWall');
    if (!heroSection || !stageEl || !wallEl) return;

    const wideIndexes = new Set([0, 3, 5]);
    const columnsConfig = [
      { width: 132, speed: 32, offsetRatio: 0.14, items: [1, 2, 7, 9, 10] },
      { width: 240, speed: 44, offsetRatio: 0.52, items: [0, 6, 3, 12, 5] },
      { width: 148, speed: 37, offsetRatio: 0.27, items: [4, 8, 11, 2, 7] },
      { width: 256, speed: 47, offsetRatio: 0.68, items: [3, 10, 0, 12, 5] },
      { width: 138, speed: 35, offsetRatio: 0.05, items: [9, 1, 4, 8, 6] },
      { width: 222, speed: 41, offsetRatio: 0.41, items: [5, 11, 6, 0, 10] }
    ];

    const colStates = [];
    wallEl.innerHTML = '';

    columnsConfig.forEach((colCfg, colIdx) => {
      const colEl = document.createElement('div');
      colEl.className = 'reel-col';
      colEl.style.width = `${colCfg.width}px`;

      const cardEls = [];
      // Render 3 identical passes so thin columns never show gaps while looping on 1 pass height
      for (let pass = 0; pass < 3; pass++) {
        colCfg.items.forEach((artIdx, itemPos) => {
          const art = ARTWORKS[artIdx];
          const card = document.createElement('div');
          card.className = 'reel-card';

          const isWideArt = wideIndexes.has(artIdx);
          const isWideCol = colCfg.width >= 200;
          let cardHeight;
          if (isWideArt && isWideCol) {
            cardHeight = Math.round(colCfg.width * 0.6);
          } else if (isWideCol) {
            cardHeight = Math.round(colCfg.width * (itemPos % 2 === 0 ? 1.05 : 1.24));
          } else {
            cardHeight = Math.round(colCfg.width * (itemPos % 2 === 0 ? 1.32 : 1.12));
          }
          card.style.height = `${cardHeight}px`;

          const img = document.createElement('img');
          img.src = art.src;
          img.alt = '';
          img.loading = 'eager';
          card.appendChild(img);
          colEl.appendChild(card);
          cardEls.push({ el: card, top: 0, height: cardHeight, lastBlur: -1 });
        });
      }

      wallEl.appendChild(colEl);
      colStates.push({
        el: colEl,
        cfg: colCfg,
        colIdx,
        cards: cardEls,
        halfHeight: 1000,
        y: 0
      });
    });

    let heroHeight = heroSection.clientHeight;
    let stageHeight = stageEl.clientHeight;

    function measureColumns(resetPositions) {
      heroHeight = heroSection.clientHeight;
      stageHeight = stageEl.clientHeight;

      colStates.forEach((col) => {
        const halfCount = col.cfg.items.length;
        col.cards.forEach((c) => {
          c.top = c.el.offsetTop;
          c.height = c.el.offsetHeight;
        });
        const firstTop = col.cards[0].top;
        const secondHalfTop = col.cards[halfCount].top;
        col.halfHeight = Math.max(200, secondHalfTop - firstTop);
        if (resetPositions) {
          col.y = -col.halfHeight * (1 - col.cfg.offsetRatio);
        }
      });
    }

    function applyCardEffects(col) {
      const centerY = stageHeight * 0.5;
      const focusSpan = Math.max(220, heroHeight * 0.44);
      const colBias = Math.abs(col.colIdx - 2.8) / 3.4;

      for (let i = 0; i < col.cards.length; i++) {
        const c = col.cards[i];
        const cardCenterY = col.y + c.top + c.height * 0.5;
        if (cardCenterY < -280 || cardCenterY > stageHeight + 280) continue;

        const dyNorm = Math.abs(cardCenterY - centerY) / focusSpan;
        const dist = Math.min(1, dyNorm * 0.86 + colBias * 0.22);
        const blurFactor = Math.max(0, (dist - 0.24) / 0.76);
        const blurRounded = Math.round(blurFactor * 8.5 * 5) / 5;

        if (blurRounded !== c.lastBlur) {
          c.lastBlur = blurRounded;
          const stretchY = (1 + blurFactor * 0.08).toFixed(3);
          const opacity = (0.96 - blurFactor * 0.54).toFixed(2);
          c.el.style.filter = blurRounded > 0.1 ? `blur(${blurRounded}px)` : 'none';
          c.el.style.transform = `scaleY(${stretchY})`;
          c.el.style.opacity = opacity;
        }
      }
    }

    measureColumns(true);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      colStates.forEach((col) => {
        col.el.style.transform = `translate3d(0, ${col.y.toFixed(1)}px, 0)`;
        applyCardEffects(col);
      });
      return;
    }

    let lastTime = performance.now();
    function tick(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      for (let i = 0; i < colStates.length; i++) {
        const col = colStates[i];
        col.y += col.cfg.speed * dt;
        if (col.y >= 0) {
          col.y -= col.halfHeight;
        }
        col.el.style.transform = `translate3d(0, ${col.y.toFixed(2)}px, 0)`;
        applyCardEffects(col);
      }

      requestAnimationFrame(tick);
    }

    window.addEventListener('resize', () => {
      measureColumns(false);
    });

    requestAnimationFrame(tick);
  }

  // Initialize
  initHeroFilmReel();
  syncAutoplayUI();
  renderCarousel();
  startAutoplay();
})();

import { GAMES } from '../data/games.js';
import { initScene3D } from './scene3d.js';

/* ============================================================
   BILINGUAL DICTIONARY (ID / EN)
   ============================================================ */
const I18N = {
  id: {
    'nav.stage': 'Panggung 3D',
    'nav.catalog': '27 Game',
    'nav.about': 'Studio',
    'nav.support': 'Donasi',
    'nav.eyebrow': 'SYUBADUBIN STUDIOS · BOGOR',
    'hero.eyebrow': 'BOGOR, INDONESIA · 27 GAME INDIE · .NET 10',
    'hero.titleLine1': 'Dunia Game',
    'hero.subtitle':
      'Dibuat dengan imajinasi, dimainkan dengan seru. Geser panggung 3D di bawah ini atau jelajahi seluruh 27 game gratis bertema budaya dan petualangan Nusantara.',
    'stage.featured': 'Unggulan',
    'stage.all': 'Semua Game',
    'stage.hint': 'Geser kartu 3D · Klik tengah untuk galeri',
    'cta.inspect': 'Detail & Galeri',
    'cta.download': 'Unduh Gratis',
    'cta.downloadRelease': 'Unduh Rilis Terbaru',
    'cta.viewRepo': 'Repositori GitHub',
    'metrics.games': 'Game Orisinal Nusantara',
    'metrics.arcade': 'Judul di Game Machine',
    'metrics.tech': 'Windows, Linux, macOS & Android',
    'metrics.free': 'Gratis & Open Source',
    'catalog.eyebrow': 'KATALOG LENGKAP · 27 JUDUL',
    'catalog.title': 'Jelajahi Semua Game Syubadubin',
    'catalog.lead':
      'Arahkan kursor untuk efek kedalaman 3D, saring berdasarkan genre atau platform, lalu klik kartu mana saja untuk melihat galeri screenshot dan fitur lengkapnya.',
    'catalog.searchPlaceholder': 'Cari game, genre, karakter, lokasi...',
    'catalog.empty': 'Tidak ada game yang cocok dengan pencarianmu.',
    'catalog.reset': 'Tampilkan Semua 27 Game',
    'filter.all': 'Semua',
    'filter.openworld': '3D & Eksplorasi',
    'filter.action': 'Aksi & Pertarungan',
    'filter.strategy': 'Strategi & Simulasi',
    'filter.kids': 'Anak & Kreatif',
    'filter.arcade': 'Arcade & Co-op',
    'about.eyebrow': 'TENTANG STUDIO',
    'about.title': 'Imajinasi Tanpa Batas Usia',
    'about.motto': 'Dari Bogor untuk Dunia 🇮🇩',
    'about.p1':
      '<strong>Syubadubin Studios</strong> adalah studio game indie dari <strong>Bogor, Jawa Barat</strong> yang didirikan oleh <strong>Ariana Mischa Fadhila</strong> — membuktikan bahwa ide game luar biasa bisa lahir dari siapa saja, di usia berapa saja.',
    'about.p2':
      'Bersama <strong>Raihanna Feyza Jasmine</strong>, kami meramu budaya Nusantara, cerita rakyat, kehidupan kampung sehari-hari, hingga humor lokal menjadi game lintas platform yang seru, ramah keluarga, dan bisa dimainkan siapa saja secara gratis.',
    'about.pillar1Title': 'Kaya Budaya Nusantara',
    'about.pillar1Desc': 'Dari wayang, batik, gamelan, dan pamali gunung hingga angkot Bogor & warung kampung.',
    'about.pillar2Title': 'Lintas Platform .NET 10',
    'about.pillar2Desc': 'Berjalan mulus di Windows, Linux, macOS, serta banyak judul hadir di Android & iOS.',
    'about.pillar3Title': 'Dwibahasa ID & EN',
    'about.pillar3Desc': 'Sebagian besar game bisa dimainkan dalam Bahasa Indonesia maupun Bahasa Inggris.',
    'about.pillar4Title': 'Aman & Bebas Pay-to-Win',
    'about.pillar4Desc': 'Tanpa gacha berbayar, bisa dimainkan offline, dan terbuka di GitHub untuk komunitas.',
    'support.eyebrow': 'DONASI & DUKUNGAN',
    'support.title': 'Dukung Perjalanan Syubadubin Studios',
    'support.desc':
      'Seluruh 27 game kami tersedia <strong>gratis dan open source</strong>. Kamu bisa mendukung pengembangan game Nusantara berikutnya dengan berdonasi lewat <strong>PayPal</strong> — cukup klik tombol di bawah atau scan QR di samping!',
    'support.qrHint': 'Scan QR dengan kamera ponsel atau klik langsung tombol Donasi PayPal.',
    'support.donate': 'Donasi via PayPal',
    'support.qrOverlay': 'Scan QR atau Klik untuk Donasi PayPal ↗',
    'support.github': 'Kunjungi GitHub Kami',
    'footer.made': 'Dibuat dengan bangga di Bogor, Indonesia 🇮🇩',
    'modal.platforms': 'Platform',
    'modal.creators': 'Kreator',
    'modal.features': 'Fitur Utama',
    'status.preview': 'Preview',
    'status.early': 'Tahap Awal',
    'status.prototype': 'Prototipe',
    'card.shots': 'foto',
    'card.detail': 'Galeri & Info',
    'card.download': 'Unduh'
  },
  en: {
    'nav.stage': '3D Stage',
    'nav.catalog': '27 Games',
    'nav.about': 'Studio',
    'nav.support': 'Donate',
    'nav.eyebrow': 'SYUBADUBIN STUDIOS · BOGOR',
    'hero.eyebrow': 'BOGOR, INDONESIA · 27 INDIE GAMES · .NET 10',
    'hero.titleLine1': 'Game Worlds of',
    'hero.subtitle':
      'Created with imagination, built for fun. Drag the interactive 3D showcase below or explore all 27 free Indonesian-inspired games with screenshots and downloads.',
    'stage.featured': 'Featured',
    'stage.all': 'All Games',
    'stage.hint': 'Drag 3D cards · Click center for gallery',
    'cta.inspect': 'Details & Gallery',
    'cta.download': 'Free Download',
    'cta.downloadRelease': 'Download Latest Release',
    'cta.viewRepo': 'GitHub Repository',
    'metrics.games': 'Original Nusantara Games',
    'metrics.arcade': 'Titles in Game Machine',
    'metrics.tech': 'Windows, Linux, macOS & Android',
    'metrics.free': 'Free & Open Source',
    'catalog.eyebrow': 'COMPLETE CATALOG · 27 TITLES',
    'catalog.title': 'Explore Every Syubadubin Game',
    'catalog.lead':
      'Hover over cards for live 3D depth tilt, filter by genre or platform, and click any game to open its full multi-screenshot gallery and feature breakdown.',
    'catalog.searchPlaceholder': 'Search game, genre, hero, region...',
    'catalog.empty': 'No games match your current search or filter.',
    'catalog.reset': 'Show All 27 Games',
    'filter.all': 'All',
    'filter.openworld': '3D & Exploration',
    'filter.action': 'Action & Fighting',
    'filter.strategy': 'Strategy & Sim',
    'filter.kids': 'Kids & Creative',
    'filter.arcade': 'Arcade & Co-op',
    'about.eyebrow': 'ABOUT THE STUDIO',
    'about.title': 'Imagination Has No Age Limit',
    'about.motto': 'From Bogor to the World 🇮🇩',
    'about.p1':
      '<strong>Syubadubin Studios</strong> is an indie game studio based in <strong>Bogor, West Java, Indonesia</strong>, founded by <strong>Ariana Mischa Fadhila</strong> — proving great game ideas can come from anyone, at any age.',
    'about.p2':
      'Together with <strong>Raihanna Feyza Jasmine</strong>, we weave Indonesian culture, folklore, kampung daily life and humor into vibrant cross-platform games that anyone can enjoy for free.',
    'about.pillar1Title': 'Rich Indonesian Culture',
    'about.pillar1Desc': 'From wayang, batik, gamelan and mountain pamali to Bogor angkot & neighborhood warungs.',
    'about.pillar2Title': '.NET 10 Cross-Platform',
    'about.pillar2Desc': 'Built for Windows, Linux and macOS, with many titles also playable on Android & iOS.',
    'about.pillar3Title': 'Bilingual ID & EN',
    'about.pillar3Desc': 'Most games let you switch seamlessly between Bahasa Indonesia and English.',
    'about.pillar4Title': 'Safe & Zero Pay-to-Win',
    'about.pillar4Desc': 'No paid gacha, offline-friendly by design and openly hosted on GitHub.',
    'support.eyebrow': 'DONATE & SUPPORT',
    'support.title': 'Support Syubadubin Studios',
    'support.desc':
      'All 27 of our games are <strong>free and open source</strong>. Help us build the next Indonesian indie adventure by donating via <strong>PayPal</strong> — click the button below or scan the QR code!',
    'support.qrHint': 'Scan the QR code with your phone camera or click the PayPal button directly.',
    'support.donate': 'Donate via PayPal',
    'support.qrOverlay': 'Scan QR or Click to Donate via PayPal ↗',
    'support.github': 'Visit Our GitHub',
    'footer.made': 'Proudly made in Bogor, Indonesia 🇮🇩',
    'modal.platforms': 'Platforms',
    'modal.creators': 'Creators',
    'modal.features': 'Key Features',
    'status.preview': 'Preview',
    'status.early': 'Early Dev',
    'status.prototype': 'Prototype',
    'card.shots': 'shots',
    'card.detail': 'Gallery & Info',
    'card.download': 'Download'
  }
};

/* ============================================================
   STATE
   ============================================================ */
const state = {
  lang: localStorage.getItem('syuba-lang') === 'en' ? 'en' : 'id',
  deckScope: 'featured',
  stageIndex: 0,
  autoOrbit: true,
  category: 'all',
  androidOnly: false,
  search: '',
  modalGame: null,
  modalPhotoIndex: 0
};

const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scene3d = initScene3D(document.getElementById('webgl-canvas'));

const t = (key) => I18N[state.lang]?.[key] || I18N.id[key] || key;

function getDeckGames() {
  return state.deckScope === 'featured'
    ? GAMES.filter((g) => g.featured)
    : GAMES;
}

function formatStatus(status) {
  if (!status) return '';
  return t(`status.${status}`);
}

function renderPlatformChips(platforms) {
  return platforms
    .map((p) => {
      const mobileClass = p === 'Android' || p === 'iOS' ? ' is-mobile' : '';
      return `<span class="platform-chip${mobileClass}">${p}</span>`;
    })
    .join('');
}

/* ============================================================
   LANGUAGE SWITCHER
   ============================================================ */
function applyLanguage(lang) {
  state.lang = lang;
  localStorage.setItem('syuba-lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.lang === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const value = t(key);
    if (value.includes('<strong>')) {
      el.innerHTML = value;
    } else {
      el.textContent = value;
    }
  });

  const searchInput = document.getElementById('catalog-search');
  if (searchInput) searchInput.placeholder = t('catalog.searchPlaceholder');

  renderStageDeck();
  renderCatalog();
  if (state.modalGame) {
    populateModal(state.modalGame, state.modalPhotoIndex);
  }
}

/* ============================================================
   TRUE 3D ORBITAL COVERFLOW STAGE
   ============================================================ */
const stageViewport = document.getElementById('stage-viewport');
const stageTrack = document.getElementById('stage-track');
const stageDots = document.getElementById('stage-dots');
let autoOrbitTimer = null;

function renderStageDeck() {
  const deck = getDeckGames();
  if (state.stageIndex >= deck.length) state.stageIndex = 0;

  document.getElementById('featured-count-chip').textContent = GAMES.filter((g) => g.featured).length;
  document.getElementById('all-count-chip').textContent = GAMES.length;

  stageTrack.innerHTML = deck
    .map((game, i) => {
      const cover = game.cover[state.lang] || game.cover.id;
      return `
        <article class="cartridge-3d" data-index="${i}" data-id="${game.id}" style="--card-accent: ${game.accent}">
          <div class="cartridge-shell">
            <div class="cartridge-core">
              <img class="cartridge-img" src="${cover}" alt="${game.title}" loading="${i < 3 ? 'eager' : 'lazy'}" draggable="false" />
              <div class="cartridge-scrim"></div>
              <div class="cartridge-glare"></div>
              <div class="cartridge-float-top">
                <span class="cartridge-chip">${game.version}</span>
                <span class="cartridge-chip">${game.gallery.length} ${t('card.shots')}</span>
              </div>
              <div class="cartridge-float-bottom">
                <span class="cartridge-genre">${game.genre[state.lang]}</span>
                <h3 class="cartridge-title">${game.title}</h3>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  // Render indicator dots (max compact when 27)
  stageDots.innerHTML = deck
    .map(
      (game, i) =>
        `<button type="button" class="stage-dot${i === state.stageIndex ? ' is-active' : ''}" data-dot="${i}" aria-label="${game.title}"></button>`
    )
    .join('');

  bindStageCartridgeEvents();
  layoutStage3D(0);
  updateSpotlightHUD();
}

function wrapDelta(index, active, length) {
  let d = index - active;
  if (d > length / 2) d -= length;
  if (d < -length / 2) d += length;
  return d;
}

function layoutStage3D(dragOffsetPx = 0) {
  const deck = getDeckGames();
  const cards = stageTrack.querySelectorAll('.cartridge-3d');
  const vw = stageViewport.clientWidth || 1000;
  const compact = vw < 768;
  const spreadX = compact ? vw * 0.44 : Math.min(340, vw * 0.29);
  const dragShift = dragOffsetPx / spreadX;

  cards.forEach((card, i) => {
    const d = wrapDelta(i, state.stageIndex, deck.length) + dragShift;
    const absD = Math.abs(d);
    const visible = absD <= (compact ? 2.2 : 3.2);

    const tx = d * spreadX;
    const tz = -Math.min(absD, 3.5) * (compact ? 140 : 190);
    const ry = Math.max(-52, Math.min(52, -d * (compact ? 26 : 30)));
    const scale = Math.max(0.62, 1 - absD * 0.13);
    const opacity = visible ? Math.max(0, 1 - absD * 0.3) : 0;

    card.style.transform = `translate3d(${tx}px, 0px, ${tz}px) rotateY(${ry}deg) scale(${scale})`;
    card.style.opacity = opacity.toFixed(3);
    card.style.zIndex = String(Math.round(50 - absD * 10));
    card.style.pointerEvents = visible ? 'auto' : 'none';
    card.classList.toggle('is-center', absD < 0.35);

    if (absD >= 0.35) {
      const shell = card.querySelector('.cartridge-shell');
      if (shell) shell.style.transform = '';
    }
  });
}

function updateSpotlightHUD() {
  const deck = getDeckGames();
  const game = deck[state.stageIndex];
  if (!game) return;

  document.documentElement.style.setProperty('--accent', game.accent);
  document.documentElement.style.setProperty('--accent-glow', `${game.accent}44`);
  scene3d.setAccent(game.accent);

  const pad = (n) => String(n).padStart(2, '0');
  document.getElementById('hud-index').textContent = `${pad(state.stageIndex + 1)} / ${pad(deck.length)}`;
  document.getElementById('hud-genre').textContent = game.genre[state.lang];
  document.getElementById('hud-version').textContent = game.version;
  document.getElementById('hud-title').textContent = game.title;
  document.getElementById('hud-tagline').textContent = `“${game.tagline[state.lang]}”`;
  document.getElementById('hud-desc').textContent = game.summary[state.lang];
  document.getElementById('hud-platforms').innerHTML = renderPlatformChips(game.platforms);
  document.getElementById('hud-download').href = game.releaseUrl;

  const statusEl = document.getElementById('hud-status');
  if (game.status) {
    statusEl.hidden = false;
    statusEl.textContent = formatStatus(game.status);
  } else {
    statusEl.hidden = true;
  }

  stageDots.querySelectorAll('.stage-dot').forEach((dot, i) => {
    dot.classList.toggle('is-active', i === state.stageIndex);
  });
}

function goToStage(nextIndex) {
  const len = getDeckGames().length;
  state.stageIndex = ((nextIndex % len) + len) % len;
  layoutStage3D(0);
  updateSpotlightHUD();
}

function bindStageCartridgeEvents() {
  stageTrack.querySelectorAll('.cartridge-3d').forEach((card) => {
    // 3D dynamic pitch/yaw tilt & specular glare on active center cartridge
    if (!isTouchDevice && !reducedMotion) {
      card.addEventListener('pointermove', (e) => {
        if (!card.classList.contains('is-center') || stageViewport.classList.contains('is-dragging')) return;
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 14;
        const ry = (px - 0.5) * 16;

        const shell = card.querySelector('.cartridge-shell');
        if (shell) {
          shell.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(14px)`;
        }
        card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      });

      card.addEventListener('pointerleave', () => {
        const shell = card.querySelector('.cartridge-shell');
        if (shell) shell.style.transform = '';
      });
    }
  });
}

// Drag & click gesture on 3D viewport
let dragStartX = 0;
let dragDeltaX = 0;
let isPointerDown = false;
let didDrag = false;

stageViewport.addEventListener('pointerdown', (e) => {
  isPointerDown = true;
  didDrag = false;
  dragStartX = e.clientX;
  dragDeltaX = 0;
  stageViewport.classList.add('is-dragging');
  stopAutoOrbit();
});

window.addEventListener('pointermove', (e) => {
  if (!isPointerDown) return;
  dragDeltaX = e.clientX - dragStartX;
  if (Math.abs(dragDeltaX) > 10) didDrag = true;
  layoutStage3D(dragDeltaX);
});

window.addEventListener('pointerup', () => {
  if (!isPointerDown) return;
  isPointerDown = false;
  stageViewport.classList.remove('is-dragging');

  if (Math.abs(dragDeltaX) > 65) {
    goToStage(state.stageIndex + (dragDeltaX < 0 ? 1 : -1));
  } else {
    layoutStage3D(0);
  }
  dragDeltaX = 0;
  if (state.autoOrbit) startAutoOrbit();
});

stageTrack.addEventListener('click', (e) => {
  if (didDrag) return;
  const card = e.target.closest('.cartridge-3d');
  if (!card) return;
  const idx = Number(card.dataset.index);
  if (idx === state.stageIndex) {
    const game = getDeckGames()[idx];
    if (game) openModal(game);
  } else {
    goToStage(idx);
  }
});

stageDots.addEventListener('click', (e) => {
  const dot = e.target.closest('.stage-dot');
  if (!dot) return;
  goToStage(Number(dot.dataset.dot));
});

stageViewport.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') {
    e.preventDefault();
    goToStage(state.stageIndex + 1);
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    goToStage(state.stageIndex - 1);
  } else if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    const game = getDeckGames()[state.stageIndex];
    if (game) openModal(game);
  }
});

function startAutoOrbit() {
  stopAutoOrbit();
  if (!state.autoOrbit || reducedMotion) return;
  autoOrbitTimer = window.setInterval(() => {
    if (!document.hidden && !state.modalGame && !isPointerDown) {
      goToStage(state.stageIndex + 1);
    }
  }, 4800);
}

function stopAutoOrbit() {
  if (autoOrbitTimer) {
    clearInterval(autoOrbitTimer);
    autoOrbitTimer = null;
  }
}

document.getElementById('stage-prev').addEventListener('click', () => {
  goToStage(state.stageIndex - 1);
  if (state.autoOrbit) startAutoOrbit();
});

document.getElementById('stage-next').addEventListener('click', () => {
  goToStage(state.stageIndex + 1);
  if (state.autoOrbit) startAutoOrbit();
});

document.getElementById('stage-auto').addEventListener('click', (e) => {
  state.autoOrbit = !state.autoOrbit;
  e.currentTarget.classList.toggle('is-active', state.autoOrbit);
  if (state.autoOrbit) startAutoOrbit();
  else stopAutoOrbit();
});

document.getElementById('hud-inspect').addEventListener('click', () => {
  const game = getDeckGames()[state.stageIndex];
  if (game) openModal(game);
});

document.querySelectorAll('.scope-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const scope = btn.dataset.scope;
    if (scope === state.deckScope) return;
    state.deckScope = scope;
    state.stageIndex = 0;
    document.querySelectorAll('.scope-btn').forEach((b) => {
      const active = b.dataset.scope === scope;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderStageDeck();
  });
});

window.addEventListener('resize', () => layoutStage3D(0), { passive: true });

/* ============================================================
   27-GAME ASYMMETRICAL BENTO CATALOG + 3D HOVER TILT
   ============================================================ */
const catalogGrid = document.getElementById('catalog-grid');
const catalogCounter = document.getElementById('catalog-counter');
const catalogEmpty = document.getElementById('catalog-empty');

function getFilteredGames() {
  const q = state.search.trim().toLowerCase();
  return GAMES.filter((g) => {
    if (state.category !== 'all' && !g.categories.includes(state.category)) return false;
    if (state.androidOnly && !g.platforms.includes('Android')) return false;
    if (q) {
      const hay = [
        g.title,
        g.repo,
        g.genre.id,
        g.genre.en,
        g.tagline.id,
        g.tagline.en,
        g.summary.id,
        g.summary.en,
        g.platforms.join(' ')
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

function renderCatalog() {
  const list = getFilteredGames();
  catalogCounter.textContent = `${list.length} / ${GAMES.length}`;

  if (list.length === 0) {
    catalogGrid.innerHTML = '';
    catalogEmpty.hidden = false;
    return;
  }

  catalogEmpty.hidden = true;
  const allowWide = state.category === 'all' && !state.androidOnly && !state.search.trim();

  catalogGrid.innerHTML = list
    .map((game) => {
      const cover = game.cover[state.lang] || game.cover.id;
      const wideClass = allowWide && game.bentoSize === 'wide' ? ' is-wide' : '';
      const statusHtml = game.status
        ? `<span class="status-badge">${formatStatus(game.status)}</span>`
        : '';

      return `
        <div class="game-card-wrap${wideClass}" data-game-id="${game.id}" style="--card-accent: ${game.accent}">
          <article class="game-card-shell tilt-card">
            <div class="game-card-core">
              <div class="tilt-glare" aria-hidden="true"></div>

              <div class="card-media" data-open-modal="${game.id}">
                <img src="${cover}" alt="${game.title}" loading="lazy" />
                <div class="card-media-gradient"></div>
                <div class="card-top-badges">
                  <span class="card-pill">${game.version}</span>
                  ${statusHtml}
                </div>
                <span class="card-shots-badge">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2"/>
                    <circle cx="8.5" cy="10.5" r="1.5"/>
                    <path d="M21 16l-5-5-6 6"/>
                  </svg>
                  ${game.gallery.length} ${t('card.shots')}
                </span>
              </div>

              <div class="card-body">
                <span class="card-genre">${game.genre[state.lang]}</span>
                <h3 class="card-title">${game.title}</h3>
                <p class="card-tagline">“${game.tagline[state.lang]}”</p>
                <p class="card-summary">${game.summary[state.lang]}</p>

                <div class="card-footer">
                  <div class="platform-row">${renderPlatformChips(game.platforms)}</div>
                  <div class="card-actions">
                    <button type="button" class="card-btn card-btn-accent" data-open-modal="${game.id}">
                      ${t('card.detail')}
                    </button>
                    <a href="${game.releaseUrl}" target="_blank" rel="noopener noreferrer" class="card-btn">
                      ${t('card.download')} ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      `;
    })
    .join('');

  attachTiltHandlers(catalogGrid.querySelectorAll('.tilt-card'));
}

function attachTiltHandlers(elements) {
  if (isTouchDevice || reducedMotion) return;

  elements.forEach((el) => {
    let rafId = null;

    el.addEventListener('pointermove', (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const rx = (0.5 - py) * 10;
        const ry = (px - 0.5) * 11;

        el.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
        el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      });
    });

    el.addEventListener('pointerleave', () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      el.style.transform = '';
    });
  });
}

// Attach 3D tilt to Studio Emblem & Donate QR cards too
attachTiltHandlers(
  [document.getElementById('studio-emblem-card'), document.getElementById('donate-qr-card')].filter(Boolean)
);

// Filter & Search bindings
document.getElementById('catalog-search').addEventListener('input', (e) => {
  state.search = e.target.value;
  renderCatalog();
});

document.getElementById('category-filters').addEventListener('click', (e) => {
  const pill = e.target.closest('.filter-pill');
  if (!pill) return;
  state.category = pill.dataset.cat;
  document.querySelectorAll('.filter-pill').forEach((p) => {
    p.classList.toggle('is-active', p === pill);
  });
  renderCatalog();
});

document.getElementById('android-filter').addEventListener('click', (e) => {
  state.androidOnly = !state.androidOnly;
  e.currentTarget.setAttribute('aria-pressed', String(state.androidOnly));
  renderCatalog();
});

document.getElementById('reset-filters').addEventListener('click', () => {
  state.category = 'all';
  state.androidOnly = false;
  state.search = '';
  document.getElementById('catalog-search').value = '';
  document.getElementById('android-filter').setAttribute('aria-pressed', 'false');
  document.querySelectorAll('.filter-pill').forEach((p) => {
    p.classList.toggle('is-active', p.dataset.cat === 'all');
  });
  renderCatalog();
});

catalogGrid.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-open-modal]');
  if (!trigger) return;
  const game = GAMES.find((g) => g.id === trigger.dataset.openModal);
  if (game) openModal(game);
});

/* ============================================================
   GAME INSPECTOR MODAL + MULTI-SCREENSHOT GALLERY + LIGHTBOX
   ============================================================ */
const modalEl = document.getElementById('game-modal');
const lightboxEl = document.getElementById('lightbox');

function openModal(game) {
  state.modalGame = game;
  state.modalPhotoIndex = 0;
  populateModal(game, 0);
  modalEl.classList.add('is-open');
  modalEl.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  scene3d.setAccent(game.accent);
}

function closeModal() {
  modalEl.classList.remove('is-open');
  modalEl.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  state.modalGame = null;
}

function populateModal(game, photoIdx) {
  state.modalPhotoIndex = photoIdx;
  document.getElementById('modal-genre').textContent = game.genre[state.lang];
  document.getElementById('modal-version').textContent = game.version;
  document.getElementById('modal-title').textContent = game.title;
  document.getElementById('modal-tagline').textContent = `“${game.tagline[state.lang]}”`;
  document.getElementById('modal-summary').textContent = game.summary[state.lang];
  document.getElementById('modal-platforms').innerHTML = renderPlatformChips(game.platforms);
  document.getElementById('modal-creators').textContent = game.creators;
  document.getElementById('modal-download').href = game.releaseUrl;
  document.getElementById('modal-repo').href = game.repoUrl;

  const statusEl = document.getElementById('modal-status');
  if (game.status) {
    statusEl.hidden = false;
    statusEl.textContent = formatStatus(game.status);
  } else {
    statusEl.hidden = true;
  }

  document.getElementById('modal-features').innerHTML = game.features[state.lang]
    .map((f) => `<li>${f}</li>`)
    .join('');

  const thumbsEl = document.getElementById('modal-thumbs');
  thumbsEl.innerHTML = game.gallery
    .map(
      (item, idx) => `
        <button type="button" class="gallery-thumb${idx === photoIdx ? ' is-active' : ''}" data-photo="${idx}" aria-label="${item.caption[state.lang]}">
          <img src="${item.url}" alt="${item.caption[state.lang]}" loading="lazy" />
        </button>
      `
    )
    .join('');

  showModalPhoto(photoIdx);
}

function showModalPhoto(idx) {
  const game = state.modalGame;
  if (!game) return;
  const len = game.gallery.length;
  state.modalPhotoIndex = ((idx % len) + len) % len;
  const photo = game.gallery[state.modalPhotoIndex];

  const mainImg = document.getElementById('modal-main-img');
  mainImg.src = photo.url;
  mainImg.alt = photo.caption[state.lang];
  document.getElementById('modal-caption').textContent = `${state.modalPhotoIndex + 1}/${len} — ${photo.caption[state.lang]}`;

  document.querySelectorAll('#modal-thumbs .gallery-thumb').forEach((btn, i) => {
    btn.classList.toggle('is-active', i === state.modalPhotoIndex);
  });
}

function openLightbox() {
  const game = state.modalGame;
  if (!game) return;
  const photo = game.gallery[state.modalPhotoIndex];
  document.getElementById('lightbox-img').src = photo.url;
  document.getElementById('lightbox-img').alt = photo.caption[state.lang];
  document.getElementById('lightbox-caption').textContent = `${game.title} — ${photo.caption[state.lang]}`;
  lightboxEl.classList.add('is-open');
  lightboxEl.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  lightboxEl.classList.remove('is-open');
  lightboxEl.setAttribute('aria-hidden', 'true');
}

document.getElementById('modal-close').addEventListener('click', closeModal);
modalEl.addEventListener('click', (e) => {
  if (e.target === modalEl) closeModal();
});
document.getElementById('gallery-prev').addEventListener('click', () => showModalPhoto(state.modalPhotoIndex - 1));
document.getElementById('gallery-next').addEventListener('click', () => showModalPhoto(state.modalPhotoIndex + 1));
document.getElementById('gallery-zoom').addEventListener('click', openLightbox);
document.getElementById('modal-main-img').addEventListener('click', openLightbox);
document.getElementById('modal-thumbs').addEventListener('click', (e) => {
  const btn = e.target.closest('.gallery-thumb');
  if (btn) showModalPhoto(Number(btn.dataset.photo));
});

document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
lightboxEl.addEventListener('click', (e) => {
  if (e.target === lightboxEl) closeLightbox();
});

window.addEventListener('keydown', (e) => {
  if (lightboxEl.classList.contains('is-open')) {
    if (e.key === 'Escape') closeLightbox();
    return;
  }
  if (!state.modalGame) return;
  if (e.key === 'Escape') closeModal();
  else if (e.key === 'ArrowRight') showModalPhoto(state.modalPhotoIndex + 1);
  else if (e.key === 'ArrowLeft') showModalPhoto(state.modalPhotoIndex - 1);
});

/* ============================================================
   FLUID ISLAND MOBILE OVERLAY + INTERSECTION OBSERVER REVEALS
   ============================================================ */
const menuToggle = document.getElementById('menu-toggle');
const mobileOverlay = document.getElementById('mobile-overlay');

function setMobileMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileOverlay.classList.toggle('is-open', open);
  mobileOverlay.setAttribute('aria-hidden', String(!open));
  document.body.classList.toggle('modal-open', open);
}

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  setMobileMenu(!isOpen);
});

mobileOverlay.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMobileMenu(false));
});

// Language button clicks
document.querySelectorAll('.lang-btn').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

// GPU-Safe Scroll Reveals via IntersectionObserver
const revealEls = Array.from(document.querySelectorAll('.reveal'));
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.01, rootMargin: '80px 0px 80px 0px' }
);

revealEls.forEach((el) => revealObserver.observe(el));

// Immediately reveal any elements already inside viewport (e.g. direct hash jump)
const revealVisibleNow = () => {
  const vh = window.innerHeight || 900;
  revealEls.forEach((el) => {
    if (el.classList.contains('is-visible')) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < vh + 80 && rect.bottom > -80) {
      el.classList.add('is-visible');
      revealObserver.unobserve(el);
    }
  });
};
window.addEventListener('hashchange', () => setTimeout(revealVisibleNow, 120));
requestAnimationFrame(revealVisibleNow);

/* ============================================================
   BOOT
   ============================================================ */
applyLanguage(state.lang);
startAutoOrbit();

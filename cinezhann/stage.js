const FILMS = [
  {
    id: 'gece',
    name: 'Gece',
    tag: 'Neon · 7.2s',
    blurb: 'Power fails across a wet neon street at 100 BPM and the glowing GECE sign stutters back letter by letter. Built for v0.8.0 with dual-copy slant rain and 9:16 framing.',
    cmd: 'python3 scripts/make.py serve examples/gece',
    startAt: 4.55,
  },
  {
    id: 'simit',
    name: 'Simit',
    tag: 'Bosphorus · 21s',
    blurb: 'Cut-paper Bosphorus ferry morning cut to 9/8 time. Over 16 parallax depth sheets — sky, hills, five sea layers, ferry rail, tea glass, steam, and a thieving gull.',
    cmd: 'python3 scripts/make.py sheets examples/simit',
    startAt: 2.6,
  },
  {
    id: 'golge',
    name: 'Gölge',
    tag: 'Noir · 7.7s',
    blurb: 'A detective stops in a rain-slicked alley; his footsteps do not. Comic-book flash frames isolate the crimson envelope and TAK! sound lettering.',
    cmd: 'python3 scripts/make.py serve examples/golge',
    startAt: 3.1,
  },
  {
    id: 'turna',
    name: 'Turna',
    tag: 'Origami · 17s',
    blurb: 'A folded paper crane on a sunlit desk turns into a paper plane, escapes out the open casement window, and unfolds over city rooftops.',
    cmd: 'python3 scripts/make.py serve examples/turna',
    startAt: 0.4,
  },
];

const CUSTOM_FILM_ID = 'custom';
const MAX_CUSTOM_LAYERS = 6;
const RECORD_DURATION_SEC = 5.0;

const $ = (id) => document.getElementById(id);
const frame = $('engine-frame');
const shell = $('stage-shell');
const stageFrame = $('stage-frame');
const orbitPad = $('orbit-pad');
const stageDropOverlay = $('stage-drop-overlay');
const loader = $('loader');
const loaderText = $('loader-text');
const scrub = $('scrub');
const shotsStrip = $('shots-strip');
const timecode = $('timecode');
const hudHint = $('hud-hint');
const hudTelemetry = $('hud-telemetry');
const btnResetHud = $('btn-reset-hud');
const btnPlay = $('btn-play');
const btnSound = $('btn-sound');
const btnLoop = $('btn-loop');
const btnExplode = $('btn-explode');
const btnTurntable = $('btn-turntable');
const btnRecord = $('btn-record-webm');
const recordLabel = $('record-label');
const recordStatus = $('record-status');

const customCard = $('custom-card');
const layerDropzone = $('layer-dropzone');
const layerFileInput = $('layer-file-input');
const customLayerList = $('custom-layer-list');
const btnSampleLayers = $('btn-sample-layers');
const btnClearLayers = $('btn-clear-layers');

const sl = {
  orbit: $('sl-orbit'),
  rise: $('sl-rise'),
  pull: $('sl-pull'),
  sheets: $('sl-sheets'),
  dof: $('sl-dof'),
};
const val = {
  orbit: $('val-orbit'),
  rise: $('val-rise'),
  pull: $('val-pull'),
  sheets: $('val-sheets'),
  dof: $('val-dof'),
};

const state = {
  filmId: 'gece',
  aspect: '16:9',
  playing: true,
  loop: true,
  soundOn: false,
  exploded: false,
  turntable: false,
  t: 0,
  total: 7.2,
  fps: 30,
  shots: [],
  ready: false,
  cam: { orbit: 0, rise: 0, pull: 1, sheets: 0, dof: 0 },
  tween: null,
  lastTick: performance.now(),
  turnPhase: 0,
  // Custom user-dropped PNG/JPG layers: [{ id, name, url, width, height, depth, fit }]
  customLayers: [],
  customFilmBlobUrl: null,
  customFilmSourceExport: '',
  // Active WebM recording session
  recording: null,
};

let audioCtx = null;
let audioBuf = null;
let audioSrc = null;
let audioLoading = false;
let loadSeq = 0;
let layerIdSeq = 0;

function activeFilm() {
  if (state.filmId === CUSTOM_FILM_ID) {
    const n = state.customLayers.length;
    return {
      id: CUSTOM_FILM_ID,
      name: 'Your Layers',
      tag: n ? `${n} layers` : 'Drop PNGs',
      blurb: `Live custom 3D stack (${n} local ${n === 1 ? 'image' : 'images'}) running inside the real cinezhann WebGL2 engine. Drag to orbit, tune each sheet's Z-depth, inspect the generated film.js, or export a 5s 3D WebM.`,
      cmd: 'python3 scripts/make.py serve my-custom-film',
      startAt: 0,
    };
  }
  return FILMS.find((f) => f.id === state.filmId) || FILMS[0];
}

function renderTabs() {
  const host = $('film-tabs');
  host.innerHTML = '';
  for (const f of FILMS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `film-tab ${f.id === state.filmId ? 'is-on' : ''}`;
    btn.innerHTML = `<span>${f.name}</span><small>${f.tag}</small>`;
    btn.onclick = () => {
      if (state.recording) return;
      if (f.id === state.filmId) return;
      state.filmId = f.id;
      loadFilm(f.startAt);
    };
    host.appendChild(btn);
  }

  const customBtn = document.createElement('button');
  customBtn.type = 'button';
  customBtn.id = 'tab-custom-layers';
  customBtn.className = `film-tab film-tab--custom ${state.filmId === CUSTOM_FILM_ID ? 'is-on' : ''}`;
  const count = state.customLayers.length;
  customBtn.innerHTML = `<span>+ Your Layers</span><small>${count ? `${count} PNG${count > 1 ? 's' : ''}` : 'Custom 3D'}</small>`;
  customBtn.onclick = () => {
    if (state.recording) return;
    if (state.customLayers.length > 0) {
      if (state.filmId !== CUSTOM_FILM_ID) {
        state.filmId = CUSTOM_FILM_ID;
        loadFilm(0, { autoExplode: true });
      }
    } else {
      void loadSampleCustomStack();
    }
  };
  host.appendChild(customBtn);

  customCard.classList.toggle('is-active', state.filmId === CUSTOM_FILM_ID);
  const f = activeFilm();
  $('film-blurb').textContent = f.blurb;
  $('cli-cmd').textContent = f.cmd;
}

function stopAudio() {
  if (audioSrc) {
    try {
      audioSrc.stop();
    } catch {
      // ignore
    }
    audioSrc = null;
  }
}

async function ensureAudio() {
  if (audioBuf || audioLoading || !state.ready) return;
  const win = frame.contentWindow;
  if (!win || typeof win.buildAudioBuffer !== 'function') return;
  audioLoading = true;
  $('sound-label').textContent = 'Synth…';
  try {
    audioBuf = await win.buildAudioBuffer();
  } catch (e) {
    console.warn('Audio synth unavailable:', e);
    audioBuf = null;
  } finally {
    audioLoading = false;
    updateSoundUi();
  }
}

function syncAudio() {
  stopAudio();
  if (!state.soundOn || !state.playing || !audioBuf || state.recording) return;
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') void audioCtx.resume();
  if (state.t >= audioBuf.duration - 0.02) return;
  audioSrc = audioCtx.createBufferSource();
  audioSrc.buffer = audioBuf;
  audioSrc.connect(audioCtx.destination);
  audioSrc.start(0, Math.max(0, state.t));
}

function updateSoundUi() {
  btnSound.classList.toggle('is-on', state.soundOn);
  $('sound-icon').textContent = state.soundOn ? '🔊' : '🔇';
  $('sound-label').textContent = audioLoading ? 'Synth…' : state.soundOn ? 'Sound On' : 'Sound';
}

function pushCameraToEngine() {
  const win = frame.contentWindow;
  if (!win || !win.STAGE) return;
  win.STAGE.orbit = state.cam.orbit;
  win.STAGE.rise = state.cam.rise;
  win.STAGE.pull = state.cam.pull;
  win.STAGE.sheets = state.cam.sheets;
  win.STAGE.apertureBoost = state.cam.dof;
}

function syncControls() {
  sl.orbit.value = String(state.cam.orbit);
  sl.rise.value = String(state.cam.rise);
  sl.pull.value = String(state.cam.pull);
  sl.sheets.value = String(state.cam.sheets);
  sl.dof.value = String(state.cam.dof);

  val.orbit.textContent = `${state.cam.orbit >= 0 ? '+' : ''}${state.cam.orbit.toFixed(0)}°`;
  val.rise.textContent = `${state.cam.rise >= 0 ? '+' : ''}${state.cam.rise.toFixed(0)}°`;
  val.pull.textContent = `${state.cam.pull.toFixed(2)}×`;
  val.sheets.textContent = `${Math.round(state.cam.sheets * 100)}%`;
  val.dof.textContent = state.cam.dof.toFixed(2);

  const offAxis =
    Math.abs(state.cam.orbit) > 0.5 ||
    Math.abs(state.cam.rise) > 0.5 ||
    Math.abs(state.cam.pull - 1) > 0.02 ||
    state.cam.sheets > 0.02;

  btnResetHud.hidden = !offAxis || Boolean(state.recording);
  if (state.recording) {
    const elapsed = Math.min(RECORD_DURATION_SEC, (performance.now() - state.recording.startedAt) / 1000);
    hudHint.innerHTML = `<span class="rec-dot"></span>REC 3D ORBIT · ${elapsed.toFixed(1)}s / ${RECORD_DURATION_SEC.toFixed(1)}s`;
  } else {
    hudHint.innerHTML = offAxis
      ? `<span class="pulse"></span>3D Orbit ${val.orbit.textContent} / ${val.rise.textContent} · sheets ${val.sheets.textContent}`
      : `<span class="pulse"></span>Drag stage to orbit 3D layers`;
  }

  btnExplode.classList.toggle('is-on', state.exploded);
  btnExplode.querySelector('span').textContent = state.exploded ? '✦ Back to 2D Cinema' : '✦ Explode 3D Layers';
  btnTurntable.classList.toggle('is-on', state.turntable);
}

function drawFrame() {
  const win = frame.contentWindow;
  if (!state.ready || !win || typeof win.renderAt !== 'function') return;
  pushCameraToEngine();
  const clamped = Math.max(0, Math.min(state.total - 1 / state.fps, state.t));
  win.renderAt(clamped, Math.round(clamped * state.fps));
  scrub.value = String(clamped);
  timecode.textContent = `${clamped.toFixed(2).padStart(5, '0')} / ${state.total.toFixed(2).padStart(5, '0')} s`;

  const segs = shotsStrip.querySelectorAll('.shot-seg');
  segs.forEach((el, idx) => {
    const s = state.shots[idx];
    const on = s && clamped >= s.start - 1e-4 && (idx === state.shots.length - 1 || clamped < s.end - 1e-4);
    el.classList.toggle('is-on', Boolean(on));
  });
}

function tweenCamera(target, duration = 560) {
  state.tween = {
    from: { ...state.cam },
    to: { ...state.cam, ...target },
    start: performance.now(),
    duration,
  };
}

function toggleExplode(force) {
  state.exploded = typeof force === 'boolean' ? force : !state.exploded;
  if (state.exploded) {
    tweenCamera({ orbit: 36, rise: 14, pull: 0.44, sheets: 1 });
  } else {
    state.turntable = false;
    tweenCamera({ orbit: 0, rise: 0, pull: 1, sheets: 0 });
  }
  syncControls();
}

function resetCamera() {
  state.exploded = false;
  state.turntable = false;
  tweenCamera({ orbit: 0, rise: 0, pull: 1, sheets: 0, dof: 0 }, 380);
  syncControls();
}

function renderDepthBars(meta) {
  const box = $('depth-bars');
  box.innerHTML = '';
  const depths = meta.depths || [];
  $('depth-summary').textContent = `${meta.pieceCount} pieces · ${depths.length} depths`;
  depths.forEach((d) => {
    const bar = document.createElement('div');
    bar.className = 'depth-bar';
    bar.style.height = `${Math.max(16, Math.round(14 + d * 86))}%`;
    bar.title = `Z-depth ${d.toFixed(2)}`;
    box.appendChild(bar);
  });
}

function renderShotStrip(shots, total) {
  shotsStrip.innerHTML = '';
  shots.forEach((s) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'shot-seg';
    btn.style.left = `${(s.start / total) * 100}%`;
    btn.style.width = `${((s.end - s.start) / total) * 100}%`;
    btn.textContent = s.id;
    btn.title = `${s.id} (${s.start.toFixed(1)}–${s.end.toFixed(1)} s)`;
    btn.onclick = () => {
      state.t = s.start;
      drawFrame();
      syncAudio();
    };
    shotsStrip.appendChild(btn);
  });
}

// ---------------------------------------------------------------- custom 3D layer builder
function sanitizeKey(name, idx) {
  const base = String(name || `layer_${idx + 1}`)
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9_]+/g, '_')
    .replace(/^_+/, '')
    .slice(0, 22);
  return `${base && /^[a-zA-Z_]/.test(base) ? base : `layer_${idx + 1}`}_${idx + 1}`;
}

function computeLayerBox(layer, index) {
  const CW = 1920;
  const CH = 1080;
  const w = Math.max(1, layer.width || CW);
  const h = Math.max(1, layer.height || CH);
  const scale = index === 0 ? Math.max(CW / w, CH / h) : Math.min(CW / w, CH / h);
  const bw = Math.round(w * scale);
  const bh = Math.round(h * scale);
  const bx = Math.round((CW - bw) / 2);
  const by = Math.round((CH - bh) / 2);
  return [bx, by, bw, bh];
}

function redistributeCustomDepths() {
  const n = state.customLayers.length;
  state.customLayers.forEach((layer, idx) => {
    const t = n <= 1 ? 0.5 : idx / (n - 1);
    layer.depth = +(0.12 + t * 0.78).toFixed(2);
  });
}

function buildCustomFilmSources() {
  const CW = 1920;
  const CH = 1080;
  const livePieces = [];
  const exportPieces = [];
  const floatLines = [];

  state.customLayers.forEach((layer, idx) => {
    const key = sanitizeKey(layer.name, idx);
    const box = computeLayerBox(layer, idx);
    const depth = +Number(layer.depth).toFixed(2);
    const z = idx;
    livePieces.push(
      `      ${key}: { src: ${JSON.stringify(layer.url)}, box: [${box.join(', ')}], canvas: [${CW}, ${CH}], depth: ${depth}, z: ${z} },`
    );
    exportPieces.push(
      `      ${key}: { src: ${JSON.stringify(`layers/${layer.name}`)}, box: [${box.join(', ')}], canvas: [${CW}, ${CH}], depth: ${depth}, z: ${z} },`
    );
    if (idx > 0) {
      const amp = (0.004 + idx * 0.0025).toFixed(4);
      const freq = (0.55 + idx * 0.18).toFixed(2);
      floatLines.push(`        $.${key}.y += Math.sin(t * ${freq} + ${idx}) * ${amp};`);
    }
  });

  const makeModule = (piecesBlock) => `// Generated live by cinezhann WebGL2 Custom Layer Builder
export default () => ({
  title: 'Custom 3D Layer Stack',
  size: [${CW}, ${CH}],
  fps: 30,
  look: {
    backdrop: '#080b13',
    vignette: 0.14,
    grain: 0.014,
    sheet: { ink: '#3dd6c4', line: 3, fill: 0.08 },
  },
  sets: {
    stage: {
      backdrop: '#080b13',
      pieces: {
${piecesBlock.join('\n')}
      },
    },
  },
  shots: [
    {
      id: 'drift',
      set: 'stage',
      from: 0,
      to: 8,
      act($, cam, t) {
        cam.focus = 0.55;
        cam.x = Math.sin(t * 0.785) * 0.032;
        cam.y = Math.cos(t * 0.785) * 0.014;
        cam.k = 1.02 + Math.sin(t * 0.785) * 0.035;
${floatLines.join('\n')}
      },
    },
  ],
});
`;

  return {
    liveSource: makeModule(livePieces),
    exportSource: makeModule(exportPieces),
  };
}

function renderCustomLayerList() {
  const list = state.customLayers;
  btnClearLayers.hidden = list.length === 0;
  customLayerList.hidden = list.length === 0;
  customLayerList.innerHTML = '';

  list.forEach((layer, idx) => {
    const row = document.createElement('div');
    row.className = 'clayer';
    row.innerHTML = `
      <img class="clayer__thumb" src="${layer.url}" alt="" />
      <div class="clayer__meta">
        <div class="clayer__top">
          <span class="clayer__name" title="${layer.name}">${idx + 1}. ${layer.name}</span>
          <span class="clayer__z">Z ${layer.depth.toFixed(2)}</span>
        </div>
        <input type="range" min="0.06" max="0.94" step="0.02" value="${layer.depth}" aria-label="Z-depth for ${layer.name}" />
      </div>
      <div class="clayer__acts">
        <button type="button" class="clayer__btn" data-act="up" title="Move deeper (back)" ${idx === 0 ? 'disabled' : ''}>↑</button>
        <button type="button" class="clayer__btn" data-act="down" title="Move nearer (front)" ${idx === list.length - 1 ? 'disabled' : ''}>↓</button>
        <button type="button" class="clayer__btn" data-act="del" title="Remove layer">×</button>
      </div>
    `;

    const range = row.querySelector('input[type="range"]');
    const zLabel = row.querySelector('.clayer__z');
    range.addEventListener('input', () => {
      layer.depth = Number(range.value);
      zLabel.textContent = `Z ${layer.depth.toFixed(2)}`;
    });
    range.addEventListener('change', () => {
      if (state.filmId === CUSTOM_FILM_ID) void loadFilm(state.t);
    });

    row.querySelector('[data-act="up"]').onclick = () => {
      if (idx === 0) return;
      [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
      redistributeCustomDepths();
      renderCustomLayerList();
      if (state.filmId === CUSTOM_FILM_ID) void loadFilm(state.t);
    };
    row.querySelector('[data-act="down"]').onclick = () => {
      if (idx >= list.length - 1) return;
      [list[idx + 1], list[idx]] = [list[idx], list[idx + 1]];
      redistributeCustomDepths();
      renderCustomLayerList();
      if (state.filmId === CUSTOM_FILM_ID) void loadFilm(state.t);
    };
    row.querySelector('[data-act="del"]').onclick = () => {
      const [removed] = list.splice(idx, 1);
      if (removed?.url?.startsWith('blob:')) URL.revokeObjectURL(removed.url);
      if (list.length === 0) {
        renderCustomLayerList();
        if (state.filmId === CUSTOM_FILM_ID) {
          state.filmId = 'gece';
          void loadFilm(FILMS[0].startAt);
        } else {
          renderTabs();
        }
        return;
      }
      redistributeCustomDepths();
      renderCustomLayerList();
      if (state.filmId === CUSTOM_FILM_ID) void loadFilm(state.t);
      else renderTabs();
    };

    customLayerList.appendChild(row);
  });
}

function readImageDimensions(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth || 1280, height: img.naturalHeight || 720 });
    img.onerror = () => reject(new Error('Unsupported or broken image'));
    img.src = url;
  });
}

async function addCustomFiles(fileList) {
  const files = [...(fileList || [])].filter((f) => /^image\/(png|jpeg|webp)$/i.test(f.type) || /\.(png|jpe?g|webp)$/i.test(f.name));
  if (!files.length) return;

  const room = Math.max(0, MAX_CUSTOM_LAYERS - state.customLayers.length);
  const picked = room > 0 ? files.slice(0, room) : files.slice(0, MAX_CUSTOM_LAYERS);
  if (room === 0) clearCustomLayers(false);

  for (const file of picked) {
    const url = URL.createObjectURL(file);
    try {
      const { width, height } = await readImageDimensions(url);
      state.customLayers.push({
        id: ++layerIdSeq,
        name: file.name || `layer-${layerIdSeq}.png`,
        url,
        width,
        height,
        depth: 0.5,
      });
    } catch {
      URL.revokeObjectURL(url);
    }
  }

  if (!state.customLayers.length) return;
  redistributeCustomDepths();
  renderCustomLayerList();
  state.filmId = CUSTOM_FILM_ID;
  await loadFilm(0, { autoExplode: true });
}

function clearCustomLayers(switchBack = true) {
  for (const l of state.customLayers) {
    if (l.url?.startsWith('blob:')) URL.revokeObjectURL(l.url);
  }
  state.customLayers = [];
  if (state.customFilmBlobUrl) {
    URL.revokeObjectURL(state.customFilmBlobUrl);
    state.customFilmBlobUrl = null;
  }
  renderCustomLayerList();
  if (switchBack && state.filmId === CUSTOM_FILM_ID) {
    state.filmId = 'gece';
    void loadFilm(FILMS[0].startAt);
  } else {
    renderTabs();
  }
}

// Procedural 4-layer transparent PNG demo stack so visitors can try Custom Layers in 1 click
function canvasToBlobUrl(canvas) {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(URL.createObjectURL(blob)), 'image/png');
  });
}

async function loadSampleCustomStack() {
  clearCustomLayers(false);
  const W = 1280;
  const H = 720;

  const makeLayer = async (name, depth, paint) => {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');
    paint(g, W, H);
    const url = await canvasToBlobUrl(c);
    return { id: ++layerIdSeq, name, url, width: W, height: H, depth };
  };

  // Layer 1 (Back): Twilight gradient sky + crescent moon + stars
  const sky = await makeLayer('01_twilight_sky.png', 0.12, (g) => {
    const grad = g.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#091124');
    grad.addColorStop(0.58, '#1a2748');
    grad.addColorStop(1, '#5a3856');
    g.fillStyle = grad;
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < 65; i++) {
      const sx = ((i * 211) % (W - 40)) + 20;
      const sy = ((i * 97) % 360) + 18;
      g.fillStyle = `rgba(255,244,218,${0.3 + (i % 5) * 0.14})`;
      g.beginPath();
      g.arc(sx, sy, i % 7 === 0 ? 2.3 : 1.3, 0, Math.PI * 2);
      g.fill();
    }
    const glow = g.createRadialGradient(930, 175, 16, 930, 175, 165);
    glow.addColorStop(0, 'rgba(255, 224, 168, 0.55)');
    glow.addColorStop(1, 'rgba(255, 224, 168, 0)');
    g.fillStyle = glow;
    g.fillRect(740, 0, 380, 360);
    g.fillStyle = '#fff0cc';
    g.beginPath();
    g.arc(930, 175, 58, 0, Math.PI * 2);
    g.fill();
  });

  // Layer 2 (Mid-Back): Layered blue-violet mountain ridge with transparent sky
  const ridge = await makeLayer('02_mountain_ridge.png', 0.38, (g) => {
    g.fillStyle = '#1d2744';
    g.beginPath();
    g.moveTo(0, H);
    g.lineTo(0, 445);
    g.lineTo(220, 330);
    g.lineTo(430, 410);
    g.lineTo(680, 275);
    g.lineTo(940, 390);
    g.lineTo(1140, 315);
    g.lineTo(W, 385);
    g.lineTo(W, H);
    g.closePath();
    g.fill();

    g.fillStyle = '#283354';
    g.beginPath();
    g.moveTo(0, H);
    g.lineTo(0, 520);
    g.lineTo(310, 430);
    g.lineTo(590, 495);
    g.lineTo(860, 405);
    g.lineTo(W, 485);
    g.lineTo(W, H);
    g.closePath();
    g.fill();
  });

  // Layer 3 (Mid-Front): Cut-paper golden pavilion & glowing windows
  const pavilion = await makeLayer('03_golden_arch.png', 0.65, (g) => {
    g.fillStyle = '#151929';
    g.fillRect(0, 565, W, H - 565);

    // Stylized silhouette pagoda/archway
    g.fillStyle = '#1c2136';
    g.fillRect(465, 315, 350, 260);
    // Curved roof eaves
    g.beginPath();
    g.moveTo(390, 330);
    g.quadraticCurveTo(640, 240, 890, 330);
    g.lineTo(855, 360);
    g.quadraticCurveTo(640, 305, 425, 360);
    g.closePath();
    g.fill();
    g.fillStyle = '#e8a04c';
    g.fillRect(435, 350, 410, 8);

    // Glowing amber arch cutout
    const archGlow = g.createRadialGradient(640, 485, 18, 640, 485, 130);
    archGlow.addColorStop(0, '#ffdf9b');
    archGlow.addColorStop(0.65, '#e8933c');
    archGlow.addColorStop(1, '#a94836');
    g.fillStyle = archGlow;
    g.beginPath();
    g.arc(640, 465, 76, Math.PI, 0);
    g.lineTo(716, 575);
    g.lineTo(564, 575);
    g.closePath();
    g.fill();
  });

  // Layer 4 (Front): Floating paper lanterns & foreground framing branch
  const lanterns = await makeLayer('04_paper_lanterns.png', 0.9, (g) => {
    const drawLantern = (x, y, s, color) => {
      const halo = g.createRadialGradient(x, y, 4, x, y, 76 * s);
      halo.addColorStop(0, 'rgba(255, 198, 108, 0.55)');
      halo.addColorStop(1, 'rgba(255, 198, 108, 0)');
      g.fillStyle = halo;
      g.beginPath();
      g.arc(x, y, 76 * s, 0, Math.PI * 2);
      g.fill();

      g.fillStyle = color;
      g.beginPath();
      g.ellipse(x, y, 24 * s, 32 * s, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#26141d';
      g.fillRect(x - 13 * s, y - 34 * s, 26 * s, 6 * s);
      g.fillRect(x - 10 * s, y + 29 * s, 20 * s, 5 * s);
      g.strokeStyle = '#e8a04c';
      g.lineWidth = 2.2 * s;
      g.beginPath();
      g.moveTo(x, y + 34 * s);
      g.lineTo(x, y + 54 * s);
      g.stroke();
    };

    drawLantern(230, 235, 1.25, '#ff6a85');
    drawLantern(340, 365, 0.9, '#f2a94c');
    drawLantern(1035, 255, 1.35, '#ff5c93');
    drawLantern(925, 410, 0.85, '#3dd6c4');

    // Foreground silhouette corners for crisp 3D depth parallax
    g.fillStyle = '#0c0f19';
    g.beginPath();
    g.moveTo(0, H);
    g.quadraticCurveTo(130, 560, 290, H);
    g.closePath();
    g.fill();
    g.beginPath();
    g.moveTo(W, H);
    g.quadraticCurveTo(1140, 540, 960, H);
    g.closePath();
    g.fill();
  });

  state.customLayers = [sky, ridge, pavilion, lanterns];
  renderCustomLayerList();
  state.filmId = CUSTOM_FILM_ID;
  await loadFilm(0, { autoExplode: true });
}

// ---------------------------------------------------------------- film loader
async function loadFilm(resumeAt, opts = {}) {
  const seq = ++loadSeq;
  state.ready = false;
  stopAudio();
  audioBuf = null;
  renderTabs();

  const isTall = state.aspect === '9:16';
  const W = isTall ? 720 : 1280;
  const H = isTall ? 1280 : 720;
  shell.dataset.aspect = state.aspect;
  $('meta-res').textContent = `${W}×${H}`;

  loader.classList.remove('is-hidden');
  loaderText.textContent = `Loading ${activeFilm().name} (${state.aspect}) into WebGL2…`;

  let filmParam = `../films/${state.filmId}/film.js`;
  if (state.filmId === CUSTOM_FILM_ID) {
    if (!state.customLayers.length) {
      state.filmId = 'gece';
      filmParam = `../films/gece/film.js`;
    } else {
      const { liveSource, exportSource } = buildCustomFilmSources();
      state.customFilmSourceExport = exportSource;
      if (state.customFilmBlobUrl) URL.revokeObjectURL(state.customFilmBlobUrl);
      state.customFilmBlobUrl = URL.createObjectURL(new Blob([liveSource], { type: 'text/javascript' }));
      filmParam = state.customFilmBlobUrl;
    }
  }

  const url = `./engine/film.html?stage=1&film=${encodeURIComponent(filmParam)}&w=${W}&h=${H}&scale=1&shutter=1`;
  frame.src = url;

  await new Promise((resolve) => {
    frame.onload = resolve;
  });
  if (seq !== loadSeq) return;

  try {
    const win = frame.contentWindow;
    await win.READY;
    if (seq !== loadSeq) return;

    const meta = win.STAGE_META;
    state.total = meta.total;
    state.fps = meta.fps;
    state.shots = meta.shots;
    state.t = typeof resumeAt === 'number' ? Math.min(resumeAt, Math.max(0, meta.total - 0.1)) : 0;
    state.ready = true;

    scrub.max = String(meta.total);
    scrub.step = String(1 / meta.fps);
    renderShotStrip(meta.shots, meta.total);
    renderDepthBars(meta);

    hudTelemetry.textContent = `WEBGL2 · ${state.aspect} · ${meta.depths.length} SHEETS · ${meta.fps} FPS`;
    loader.classList.add('is-hidden');
    drawFrame();
    if (opts.autoExplode) toggleExplode(true);
    if (state.soundOn) {
      await ensureAudio();
      syncAudio();
    }
  } catch (e) {
    loaderText.textContent = `Could not boot WebGL2 film: ${e?.message || e}`;
  }
}

// ---------------------------------------------------------------- 1-click 3D Orbit WebM Export
function easeInOutCubic(k) {
  const x = Math.max(0, Math.min(1, k));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function pickWebmMimeType() {
  if (typeof MediaRecorder === 'undefined') return null;
  const candidates = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'];
  return candidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';
}

function showRecordMessage(msg, isError = false) {
  recordStatus.hidden = false;
  recordStatus.style.color = isError ? '#ff7c96' : 'var(--teal)';
  recordStatus.textContent = msg;
}

function finishWebmRecording(cancelled = false) {
  const recState = state.recording;
  if (!recState) return;
  recState.cancelled = cancelled;
  try {
    if (recState.recorder.state !== 'inactive') recState.recorder.stop();
  } catch {
    // ignore
  }
}

function startWebmRecording() {
  if (state.recording) {
    finishWebmRecording(true);
    return;
  }
  if (!state.ready) return;

  const mimeType = pickWebmMimeType();
  const canvas = frame.contentDocument?.querySelector('canvas');
  if (mimeType === null || !canvas || typeof canvas.captureStream !== 'function') {
    showRecordMessage('WebM capture is not supported in this browser.', true);
    return;
  }

  let stream;
  let recorder;
  try {
    stream = canvas.captureStream(30);
    const opts = { videoBitsPerSecond: 6_000_000 };
    if (mimeType) opts.mimeType = mimeType;
    recorder = new MediaRecorder(stream, opts);
  } catch (e) {
    showRecordMessage(`Could not start WebM recorder: ${e?.message || e}`, true);
    return;
  }

  const saved = {
    cam: { ...state.cam },
    playing: state.playing,
    exploded: state.exploded,
    turntable: state.turntable,
  };

  state.tween = null;
  state.turntable = false;
  state.playing = true;
  btnPlay.textContent = '⏸';
  stopAudio();

  const chunks = [];
  const recState = {
    recorder,
    stream,
    chunks,
    startedAt: performance.now(),
    saved,
    cancelled: false,
  };
  state.recording = recState;

  btnRecord.classList.add('is-recording');
  recordLabel.textContent = `■ Stop (0.0s / ${RECORD_DURATION_SEC.toFixed(1)}s)`;
  showRecordMessage('Capturing live 3D WebGL2 orbit sweep…');

  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };

  recorder.onstop = () => {
    stream.getTracks().forEach((tr) => tr.stop());
    const wasCancelled = recState.cancelled;
    state.recording = null;

    state.cam = { ...saved.cam };
    state.playing = saved.playing;
    state.exploded = saved.exploded;
    state.turntable = saved.turntable;
    btnPlay.textContent = state.playing ? '⏸' : '▶';
    btnRecord.classList.remove('is-recording');
    recordLabel.textContent = 'Export 3D Orbit (WebM · 5s)';
    syncControls();
    drawFrame();

    if (wasCancelled || !chunks.length) {
      showRecordMessage('Recording cancelled.');
      setTimeout(() => {
        if (!state.recording) recordStatus.hidden = true;
      }, 2400);
      return;
    }

    const blob = new Blob(chunks, { type: recorder.mimeType || 'video/webm' });
    const url = URL.createObjectURL(blob);
    const fname = `cinezhann-${state.filmId}-${state.aspect.replace(':', 'x')}-3d-orbit.webm`;
    const a = document.createElement('a');
    a.href = url;
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10_000);

    const mb = (blob.size / (1024 * 1024)).toFixed(2);
    showRecordMessage(`✓ Saved ${fname} (${mb} MB)`);
    window.__LAST_WEBM_EXPORT__ = { filename: fname, bytes: blob.size, mimeType: blob.type };
  };

  // Prime frame 0 at 2D Cinema before starting stream
  state.cam = { orbit: 0, rise: 0, pull: 1, sheets: 0, dof: saved.cam.dof };
  drawFrame();
  recorder.start(250);
}

// ---------------------------------------------------------------- animation loop
function tick(now) {
  const dt = Math.min(0.1, (now - state.lastTick) / 1000);
  state.lastTick = now;

  let dirty = false;

  if (state.recording) {
    const elapsed = (now - state.recording.startedAt) / 1000;
    const p = Math.min(1, elapsed / RECORD_DURATION_SEC);

    // Seamless 5s choreography: 2D -> Exploded Left (-34°) -> Sweep Right (+36°) -> 2D Cinema
    if (elapsed < 0.85) {
      const k = easeInOutCubic(elapsed / 0.85);
      state.cam.orbit = -34 * k;
      state.cam.rise = 14 * k;
      state.cam.pull = 1 - 0.54 * k;
      state.cam.sheets = k;
    } else if (elapsed < 4.05) {
      const k = easeInOutCubic((elapsed - 0.85) / 3.2);
      state.cam.orbit = -34 + 70 * k;
      state.cam.rise = 14 - 3 * Math.sin(k * Math.PI);
      state.cam.pull = 0.46;
      state.cam.sheets = 1;
    } else {
      const k = easeInOutCubic((elapsed - 4.05) / 0.95);
      state.cam.orbit = 36 * (1 - k);
      state.cam.rise = 14 * (1 - k);
      state.cam.pull = 0.46 + 0.54 * k;
      state.cam.sheets = 1 - k;
    }

    recordLabel.textContent = `■ Stop (${Math.min(RECORD_DURATION_SEC, elapsed).toFixed(1)}s / ${RECORD_DURATION_SEC.toFixed(1)}s)`;
    syncControls();
    dirty = true;

    if (p >= 1) {
      finishWebmRecording(false);
    }
  } else {
    if (state.tween) {
      const k = Math.min(1, (now - state.tween.start) / state.tween.duration);
      const e = 1 - Math.pow(1 - k, 3);
      for (const key of Object.keys(state.cam)) {
        state.cam[key] = state.tween.from[key] + (state.tween.to[key] - state.tween.from[key]) * e;
      }
      if (k >= 1) state.tween = null;
      syncControls();
      dirty = true;
    }

    if (state.turntable && !state.tween) {
      state.turnPhase += dt * 0.85;
      state.cam.orbit = Math.sin(state.turnPhase) * 44;
      state.cam.rise = 13 + Math.cos(state.turnPhase * 0.7) * 5;
      state.cam.pull = Math.min(state.cam.pull, 0.56);
      state.cam.sheets = Math.max(state.cam.sheets, 0.95);
      syncControls();
      dirty = true;
    }
  }

  if (state.ready && state.playing) {
    state.t += dt;
    if (state.t >= state.total) {
      if (state.loop) {
        state.t = state.t % state.total;
        syncAudio();
      } else {
        state.t = state.total - 1 / state.fps;
        state.playing = false;
        btnPlay.textContent = '▶';
        stopAudio();
      }
    }
    dirty = true;
  }

  if (dirty && state.ready) drawFrame();
  requestAnimationFrame(tick);
}

// ---------------------------------------------------------------- pointer 3D orbit
let drag = null;
orbitPad.addEventListener('pointerdown', (e) => {
  if (state.recording) return;
  orbitPad.setPointerCapture(e.pointerId);
  orbitPad.classList.add('is-dragging');
  state.tween = null;
  state.turntable = false;
  drag = {
    x: e.clientX,
    y: e.clientY,
    orbit: state.cam.orbit,
    rise: state.cam.rise,
    moved: false,
  };
});

orbitPad.addEventListener('pointermove', (e) => {
  if (!drag) return;
  const dx = e.clientX - drag.x;
  const dy = e.clientY - drag.y;
  if (Math.hypot(dx, dy) > 3) drag.moved = true;
  if (!drag.moved) return;
  state.cam.orbit = Math.max(-65, Math.min(65, drag.orbit + dx * 0.25));
  state.cam.rise = Math.max(-30, Math.min(38, drag.rise + dy * 0.2));
  const dist = Math.hypot(state.cam.orbit, state.cam.rise);
  if (dist > 6) {
    state.cam.sheets = Math.max(state.cam.sheets, Math.min(1, dist / 24));
    if (state.cam.pull > 0.62) state.cam.pull = Math.max(0.56, 1 - dist / 95);
    state.exploded = true;
  }
  syncControls();
  drawFrame();
});

orbitPad.addEventListener('pointerup', (e) => {
  if (drag && !drag.moved) {
    togglePlay();
  }
  drag = null;
  orbitPad.classList.remove('is-dragging');
  try {
    orbitPad.releasePointerCapture(e.pointerId);
  } catch {
    // ignore
  }
});

orbitPad.addEventListener('dblclick', () => {
  if (!state.recording) resetCamera();
});

orbitPad.addEventListener(
  'wheel',
  (e) => {
    if (state.recording) return;
    e.preventDefault();
    state.tween = null;
    state.cam.pull = Math.max(0.38, Math.min(1.25, state.cam.pull - e.deltaY * 0.0008));
    if (state.cam.pull < 0.85) state.cam.sheets = Math.max(state.cam.sheets, (0.85 - state.cam.pull) * 2.2);
    syncControls();
    drawFrame();
  },
  { passive: false }
);

// ---------------------------------------------------------------- drag & drop files onto dropzone OR theater stage
function wireDropTarget(el, onState) {
  let depth = 0;
  el.addEventListener('dragenter', (e) => {
    if (!e.dataTransfer?.types?.includes('Files')) return;
    e.preventDefault();
    depth++;
    onState(true);
  });
  el.addEventListener('dragover', (e) => {
    if (!e.dataTransfer?.types?.includes('Files')) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  });
  el.addEventListener('dragleave', (e) => {
    if (!e.dataTransfer?.types?.includes('Files')) return;
    depth = Math.max(0, depth - 1);
    if (depth === 0) onState(false);
  });
  el.addEventListener('drop', (e) => {
    e.preventDefault();
    depth = 0;
    onState(false);
    if (state.recording) return;
    if (e.dataTransfer?.files?.length) void addCustomFiles(e.dataTransfer.files);
  });
}

wireDropTarget(layerDropzone, (over) => layerDropzone.classList.toggle('is-dragover', over));
wireDropTarget(stageFrame, (over) => {
  stageDropOverlay.hidden = !over;
});

layerDropzone.addEventListener('click', () => layerFileInput.click());
layerDropzone.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    layerFileInput.click();
  }
});
layerFileInput.addEventListener('change', () => {
  if (layerFileInput.files?.length) void addCustomFiles(layerFileInput.files);
  layerFileInput.value = '';
});
btnSampleLayers.onclick = () => {
  if (!state.recording) void loadSampleCustomStack();
};
btnClearLayers.onclick = () => {
  if (!state.recording) clearCustomLayers(true);
};

// ---------------------------------------------------------------- UI events
function togglePlay() {
  state.playing = !state.playing;
  btnPlay.textContent = state.playing ? '⏸' : '▶';
  if (state.playing) syncAudio();
  else stopAudio();
}

btnPlay.onclick = togglePlay;
$('btn-step-back').onclick = () => {
  state.playing = false;
  btnPlay.textContent = '▶';
  stopAudio();
  state.t = Math.max(0, state.t - 1 / state.fps);
  drawFrame();
};
$('btn-step-fwd').onclick = () => {
  state.playing = false;
  btnPlay.textContent = '▶';
  stopAudio();
  state.t = Math.min(state.total - 1 / state.fps, state.t + 1 / state.fps);
  drawFrame();
};
btnLoop.onclick = () => {
  state.loop = !state.loop;
  btnLoop.classList.toggle('is-on', state.loop);
};
btnSound.onclick = async () => {
  state.soundOn = !state.soundOn;
  updateSoundUi();
  if (state.soundOn) {
    await ensureAudio();
    syncAudio();
  } else {
    stopAudio();
  }
};
scrub.oninput = () => {
  state.t = Number(scrub.value);
  drawFrame();
  if (state.playing) syncAudio();
};

btnExplode.onclick = () => {
  if (!state.recording) toggleExplode();
};
btnTurntable.onclick = () => {
  if (state.recording) return;
  state.turntable = !state.turntable;
  if (state.turntable) {
    state.exploded = true;
    state.turnPhase = Math.asin(Math.max(-1, Math.min(1, state.cam.orbit / 44)));
    tweenCamera({ pull: 0.44, sheets: 1 }, 420);
  }
  syncControls();
};
btnRecord.onclick = startWebmRecording;
$('btn-reset').onclick = () => {
  if (!state.recording) resetCamera();
};
btnResetHud.onclick = () => {
  if (!state.recording) resetCamera();
};

for (const key of Object.keys(sl)) {
  sl[key].addEventListener('input', () => {
    if (state.recording) return;
    state.tween = null;
    state.turntable = false;
    state.cam[key] = Number(sl[key].value);
    state.exploded = state.cam.sheets > 0.35 || Math.abs(state.cam.orbit) > 12;
    syncControls();
    drawFrame();
  });
}

document.querySelectorAll('.seg__btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    if (state.recording) return;
    const next = btn.dataset.aspect;
    if (next === state.aspect) return;
    state.aspect = next;
    document.querySelectorAll('.seg__btn').forEach((b) => b.classList.toggle('is-on', b.dataset.aspect === next));
    loadFilm(state.t);
  });
});

$('btn-copy-cli').onclick = () => {
  const text = activeFilm().cmd;
  void navigator.clipboard?.writeText(text).then(() => {
    $('btn-copy-cli').textContent = 'Copied!';
    setTimeout(() => ($('btn-copy-cli').textContent = 'Copy'), 1400);
  });
};

// Source code modal
const codeModal = $('code-modal');
$('btn-code').onclick = async () => {
  if (state.filmId === CUSTOM_FILM_ID) {
    $('code-title').textContent = 'my-custom-film/film.js (generated)';
    $('code-view').textContent = state.customFilmSourceExport || '// Add layers first';
    codeModal.hidden = false;
    return;
  }
  const id = state.filmId;
  $('code-title').textContent = `examples/${id}/film.js`;
  $('code-view').textContent = 'Loading film.js…';
  codeModal.hidden = false;
  try {
    const txt = await (await fetch(`./films/${id}/film.js`)).text();
    $('code-view').textContent = txt;
  } catch (e) {
    $('code-view').textContent = `Could not load film.js: ${e}`;
  }
};
$('btn-close-code').onclick = () => (codeModal.hidden = true);
codeModal.addEventListener('click', (e) => {
  if (e.target === codeModal) codeModal.hidden = true;
});
$('btn-copy-code').onclick = () => {
  void navigator.clipboard?.writeText($('code-view').textContent).then(() => {
    $('btn-copy-code').textContent = 'Copied!';
    setTimeout(() => ($('btn-copy-code').textContent = 'Copy source'), 1400);
  });
};

window.addEventListener('keydown', (e) => {
  if (e.target?.closest?.('input, textarea')) return;
  if (e.code === 'Space') {
    e.preventDefault();
    togglePlay();
  } else if (e.key.toLowerCase() === 'e') {
    if (!state.recording) toggleExplode();
  } else if (e.key.toLowerCase() === 'r') {
    if (!state.recording) resetCamera();
  } else if (e.key.toLowerCase() === 'm') {
    btnSound.click();
  } else if (e.key === 'ArrowLeft') {
    $('btn-step-back').click();
  } else if (e.key === 'ArrowRight') {
    $('btn-step-fwd').click();
  } else if (e.key === 'Escape') {
    codeModal.hidden = true;
  }
});

// Optional ?film=simit&explode=1 or ?film=custom URL deep links!
const q = new URLSearchParams(location.search);
if (q.get('aspect') === '9:16') {
  state.aspect = '9:16';
  document.querySelectorAll('.seg__btn').forEach((b) => b.classList.toggle('is-on', b.dataset.aspect === '9:16'));
}

syncControls();
updateSoundUi();
if (q.get('film') === CUSTOM_FILM_ID) {
  void loadSampleCustomStack();
} else {
  if (q.get('film') && FILMS.some((f) => f.id === q.get('film'))) state.filmId = q.get('film');
  loadFilm(activeFilm().startAt).then(() => {
    if (q.get('explode') === '1') toggleExplode(true);
  });
}
requestAnimationFrame(tick);

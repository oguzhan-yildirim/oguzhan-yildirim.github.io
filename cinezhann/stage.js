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

const $ = (id) => document.getElementById(id);
const frame = $('engine-frame');
const shell = $('stage-shell');
const orbitPad = $('orbit-pad');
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
};

let audioCtx = null;
let audioBuf = null;
let audioSrc = null;
let audioLoading = false;
let loadSeq = 0;

function activeFilm() {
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
      if (f.id === state.filmId) return;
      state.filmId = f.id;
      loadFilm(f.startAt);
    };
    host.appendChild(btn);
  }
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
  if (!state.soundOn || !state.playing || !audioBuf) return;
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

  btnResetHud.hidden = !offAxis;
  hudHint.innerHTML = offAxis
    ? `<span class="pulse"></span>3D Orbit ${val.orbit.textContent} / ${val.rise.textContent} · sheets ${val.sheets.textContent}`
    : `<span class="pulse"></span>Drag stage to orbit 3D layers`;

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

async function loadFilm(resumeAt) {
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

  const url = `./engine/film.html?stage=1&film=../films/${state.filmId}/film.js&w=${W}&h=${H}&scale=1&shutter=1`;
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
    if (state.soundOn) {
      await ensureAudio();
      syncAudio();
    }
  } catch (e) {
    loaderText.textContent = `Could not boot WebGL2 film: ${e?.message || e}`;
  }
}

// ---------------------------------------------------------------- animation loop
function tick(now) {
  const dt = Math.min(0.1, (now - state.lastTick) / 1000);
  state.lastTick = now;

  let dirty = false;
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
    // Simple click toggles play/pause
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

orbitPad.addEventListener('dblclick', () => resetCamera());

orbitPad.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    state.tween = null;
    state.cam.pull = Math.max(0.38, Math.min(1.25, state.cam.pull - e.deltaY * 0.0008));
    if (state.cam.pull < 0.85) state.cam.sheets = Math.max(state.cam.sheets, (0.85 - state.cam.pull) * 2.2);
    syncControls();
    drawFrame();
  },
  { passive: false }
);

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

btnExplode.onclick = () => toggleExplode();
btnTurntable.onclick = () => {
  state.turntable = !state.turntable;
  if (state.turntable) {
    state.exploded = true;
    state.turnPhase = Math.asin(Math.max(-1, Math.min(1, state.cam.orbit / 44)));
    tweenCamera({ pull: 0.44, sheets: 1 }, 420);
  }
  syncControls();
};
$('btn-reset').onclick = resetCamera;
btnResetHud.onclick = resetCamera;

for (const key of Object.keys(sl)) {
  sl[key].addEventListener('input', () => {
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
    toggleExplode();
  } else if (e.key.toLowerCase() === 'r') {
    resetCamera();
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

// Optional ?film=simit&explode=1 URL deep links!
const q = new URLSearchParams(location.search);
if (q.get('film') && FILMS.some((f) => f.id === q.get('film'))) state.filmId = q.get('film');
if (q.get('aspect') === '9:16') {
  state.aspect = '9:16';
  document.querySelectorAll('.seg__btn').forEach((b) => b.classList.toggle('is-on', b.dataset.aspect === '9:16'));
}

syncControls();
updateSoundUi();
loadFilm(activeFilm().startAt).then(() => {
  if (q.get('explode') === '1') toggleExplode(true);
});
requestAnimationFrame(tick);

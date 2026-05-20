const tracks = [
  {
    title: "晴",
    artist: "汪苏泷",
    album: "传世乐章",
    duration: 30,
    bpm: 82,
    energy: 0.42,
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/01/12/c2/0112c25a-6cf2-4f2c-febb-f87560fecc9c/8433391931516.jpg/300x300bb.jpg",
    audio: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/85/b0/87/85b087f7-39f6-528c-3132-7c4accffa790/mzaf_10115818554020171650.plus.aac.p.m4a",
  },
  {
    title: "有点甜",
    artist: "汪苏泷 feat. By2",
    album: "万有引力",
    duration: 30,
    bpm: 102,
    energy: 0.7,
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/e5/45/89/e54589da-1784-8eaa-38e1-280dd85e5cee/8433391720011.jpg/300x300bb.jpg",
    audio: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview112/v4/87/84/7e/87847ef9-31f8-b7ec-3a65-bfd8922e4650/mzaf_12246443354902571625.plus.aac.p.m4a",
  },
  {
    title: "粉雾海",
    artist: "易烊千玺",
    album: "粉雾海 - Single",
    duration: 30,
    bpm: 86,
    energy: 0.5,
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/72/26/b7/7226b75e-fd7d-7925-af4a-6fa0428ec5ab/fenwuhai.jpg/300x300bb.jpg",
    audio: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/d5/30/ec/d530ec4f-6bb4-9843-f27c-34f54c94d27e/mzaf_2873654647898275768.plus.aac.p.m4a",
  },
  {
    title: "My Boo",
    artist: "易烊千玺",
    album: "My Boo - Single",
    duration: 30,
    bpm: 104,
    energy: 0.66,
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/f3/ef/54/f3ef544a-c506-7bb8-e6e0-68e797b0ac6e/myboo.jpg/300x300bb.jpg",
    audio: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview125/v4/9b/84/b5/9b84b52f-9478-469c-204b-782e65dde0ed/mzaf_9687853190016719673.plus.aac.p.m4a",
  },
  {
    title: "陷落美好",
    artist: "易烊千玺",
    album: "温差感",
    duration: 30,
    bpm: 90,
    energy: 0.54,
    cover: "https://is1-ssl.mzstatic.com/image/thumb/Music113/v4/b2/4f/c4/b24fc4f3-64ca-2ebb-127d-1499f7798a6b/tem.jpg/300x300bb.jpg",
    audio: "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview115/v4/01/4d/39/014d39e9-a4d1-42ac-7cb4-24f6daa9cb27/mzaf_14776448143664673554.plus.aac.p.m4a",
  },
];

const $ = (selector) => document.querySelector(selector);
const audio = $("#audio");
const playlist = $("#playlist");
const playerView = $("#playerView");
const gameView = $("#gameView");
const characterSelect = $("#characterSelect");
const rabbitPreview = $("#rabbitPreview");
const switchCharacterBtn = $("#switchCharacterBtn");
const canvas = $("#gameCanvas");
const ctx = canvas.getContext("2d");
const rabbitPreviewCtx = rabbitPreview?.getContext("2d");

const state = {
  index: 0,
  elapsed: 0,
  volume: 70,
  playing: false,
  liked: new Set(),
  mode: "music",
  character: null,
};

let audioCtx;
let volumeTimer;
let rafId;
let rabbitPreviewRaf;
let lastFrame = 0;
let keyLeft = false;
let keyRight = false;
const activeDirectionPointers = { left: new Set(), right: new Set() };
let suppressJumpClick = false;

const SCREEN_W = 480;
const SCREEN_H = 480;
const BASE_WORLD_W = 6800;
const WORLD_W_GROWTH = 1200;
const MAX_WORLD_W = 15000;
const buildingNames = [
  "arch_cloth_store_ad.png",
  "arch_coffee_shop.png",
  "arch_convenience_store_ad.png",
  "arch_door.png",
  "arch_lighthouse.png",
  "arch_supermarket_ad.png",
];
const yyqxBuildingNames = [
  "fountain_lv2.png",
  "fountain_lv3.png",
  "arch_ad.png",
  "arch_album_display.png",
  "arch_audio_shop_ad.png",
  "arch_candy_house.png",
  "arch_cloth_store_ad.png",
  "arch_coffee_shop.png",
  "arch_convenience_store_ad.png",
  "arch_door.png",
  "arch_flower_shop.png",
  "arch_gardening_house.png",
  "arch_house_lv1.png",
  "arch_lighthouse.png",
  "arch_star_plaza.png",
  "arch_wedding_house.png",
  "hot_air_balloon_lv3.png",
  "props_background_yyqx.png",
];
const gameAssets = {
  wslStreet: loadImage("./assets/game/wsl_background_street.png?v=street-220"),
  wslDino: loadImage("./assets/game/wsl_dino_sprite.png?v=sheet"),
  yyqxStreet: loadImage("./assets/game/yyqx/background_street.png?v=rose-fill-200"),
  yyqxSprite: loadImage("./assets/game/yyqx_sprite.png?v=white-body-2"),
  pepe: loadImage("./assets/game/petdex_pepe_frames.png?v=extended-run"),
};
const PETDEX_PEPE_SOURCE = "https://petdex.crafter.run/pets/apupepe";
const PETDEX_PEPE_SPRITE = "https://pub-94495283df974cfea5e98d6a9e3fa462.r2.dev/pets/apupepe-81cc3b692eeb/sprite.webp";
const pepeFrames = {
  idle: [
    { x: 0, y: 0, w: 112, h: 148 },
    { x: 112, y: 0, w: 112, h: 148 },
    { x: 224, y: 0, w: 112, h: 148 },
    { x: 336, y: 0, w: 112, h: 148 },
    { x: 448, y: 0, w: 112, h: 148 },
  ],
  walk: [
    { x: 560, y: 0, w: 112, h: 148 },
    { x: 672, y: 0, w: 112, h: 148 },
    { x: 784, y: 0, w: 112, h: 148 },
    { x: 896, y: 0, w: 112, h: 148 },
    { x: 1008, y: 0, w: 112, h: 148 },
    { x: 1120, y: 0, w: 112, h: 148 },
    { x: 1232, y: 0, w: 112, h: 148 },
    { x: 1344, y: 0, w: 112, h: 148 },
  ],
  jump: [
    { x: 0, y: 0, w: 112, h: 148 },
    { x: 336, y: 0, w: 112, h: 148 },
    { x: 448, y: 0, w: 112, h: 148 },
  ],
};
const wslDinoFrames = {
  idle: [{ x: 158, y: 41, w: 147, h: 211 }],
  walk: [
    { x: 132, y: 283, w: 149, h: 188 },
    { x: 332, y: 284, w: 147, h: 191 },
    { x: 547, y: 288, w: 146, h: 191 },
    { x: 753, y: 289, w: 147, h: 188 },
    { x: 943, y: 290, w: 147, h: 188 },
    { x: 1142, y: 292, w: 154, h: 182 },
  ],
  fire: [
    { x: 362, y: 883, w: 135, h: 177 },
    { x: 586, y: 882, w: 141, h: 179 },
  ],
};
const yyqxEnemyFrames = {
  idle: [
    { x: 258, y: 77, w: 108, h: 180 },
    { x: 438, y: 75, w: 109, h: 182 },
    { x: 627, y: 75, w: 110, h: 182 },
    { x: 813, y: 78, w: 111, h: 179 },
  ],
  run: [
    { x: 162, y: 325, w: 126, h: 163 },
    { x: 365, y: 323, w: 120, h: 168 },
    { x: 556, y: 322, w: 118, h: 162 },
    { x: 753, y: 323, w: 128, h: 165 },
    { x: 960, y: 325, w: 113, h: 163 },
    { x: 1128, y: 317, w: 119, h: 171 },
  ],
  attack: [
    { x: 249, y: 805, w: 140, h: 179 },
    { x: 743, y: 805, w: 121, h: 179 },
  ],
};
const gameOverSoundCandidates = ["./assets/game/game-over.mp3", "./assets/game/game-over.wav", "./assets/game/gameover.mp3", "./assets/game/gameover.wav"];
const questionRewards = [
  { type: "power", label: "POWER BUNNY", accent: "#ffd700", glow: "#7df9ff" },
  { type: "points", label: "+800 BONUS", accent: "#7df9ff", glow: "#ffffff" },
  { type: "jump", label: "TRIPLE JUMP", accent: "#b8ff3d", glow: "#ffd700" },
  { type: "shock", label: "STAR BLAST", accent: "#ff8cff", glow: "#ffd700" },
  { type: "heart", label: "HEART SHOT", accent: "#ff69b4", glow: "#fff8dc" },
];

const game = {
  running: false,
  gameOver: false,
  intro: 2.4,
  score: 0,
  combo: 0,
  maxCombo: 0,
  comboTimer: 0,
  cameraX: 0,
  globalTime: 0,
  worldW: BASE_WORLD_W,
  musicPace: 1,
  beatPulse: 0,
  round: 1,
  coinStreak: 0,
  streakRewardTimer: 0,
  rewardToastTimer: 0,
  rewardToastText: "",
  rewardToastColor: "#ffd700",
  roundIntroTimer: 4.5,
  roundIntroPhase: "round",
  player: {},
  platforms: [],
  buildings: [],
  particles: [],
  coins: [],
  blocks: [],
  enemies: [],
  fireballs: [],
  heartShots: [],
  powerTrails: [],
  powerBursts: [],
  stars: [],
  clouds: [],
  hills: [],
};

function loadImage(src) {
  const image = new Image();
  image.src = src;
  return image;
}

function formatTime(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}

function unlockSound() {
  try {
    audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch {
    audioCtx = null;
  }
}

function beep(freq = 220, length = 0.05, gain = 0.035) {
  unlockSound();
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const amp = audioCtx.createGain();
  const now = audioCtx.currentTime;
  osc.type = "square";
  osc.frequency.setValueAtTime(freq, now);
  amp.gain.setValueAtTime(gain, now);
  amp.gain.exponentialRampToValueAtTime(0.001, now + length);
  osc.connect(amp);
  amp.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + length);
}

function playGameOverSound(index = 0) {
  const src = gameOverSoundCandidates[index];
  if (!src) {
    beep(90, 0.35, 0.06);
    return;
  }
  const effect = new Audio(src);
  effect.volume = Math.min(1, Math.max(0, state.volume / 100));
  effect.play().catch(() => {
    if (index + 1 < gameOverSoundCandidates.length) playGameOverSound(index + 1);
    else beep(90, 0.35, 0.06);
  });
}

function haptic(ms = 25) {
  try {
    if (typeof navigator.vibrate === "function") {
      navigator.vibrate(ms);
      return true;
    }
  } catch {
    // Vibration is optional.
  }
  return false;
}

function pressButton(button, options = {}) {
  if (!options.skipHaptic) haptic(22);
  button.classList.add("active");
  window.setTimeout(() => button.classList.remove("active"), 120);
}

function getArtistTheme(track = tracks[state.index]) {
  const artist = track?.artist || "";
  if (artist.includes("易烊千玺")) return "theme-yyqx";
  if (artist.includes("汪苏泷")) return "theme-wsl";
  return "";
}

function applyArtistTheme() {
  const theme = getArtistTheme();
  document.body.classList.remove("theme-wsl", "theme-yyqx");
  if (theme) document.body.classList.add(theme);
}

function setTrack(index, autoplay = state.playing) {
  state.index = (index + tracks.length) % tracks.length;
  state.elapsed = 0;
  audio.src = tracks[state.index].audio;
  audio.load();
  applyArtistTheme();
  renderPlayer();
  if (autoplay) {
    audio.play().then(() => {
      state.playing = true;
      renderPlayer();
    }).catch(() => {
      state.playing = false;
      renderPlayer();
    });
  }
}

function togglePlay() {
  unlockSound();
  haptic(35);
  beep(state.playing ? 160 : 360, 0.07);
  if (state.playing) {
    audio.pause();
    state.playing = false;
    renderPlayer();
    return;
  }

  if (!audio.src) setTrack(state.index, false);
  audio.play().then(() => {
    state.playing = true;
    renderPlayer();
  }).catch(() => {
    state.playing = false;
    renderPlayer();
  });
}

function previousTrack() {
  if (state.mode === "game") {
    keyLeft = true;
    return;
  }
  haptic();
  beep(180, 0.05);
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    state.elapsed = 0;
    renderProgress();
  } else {
    setTrack(state.index - 1);
  }
}

function nextTrack() {
  if (state.mode === "game") {
    keyRight = true;
    return;
  }
  haptic();
  beep(260, 0.05);
  setTrack(state.index + 1);
}

function changeVolume(delta) {
  unlockSound();
  haptic();
  state.volume = Math.max(0, Math.min(100, state.volume + delta));
  audio.volume = state.volume / 100;
  $("#volumeFill").style.width = `${state.volume}%`;
  $("#volumeText").textContent = `${state.volume}%`;
  const pop = $("#volumePop");
  pop.classList.remove("show");
  clearTimeout(volumeTimer);
  requestAnimationFrame(() => pop.classList.add("show"));
  volumeTimer = window.setTimeout(() => pop.classList.remove("show"), 1400);
  beep(delta > 0 ? 520 : 320, 0.04, 0.025);
}

function toggleLike() {
  if (state.mode === "game") {
    jump();
    return;
  }
  const title = tracks[state.index].title;
  if (state.liked.has(title)) state.liked.delete(title);
  else state.liked.add(title);
  haptic();
  beep(state.liked.has(title) ? 540 : 230, 0.06);
  renderPlayer();
}

function renderPlayer() {
  const track = tracks[state.index];
  applyArtistTheme();
  $("#coverLarge").src = track.cover;
  $("#coverLarge").alt = `${track.album} album art`;
  $("#songTitle").textContent = track.title;
  $("#songArtist").textContent = track.artist;
  $("#songAlbum").textContent = track.album;
  $("#duration").textContent = formatTime(track.duration);
  $("#playBtn").classList.toggle("playing", state.playing);
  $("#playBtn").setAttribute("aria-label", state.playing ? "Pause" : "Play");
  $("#likeBtn").classList.toggle("liked", state.liked.has(track.title));
  renderProgress();

  playlist.innerHTML = "";
  tracks.forEach((item, index) => {
    const row = document.createElement("button");
    row.className = `playlist-item${index === state.index ? " active" : ""}`;
    row.type = "button";
    row.innerHTML = `
      <img class="cover-small" src="${item.cover}" alt="" />
      <span class="playlist-copy">
        <p>${item.title}</p>
        <p>${item.artist}</p>
      </span>
      <span class="track-duration">${formatTime(item.duration)}</span>
    `;
    row.addEventListener("click", () => {
      unlockSound();
      setTrack(index);
    });
    playlist.append(row);
  });
}

function renderProgress() {
  const track = tracks[state.index];
  const elapsed = audio.duration ? audio.currentTime : state.elapsed;
  $("#elapsed").textContent = formatTime(elapsed);
  $("#progressFill").style.width = `${Math.min(100, (elapsed / track.duration) * 100)}%`;
}

function showMusic() {
  state.mode = "music";
  game.running = false;
  characterSelect.hidden = true;
  switchCharacterBtn.hidden = true;
  stopRabbitPreview();
  playerView.hidden = false;
  gameView.hidden = true;
  if (rafId) cancelAnimationFrame(rafId);
  renderPlayer();
}

function showGame() {
  state.mode = "game";
  playerView.hidden = true;
  gameView.hidden = false;
  switchCharacterBtn.hidden = true;
  if (!state.character) return showCharacterSelect();
  startGame();
}

function showCharacterSelect() {
  game.running = false;
  characterSelect.hidden = false;
  switchCharacterBtn.hidden = true;
  if (rafId) cancelAnimationFrame(rafId);
  drawCharacterSelectBackdrop();
  startRabbitPreview();
}

function selectCharacter(character) {
  state.character = character;
  characterSelect.hidden = true;
  switchCharacterBtn.hidden = false;
  stopRabbitPreview();
  haptic(45);
  beep(character === "pepe" ? 260 : 520, 0.08, 0.035);
  startGame();
}

function startGame() {
  characterSelect.hidden = true;
  switchCharacterBtn.hidden = false;
  if (rafId) cancelAnimationFrame(rafId);
  resetGame();
  lastFrame = performance.now();
  rafId = requestAnimationFrame(loopGame);
  haptic(40);
  beep(130, 0.18, 0.045);
}

function switchCharacter() {
  if (state.mode !== "game") return;
  stopAllDirections();
  game.running = false;
  haptic(30);
  beep(360, 0.05, 0.025);
  showCharacterSelect();
}

function drawCharacterSelectBackdrop() {
  ctx.save();
  const gradient = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
  gradient.addColorStop(0, "#090912");
  gradient.addColorStop(0.55, "#190f2d");
  gradient.addColorStop(1, "#0a0710");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  ctx.fillStyle = "rgba(255,105,180,.18)";
  ctx.fillRect(38, 370, 404, 3);
  ctx.fillStyle = "rgba(125,249,255,.12)";
  for (let i = 0; i < 22; i += 1) {
    const x = (i * 37) % SCREEN_W;
    const y = 26 + ((i * 73) % 200);
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.restore();
}

function startRabbitPreview() {
  if (!rabbitPreviewCtx || rabbitPreviewRaf) return;
  const draw = (now) => {
    drawRabbitPreviewFrame(now / 1000);
    if (characterSelect.hidden === false) rabbitPreviewRaf = requestAnimationFrame(draw);
    else rabbitPreviewRaf = null;
  };
  rabbitPreviewRaf = requestAnimationFrame(draw);
}

function stopRabbitPreview() {
  if (rabbitPreviewRaf) cancelAnimationFrame(rabbitPreviewRaf);
  rabbitPreviewRaf = null;
}

function drawRabbitPreviewFrame(time) {
  const c = rabbitPreviewCtx;
  if (!c) return;
  c.clearRect(0, 0, rabbitPreview.width, rabbitPreview.height);
  c.save();
  c.imageSmoothingEnabled = false;
  c.translate(48, 96 + Math.sin(time * 7) * 2);
  c.scale(1.12, 1.12);
  const walking = Math.floor(time * 8) % 2;
  const leftLeg = walking ? -4 : 4;
  const rightLeg = walking ? 4 : -4;
  const earBob = Math.sin(time * 6) * 2;

  c.fillStyle = "rgba(0,0,0,.22)";
  c.fillRect(-22, 3, 44, 4);
  c.fillStyle = "#f8f0f0";
  c.fillRect(-18, -74 + earBob, 8, 24);
  c.fillRect(10, -74 - earBob, 8, 24);
  c.fillStyle = "#ffb6c1";
  c.fillRect(-16, -68 + earBob, 4, 14);
  c.fillRect(12, -68 - earBob, 4, 14);
  c.fillStyle = "#f8f0f0";
  c.fillRect(-18, -52, 36, 4);
  c.fillRect(-22, -48, 44, 20);
  c.fillRect(-18, -28, 36, 4);
  c.fillStyle = "#ffffff";
  c.fillRect(-14, -48, 28, 4);
  c.fillStyle = "#1a1a2e";
  c.fillRect(-8, -40, 6, 6);
  c.fillRect(6, -40, 6, 6);
  c.fillStyle = "#ffffff";
  c.fillRect(-6, -40, 2, 2);
  c.fillRect(8, -40, 2, 2);
  c.fillStyle = "#ff8fab";
  c.fillRect(-2, -34, 4, 4);
  c.fillStyle = "rgba(255,182,193,.5)";
  c.fillRect(-16, -34, 6, 4);
  c.fillRect(10, -34, 6, 4);

  c.fillStyle = "#f0e8e8";
  c.fillRect(-18, -24, 36, 4);
  c.fillRect(-22, -20, 44, 20);
  c.fillRect(-18, 0, 36, 4);
  c.fillStyle = "#faf6f6";
  c.fillRect(-10, -20, 20, 20);
  c.fillStyle = "#f0e8e8";
  c.fillRect(-26, -16 + leftLeg, 6, 14);
  c.fillRect(20, -16 + rightLeg, 6, 14);
  c.fillRect(22, -8, 6, 4);
  c.fillRect(26, -12, 6, 4);
  c.fillRect(30, -16, 4, 4);
  c.fillStyle = "#e8dede";
  c.fillRect(-18 + leftLeg, 4, 12, 8);
  c.fillRect(6 + rightLeg, 4, 12, 8);
  c.fillStyle = "#d8cece";
  c.fillRect(-20 + leftLeg, 8, 16, 4);
  c.fillRect(4 + rightLeg, 8, 16, 4);
  c.restore();
}

function resetGame() {
  Object.assign(game, {
    running: true,
    gameOver: false,
    score: 0,
    combo: 0,
    maxCombo: 0,
    comboTimer: 0,
    cameraX: 0,
    globalTime: 0,
    worldW: BASE_WORLD_W,
    musicPace: 1,
    beatPulse: 0,
    round: 1,
    coinStreak: 0,
    streakRewardTimer: 0,
    rewardToastTimer: 0,
    rewardToastText: "",
    rewardToastColor: "#ffd700",
    roundIntroTimer: 4.5,
    roundIntroPhase: "round",
    player: { x: 100, y: 370, w: 34, h: 46, vx: 0, vy: 0, jumpsLeft: 2, onGround: true, facing: 1, animTime: 0, blinkTimer: 0, blinkDuration: 0, walkFrame: 0, walkTimer: 0, squash: 0, tailWag: 0, powerTimer: 0, jumpBoostTimer: 0, heartTimer: 0, shotCooldown: 0, trailTimer: 0 },
    platforms: [],
    buildings: [],
    particles: [],
    coins: [],
    blocks: [],
    enemies: [],
    fireballs: [],
    heartShots: [],
    powerTrails: [],
    powerBursts: [],
    stars: [],
    clouds: [],
    hills: [],
  });
  buildRound(game);
}

function buildRound(scene) {
  const difficulty = Math.min(scene.round - 1, 8);
  const music = getMusicSync();
  const worldW = Math.min(MAX_WORLD_W, BASE_WORLD_W + (scene.round - 1) * WORLD_W_GROWTH);
  const platformCount = Math.ceil(worldW / 300);
  const yyqxMode = usesYyqxTheme();
  const particleCount = Math.ceil(worldW / 160);
  const starCount = Math.ceil(worldW / 46);
  const cloudCount = Math.ceil(worldW / 520);
  const enemyCount = Math.ceil(worldW / Math.max(430, 900 - difficulty * 55)) + difficulty;
  const baseCoins = Math.max(2, 4 - difficulty);
  scene.worldW = worldW;
  scene.musicPace = music.pace;
  scene.beatPulse = music.beatPulse;
  scene.platforms.push({ x: 0, y: 440, w: worldW, h: 40, type: "ground" });
  if (yyqxMode) {
    const streetRatio = 13032 / 532;
    const streetH = 330;
    const streetW = streetH * streetRatio;
    for (let x = -80; x < worldW + streetW; x += streetW) {
      scene.buildings.push({ x, y: 440 - streetH, w: streetW, h: streetH, set: "yyqxStreet" });
    }
  } else {
    const streetRatio = 2172 / 306;
    const streetH = 370;
    const streetW = streetH * streetRatio;
    for (let x = -80; x < worldW + streetW; x += streetW) {
      scene.buildings.push({ x, y: 440 - streetH, w: streetW, h: streetH, set: "wslStreet" });
    }
  }
  for (let i = 0; i < platformCount; i += 1) {
    const x = 300 + i * 300 + Math.random() * 90;
    if (x > worldW - 360) continue;
    const y = 380 - Math.random() * (160 + difficulty * 20);
    const variants = ["neon", "roof", "glass", "thin", "step"];
    const variant = variants[(i + Math.floor(Math.random() * variants.length)) % variants.length];
    const baseW = variant === "step" ? 74 : variant === "thin" ? 108 : variant === "roof" ? 160 : 132;
    const w = Math.max(72, baseW - difficulty * 6) + Math.random() * (variant === "roof" ? 120 : 72);
    const h = variant === "thin" ? 10 : variant === "step" ? 12 : 16;
    scene.platforms.push({ x, y, w, h, type: "platform", variant });
    if (Math.random() > Math.min(0.7, 0.2 + difficulty * 0.12)) {
      for (let c = 0; c < baseCoins + Math.floor(Math.random() * 2); c += 1) scene.coins.push({ x: x + 16 + c * 36, y: y - 40 - Math.random() * 20, w: 24, h: 24, collected: false, bob: Math.random() * Math.PI * 2 });
    }
    if (Math.random() > 0.6) scene.blocks.push({ x: x + w / 2 - 16, y: y - 80, w: 32, h: 32, type: "question", hit: false, reward: randomQuestionReward() });
  }
  for (let i = 0; i < enemyCount; i += 1) {
    const spacing = Math.max(390, 820 - difficulty * 45);
    scene.enemies.push({ x: Math.max(700, 1250 - difficulty * 120) + i * spacing, y: 440, w: 48, h: 48, vx: -(70 + difficulty * 20), alive: true, minX: 0, maxX: worldW - 48, facing: -1, fireMode: difficulty >= 5 ? "radial" : difficulty >= 3 ? "cone" : "straight", fireTimer: 1 + Math.random() * 0.5, fireAnimTimer: 0, walkAnimTime: Math.random() * Math.PI * 2, fireInterval: Math.max(0.75, 1.7 - difficulty * 0.12), fireIntervalRand: Math.max(0.25, 0.85 - difficulty * 0.08), fireballSpeed: 185 + difficulty * 32, fireballLife: Math.max(1.4, 2.6 - difficulty * 0.15) });
  }
  for (let i = 0; i < particleCount; i += 1) {
    const yyqx = usesYyqxTheme();
    scene.particles.push({
      x: Math.random() * worldW,
      y: yyqx ? -40 + Math.random() * 470 : Math.random() * 440,
      vx: yyqx ? -18 - Math.random() * 28 : -40 - Math.random() * 40,
      vy: yyqx ? 22 + Math.random() * 34 : 60 + Math.random() * 40,
      size: yyqx ? 5 + Math.random() * 5 : 3 + Math.random() * 3,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * (yyqx ? 1.5 : 2),
      type: yyqx ? (Math.random() > 0.38 ? "rose" : "rose-petal") : Math.random() > 0.5 ? "heart" : "petal",
      drift: Math.random() * Math.PI * 2,
    });
  }
  for (let i = 0; i < starCount; i += 1) scene.stars.push({ x: Math.random() * worldW, y: Math.random() * 280, size: 1 + Math.random() * 2, twinkleSpeed: 1.5 + Math.random() * 3, twinkleOffset: Math.random() * Math.PI * 2, brightness: 0.4 + Math.random() * 0.6 });
  for (let i = 0; i < cloudCount; i += 1) scene.clouds.push({ x: Math.random() * worldW, y: 40 + Math.random() * 160, w: 60 + Math.random() * 100, h: 20 + Math.random() * 24, speed: 10 + Math.random() * 20, opacity: 0.08 + Math.random() * 0.12 });
  for (let i = 0; i < Math.ceil(worldW / 700); i += 1) scene.hills.push({ x: i * 700 + Math.random() * 200, w: 400 + Math.random() * 360, h: 100 + Math.random() * 80, layer: 0 });
  for (let i = 0; i < Math.ceil(worldW / 500); i += 1) scene.hills.push({ x: i * 500 + Math.random() * 160, w: 240 + Math.random() * 200, h: 60 + Math.random() * 60, layer: 1 });
}

function getMusicSync() {
  const track = tracks[state.index] || tracks[0];
  const bpm = track.bpm || 92;
  const energy = track.energy || 0.5;
  const time = state.playing && audio.currentTime ? audio.currentTime : game.globalTime;
  const beat = Math.sin(time * (bpm / 60) * Math.PI * 2);
  const pace = Math.min(1.24, Math.max(0.86, 0.76 + (bpm / 140) * 0.36 + energy * 0.18));
  return { bpm, energy, beatPulse: Math.max(0, beat), pace };
}

function randomQuestionReward() {
  const roll = Math.random();
  if (roll < 0.38) return questionRewards[0];
  if (roll < 0.58) return questionRewards[1];
  if (roll < 0.76) return questionRewards[2];
  if (roll < 0.9) {
    if (!usesYyqxTheme()) return questionRewards[3];
    return { ...questionRewards[3], label: "ROSE ORBIT", accent: "#d44745", glow: "#fff1d6", roseOrbit: true };
  }
  if (!usesYyqxTheme()) return questionRewards[4];
  return { ...questionRewards[4], label: "ROSE SHOT", accent: "#d44745", glow: "#fff1d6" };
}

function jump() {
  if (state.mode !== "game") return toggleLike();
  if (!state.character || characterSelect.hidden === false) return;
  if (game.gameOver) return resetGame();
  if (game.roundIntroPhase !== "done") return;
  const p = game.player;
  if (p.jumpsLeft > 0) {
    p.vy = p.jumpBoostTimer > 0 ? -900 : p.powerTimer > 0 ? -820 : -720;
    p.jumpsLeft -= 1;
    game.combo += 1;
    game.comboTimer = 2;
    haptic(35);
    beep(p.jumpBoostTimer > 0 ? 860 : p.powerTimer > 0 ? 720 : p.jumpsLeft ? 420 : 560, 0.05);
  }
}

function nextRound() {
  const next = game.round + 1;
  resetGame();
  game.round = next;
  game.platforms = [];
  game.buildings = [];
  game.particles = [];
  game.coins = [];
  game.blocks = [];
  game.enemies = [];
  game.fireballs = [];
  game.heartShots = [];
  game.powerTrails = [];
  game.powerBursts = [];
  game.stars = [];
  game.clouds = [];
  game.hills = [];
  buildRound(game);
}

function updateGame(dt) {
  if (!game.running) return;
  if (game.gameOver) return;
  if (game.roundIntroPhase !== "done") {
    game.roundIntroTimer -= dt;
    if (game.roundIntroTimer > 3) game.roundIntroPhase = "round";
    else if (game.roundIntroTimer > 0) game.roundIntroPhase = "countdown";
    else if (game.roundIntroTimer > -0.6) game.roundIntroPhase = "go";
    else game.roundIntroPhase = "done";
    animateScenery(dt);
    return;
  }
  const p = game.player;
  const sync = getMusicSync();
  const difficulty = Math.min(game.round - 1, 8);
  game.musicPace = sync.pace;
  game.beatPulse = sync.beatPulse;
  game.globalTime += dt;
  const playerSpeed = (250 + difficulty * 8) * game.musicPace;
  p.vx = keyLeft ? -playerSpeed : keyRight ? playerSpeed : 0;
  if (p.vx) p.facing = p.vx < 0 ? -1 : 1;
  const wasAirborne = !p.onGround;
  p.vy += 2400 * dt;
  p.x += p.vx * dt;
  p.y += p.vy * dt;
  p.onGround = false;
  for (const platform of game.platforms) {
    if (hit(p.x, p.y, p.w, p.h, platform.x, platform.y, platform.w, platform.h) && p.vy > 0 && p.y + p.h - p.vy * dt <= platform.y + 10) {
      p.y = platform.y - p.h;
      p.vy = 0;
      p.onGround = true;
      p.jumpsLeft = p.jumpBoostTimer > 0 ? 3 : 2;
      if (wasAirborne) p.squash = Math.min(1, Math.abs(p.vy) / 1200);
    }
  }
  for (const block of game.blocks) {
    if (!block.hit && hit(p.x, p.y, p.w, p.h, block.x, block.y, block.w, block.h) && p.vy < 0 && p.y - p.vy * dt >= block.y + block.h - 10) {
      p.vy = 200;
      block.hit = true;
      if (block.type === "question") activateQuestionReward(block);
    }
  }
  if (game.streakRewardTimer > 0) game.streakRewardTimer -= dt;
  if (game.rewardToastTimer > 0) game.rewardToastTimer -= dt;
  for (const coin of game.coins) {
    if (!coin.collected && hit(p.x, p.y, p.w, p.h, coin.x, coin.y, coin.w, coin.h)) {
      coin.collected = true;
      game.score += 50;
      game.coinStreak += 1;
      game.combo += 1;
      game.comboTimer = 2;
      beep(760, 0.035, 0.025);
      if (game.coinStreak >= 6) {
        game.score += 300;
        game.streakRewardTimer = 1.2;
        game.coinStreak = 0;
      }
    }
  }
  updateEnemies(dt, p);
  updateFireballs(dt, p);
  updateHeartShots(dt);
  animateScenery(dt);
  animatePlayer(dt, p);
  game.cameraX = Math.max(0, p.x - SCREEN_W / 3);
  if (p.x < 0) p.x = 0;
  if (p.x > game.worldW - p.w - 20) return nextRound();
  if (p.y < -p.h * 0.5) {
    p.y = -p.h * 0.5;
    if (p.vy < 0) p.vy = 0;
  }
  if (p.y > SCREEN_H + 100) endGame();
}

function updateEnemies(dt, p) {
  const pace = game.musicPace || 1;
  for (const enemy of game.enemies) {
    if (!enemy.alive) continue;
    enemy.x += enemy.vx * pace * dt;
    enemy.facing = enemy.vx < 0 ? -1 : 1;
    enemy.walkAnimTime += Math.abs(enemy.vx) * pace * dt * 0.08;
    if (enemy.fireAnimTimer > 0) enemy.fireAnimTimer -= dt;
    enemy.fireTimer -= dt * pace;
    if (enemy.fireTimer <= 0) {
      enemy.fireTimer = enemy.fireInterval + Math.random() * enemy.fireIntervalRand;
      enemy.fireAnimTimer = 0.4;
      shootEnemyFire(enemy, p, pace);
    }
    if (hit(p.x, p.y, p.w, p.h, enemy.x, enemy.y - enemy.h, enemy.w, enemy.h)) {
      if (p.powerTimer > 0) {
        enemy.alive = false;
        p.vy = -420;
        game.score += 200;
        createPowerBurst(enemy.x + enemy.w / 2, enemy.y - enemy.h / 2, 18);
        beep(980, 0.045, 0.035);
      } else if (p.vy > 0 && p.y + p.h - p.vy * 0.016 <= enemy.y - enemy.h + 10) {
        enemy.alive = false;
        p.vy = -600;
        game.score += 200;
      } else endGame();
    }
    if (enemy.x < enemy.minX) enemy.x = enemy.maxX + 48;
    if (enemy.x > enemy.maxX + 96) enemy.x = enemy.maxX;
  }
}

function shootEnemyFire(enemy, p, pace) {
  const speed = enemy.fireballSpeed * pace;
  const originX = enemy.x + enemy.w / 2;
  const originY = enemy.y - enemy.h * 0.62;
  const kind = usesSheepEnemy() ? "flower" : "fire";
  if (enemy.fireMode === "radial") {
    const base = Math.atan2(p.y + p.h / 2 - originY, p.x + p.w / 2 - originX);
    const spread = (Math.random() - 0.5) * 1.4;
    const angle = Math.random() < 0.75 ? base + spread : Math.random() * Math.PI * 2;
    game.fireballs.push({ x: originX + Math.cos(angle) * 18, y: originY + Math.sin(angle) * 10, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, size: 10, life: enemy.fireballLife, kind, spin: 0 });
    if (game.round >= 7 && Math.random() < 0.35) {
      const sideAngle = base + (Math.random() < 0.5 ? -0.55 : 0.55);
      game.fireballs.push({ x: originX + Math.cos(sideAngle) * 18, y: originY + Math.sin(sideAngle) * 10, vx: Math.cos(sideAngle) * speed * 0.92, vy: Math.sin(sideAngle) * speed * 0.92, size: 9, life: enemy.fireballLife * 0.85, kind, spin: 0 });
    }
    return;
  }
  const dir = p.x < enemy.x ? -1 : 1;
  const angle = enemy.fireMode === "cone" ? (Math.random() - 0.5) * 1.2 : -0.12 + Math.random() * 0.24;
  game.fireballs.push({ x: enemy.x + (dir > 0 ? enemy.w : -8), y: originY, vx: Math.cos(angle) * dir * speed, vy: Math.sin(angle) * speed - 18, size: 10, life: enemy.fireballLife, kind, spin: 0 });
}

function updateFireballs(dt, p) {
  const pace = game.musicPace || 1;
  for (let i = game.fireballs.length - 1; i >= 0; i -= 1) {
    const f = game.fireballs[i];
    f.x += f.vx * dt;
    f.y += f.vy * dt;
    f.vy += 200 * pace * dt;
    f.spin = (f.spin || 0) + dt * 9;
    f.life -= dt * pace;
    f.size = Math.max(4, f.size - dt * 2);
    if (hit(p.x, p.y, p.w, p.h, f.x - f.size / 2, f.y - f.size / 2, f.size, f.size)) {
      game.fireballs.splice(i, 1);
      endGame();
    } else if (f.life <= 0 || f.y > 460 || f.x < game.cameraX - 100 || f.x > game.cameraX + SCREEN_W + 100) game.fireballs.splice(i, 1);
  }
}

function updateHeartShots(dt) {
  for (let i = game.heartShots.length - 1; i >= 0; i -= 1) {
    const shot = game.heartShots[i];
    shot.x += shot.vx * dt;
    shot.y += shot.vy * dt;
    shot.life -= dt;
    shot.spin += dt * 8;
    let consumed = false;
    for (const enemy of game.enemies) {
      if (!enemy.alive) continue;
      if (hit(shot.x - shot.size / 2, shot.y - shot.size / 2, shot.size, shot.size, enemy.x, enemy.y - enemy.h, enemy.w, enemy.h)) {
        enemy.alive = false;
        game.score += 180;
        game.combo += 1;
        game.comboTimer = 2;
        createPowerBurst(enemy.x + enemy.w / 2, enemy.y - enemy.h / 2, 14, ["#ff69b4", "#fff8dc", "#ffd700"]);
        consumed = true;
        break;
      }
    }
    if (!consumed) {
      for (let f = game.fireballs.length - 1; f >= 0; f -= 1) {
        const fireball = game.fireballs[f];
        if (hit(shot.x - shot.size / 2, shot.y - shot.size / 2, shot.size, shot.size, fireball.x - fireball.size / 2, fireball.y - fireball.size / 2, fireball.size, fireball.size)) {
          game.fireballs.splice(f, 1);
          game.score += 80;
          createPowerBurst(fireball.x, fireball.y, 8, ["#ff69b4", "#ffd700", "#ffffff"]);
          consumed = true;
          break;
        }
      }
    }
    if (consumed || shot.life <= 0 || shot.x < game.cameraX - 80 || shot.x > game.cameraX + SCREEN_W + 80 || shot.y < -80 || shot.y > SCREEN_H + 80) {
      game.heartShots.splice(i, 1);
    }
  }
}

function shootHeart() {
  if (state.mode !== "game") return toggleLike();
  if (!state.character || characterSelect.hidden === false) return;
  if (game.gameOver) return resetGame();
  if (game.roundIntroPhase !== "done") return;
  const p = game.player;
  if (p.heartTimer <= 0) {
    beep(150, 0.035, 0.02);
    return;
  }
  if (p.shotCooldown > 0) return;
  p.shotCooldown = 0.18;
  const dir = p.facing || 1;
  game.heartShots.push({
    x: p.x + p.w / 2 + dir * 20,
    y: p.y + p.h * 0.42,
    vx: dir * 620 * (game.musicPace || 1),
    vy: -40,
    size: usesYyqxTheme() ? 24 : 18,
    life: 0.95,
    spin: 0,
    kind: usesYyqxTheme() ? "rose" : "heart",
  });
  haptic(25);
  beep(680, 0.04, 0.026);
}

function activateQuestionReward(block) {
  const reward = block.reward || questionRewards[0];
  createQuestionHitEffect(block, reward);
  showRewardToast(reward.label, reward.accent);
  if (reward.type === "points") return activateBonusReward(block, reward);
  if (reward.type === "jump") return activateJumpReward(block, reward);
  if (reward.type === "shock") return activateShockReward(block, reward);
  if (reward.type === "heart") return activateHeartReward(block, reward);
  return activatePowerBunny(block, reward);
}

function createQuestionHitEffect(block, reward) {
  const x = block.x + block.w / 2;
  const y = block.y + block.h / 2;
  const colors = [reward.accent, reward.glow, "#ffffff"];
  for (let i = 0; i < 14; i += 1) {
    const edge = i % 4;
    const px = edge === 0 ? block.x : edge === 1 ? block.x + block.w : block.x + Math.random() * block.w;
    const py = edge === 2 ? block.y : edge === 3 ? block.y + block.h : block.y + Math.random() * block.h;
    const angle = Math.atan2(py - y, px - x) + (Math.random() - 0.5) * 0.8;
    const speed = 80 + Math.random() * 130;
    const life = 0.28 + Math.random() * 0.2;
    game.powerBursts.push({
      x: px,
      y: py,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 35,
      life,
      maxLife: life,
      size: 2 + Math.random() * 2.5,
      color: colors[i % colors.length],
      spin: Math.random() * Math.PI * 2,
      kind: "pixel-pop",
    });
  }
}

function showRewardToast(text, color = "#ffd700") {
  game.rewardToastText = text;
  game.rewardToastColor = color;
  game.rewardToastTimer = 1.35;
}

function activatePowerBunny(block, reward = questionRewards[0]) {
  const p = game.player;
  p.powerTimer = 8;
  p.trailTimer = 0;
  p.jumpsLeft = 2;
  p.vy = -520;
  p.squash = 0.85;
  game.score += 300;
  game.combo += 3;
  game.comboTimer = 2;
  createPowerBurst(block.x + block.w / 2, block.y + block.h / 2, 30);
  haptic(70);
  beep(660, 0.055, 0.035);
  window.setTimeout(() => beep(880, 0.055, 0.032), 70);
  window.setTimeout(() => beep(1320, 0.07, 0.028), 140);
}

function activateBonusReward(block, reward) {
  const p = game.player;
  p.vy = -420;
  p.squash = 0.65;
  game.score += 800;
  game.combo += 5;
  game.comboTimer = 2.4;
  createPowerBurst(block.x + block.w / 2, block.y + block.h / 2, 34, [reward.accent, reward.glow, "#ffffff"]);
  haptic(50);
  beep(980, 0.05, 0.03);
  window.setTimeout(() => beep(1220, 0.045, 0.028), 70);
}

function activateJumpReward(block, reward) {
  const p = game.player;
  p.jumpBoostTimer = 10;
  p.jumpsLeft = 3;
  p.vy = -760;
  p.squash = 0.9;
  game.score += 250;
  game.combo += 2;
  game.comboTimer = 2;
  createPowerBurst(block.x + block.w / 2, block.y + block.h / 2, 28, [reward.accent, reward.glow, "#ffffff"]);
  haptic(60);
  beep(760, 0.055, 0.032);
  window.setTimeout(() => beep(1120, 0.065, 0.028), 90);
}

function activateShockReward(block, reward) {
  const p = game.player;
  const roseOrbit = usesYyqxTheme() || reward.roseOrbit;
  let cleared = 0;
  for (const enemy of game.enemies) {
    if (!enemy.alive) continue;
    if (Math.abs(enemy.x - p.x) < SCREEN_W * 0.9) {
      enemy.alive = false;
      cleared += 1;
      createPowerBurst(enemy.x + enemy.w / 2, enemy.y - enemy.h / 2, 10, roseOrbit ? ["#d44745", "#ff9aa4", "#fff1d6"] : [reward.accent, "#ffd700", "#ffffff"], roseOrbit ? "rose" : "spark");
    }
  }
  cleared += game.fireballs.length;
  game.fireballs = [];
  p.vy = -480;
  p.squash = 0.75;
  game.score += 350 + cleared * 120;
  game.combo += Math.max(3, cleared);
  game.comboTimer = 2.5;
  if (roseOrbit) {
    createRoseOrbit(12);
    createPowerBurst(block.x + block.w / 2, block.y + block.h / 2, 24, ["#d44745", "#ff9aa4", "#fff1d6"], "rose");
  } else {
    createPowerBurst(block.x + block.w / 2, block.y + block.h / 2, 42, [reward.accent, reward.glow, "#ffffff"]);
  }
  haptic(80);
  beep(roseOrbit ? 620 : 520, 0.06, 0.04);
  window.setTimeout(() => beep(roseOrbit ? 920 : 1040, 0.08, 0.035), 90);
}

function activateHeartReward(block, reward) {
  const p = game.player;
  p.heartTimer = 10;
  p.shotCooldown = 0;
  p.vy = -500;
  p.squash = 0.75;
  game.score += 250;
  game.combo += 2;
  game.comboTimer = 2.2;
  createPowerBurst(block.x + block.w / 2, block.y + block.h / 2, 32, [reward.accent, reward.glow, "#ffd700"]);
  for (let i = 0; i < 3; i += 1) {
    game.heartShots.push({
      x: block.x + block.w / 2,
      y: block.y + block.h / 2,
      vx: (i - 1) * 180 + p.facing * 420,
      vy: -180 + i * 90,
      size: usesYyqxTheme() ? 22 : 16,
      life: 0.75,
      spin: i,
      kind: usesYyqxTheme() ? "rose" : "heart",
    });
  }
  haptic(65);
  beep(720, 0.055, 0.032);
  window.setTimeout(() => beep(980, 0.055, 0.03), 80);
}

function createPowerBurst(x, y, count = 18, colors = ["#ffd700", "#ff69b4", "#7df9ff", "#ffffff"], kind = "spark") {
  for (let i = 0; i < count; i += 1) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const speed = 90 + Math.random() * 180;
    const life = 0.45 + Math.random() * 0.35;
    game.powerBursts.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 60,
      life,
      maxLife: life,
      size: 3 + Math.random() * 5,
      color: colors[i % colors.length],
      spin: Math.random() * Math.PI * 2,
      kind,
    });
  }
}

function createRoseOrbit(count = 10) {
  const p = game.player;
  for (let i = 0; i < count; i += 1) {
    const life = 1.65 + Math.random() * 0.35;
    game.powerBursts.push({
      x: p.x + p.w / 2,
      y: p.y + p.h * 0.36,
      vx: 0,
      vy: 0,
      life,
      maxLife: life,
      size: 10 + Math.random() * 4,
      color: "#d44745",
      spin: (Math.PI * 2 * i) / count,
      orbitRadius: 42 + (i % 3) * 8,
      orbitSpeed: 4.2 + Math.random() * 1.4,
      kind: "rose-orbit",
    });
  }
}

function animateScenery(dt) {
  game.globalTime += dt;
  for (const particle of game.particles) {
    particle.x += particle.vx * dt;
    particle.y += particle.vy * dt;
    particle.rotation += particle.rotSpeed * dt;
    if (particle.y > 440) {
      particle.y = -20;
      particle.x = game.cameraX + Math.random() * SCREEN_W;
    }
    if (particle.x < game.cameraX - 40) particle.x = game.cameraX + SCREEN_W + Math.random() * 200;
  }
  for (const cloud of game.clouds) {
    cloud.x += cloud.speed * (0.85 + game.musicPace * 0.2) * dt;
    if (cloud.x > game.worldW + 200) cloud.x = -cloud.w - 100;
  }
  for (let i = game.powerTrails.length - 1; i >= 0; i -= 1) {
    const trail = game.powerTrails[i];
    trail.life -= dt;
    if (trail.life <= 0) game.powerTrails.splice(i, 1);
  }
  for (let i = game.powerBursts.length - 1; i >= 0; i -= 1) {
    const burst = game.powerBursts[i];
    if (burst.kind === "rose-orbit") {
      burst.life -= dt;
      burst.spin += dt * burst.orbitSpeed;
      if (burst.life <= 0) game.powerBursts.splice(i, 1);
      continue;
    }
    burst.x += burst.vx * dt;
    burst.y += burst.vy * dt;
    burst.vy += 520 * dt;
    burst.life -= dt;
    burst.spin += dt * 8;
    if (burst.life <= 0) game.powerBursts.splice(i, 1);
  }
}

function animatePlayer(dt, p) {
  p.animTime += dt;
  if (p.powerTimer > 0) {
    p.powerTimer = Math.max(0, p.powerTimer - dt);
    p.trailTimer -= dt;
    if (p.trailTimer <= 0) {
      p.trailTimer = 0.045;
      game.powerTrails.push({
        x: p.x + p.w / 2,
        y: p.y + p.h / 2,
        facing: p.facing,
        life: 0.32,
        maxLife: 0.32,
        phase: p.animTime,
      });
    }
  }
  if (p.jumpBoostTimer > 0) {
    p.jumpBoostTimer = Math.max(0, p.jumpBoostTimer - dt);
    if (p.jumpBoostTimer <= 0 && p.jumpsLeft > 2) p.jumpsLeft = 2;
  }
  if (p.heartTimer > 0) p.heartTimer = Math.max(0, p.heartTimer - dt);
  if (p.shotCooldown > 0) p.shotCooldown = Math.max(0, p.shotCooldown - dt);
  p.blinkTimer -= dt;
  if (p.blinkTimer <= 0) {
    p.blinkDuration = 0.15;
    p.blinkTimer = 2 + Math.random() * 3;
  }
  if (p.blinkDuration > 0) p.blinkDuration -= dt;
  if (Math.abs(p.vx) > 20 && p.onGround) {
    p.walkTimer += dt;
    if (p.walkTimer > 0.125) {
      p.walkTimer -= 0.125;
      p.walkFrame = (p.walkFrame + 1) % 4;
    }
  } else {
    p.walkFrame = 0;
    p.walkTimer = 0;
  }
  if (p.squash > 0) p.squash = Math.max(0, p.squash - dt * 8);
  p.tailWag = Math.sin(p.animTime * 4) * 0.8;
  if (game.comboTimer > 0) {
    game.comboTimer -= dt;
    if (game.comboTimer <= 0) {
      game.maxCombo = Math.max(game.maxCombo, game.combo);
      game.combo = 0;
    }
  }
}

function endGame() {
  if (game.gameOver) return;
  game.gameOver = true;
  game.maxCombo = Math.max(game.maxCombo, game.combo);
  haptic(70);
  playGameOverSound();
}

function hit(x, y, w, h, bx, by, bw, bh) {
  return x < bx + bw && x + w > bx && y < by + bh && y + h > by;
}

function drawGame() {
  ctx.save();
  drawSky();
  drawWorld();
  drawHud();
  drawIntro();
  drawGameOver();
  ctx.restore();
}

function drawSky() {
  const gradient = ctx.createLinearGradient(0, 0, 0, SCREEN_H);
  gradient.addColorStop(0, "#05050f");
  gradient.addColorStop(0.3, "#0d0d2b");
  gradient.addColorStop(0.55, "#1a1035");
  gradient.addColorStop(0.75, "#2a1540");
  gradient.addColorStop(1, "#1a0a25");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  const time = game.globalTime;
  for (const star of game.stars) {
    const x = ((star.x - game.cameraX * 0.1) % SCREEN_W + SCREEN_W) % SCREEN_W;
    const alpha = star.brightness * (0.5 + 0.5 * Math.sin(time * star.twinkleSpeed + star.twinkleOffset));
    if (alpha < 0.1) continue;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = star.size > 2 ? "#fff" : "#e8e0ff";
    ctx.fillRect(x, star.y, star.size, star.size);
  }
  ctx.globalAlpha = 1;
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = "#f0e6ff";
  ctx.beginPath();
  ctx.arc(SCREEN_W * 0.78, 56, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

function drawWorld() {
  const cam = game.cameraX;
  drawHills(0, 0.2, "#120a20");
  drawHills(1, 0.35, "#1a0f2a");
  for (const cloud of game.clouds) drawCloud(cloud, cam);
  for (const building of game.buildings) drawBuilding(building, cam);
  for (const particle of game.particles) drawParticle(particle, cam);
  for (const block of game.blocks) drawBlock(block, cam);
  for (const platform of game.platforms) drawPlatform(platform, cam);
  for (const coin of game.coins) drawCoin(coin, cam);
  for (const enemy of game.enemies) drawEnemy(enemy, cam);
  for (const fireball of game.fireballs) drawFireball(fireball, cam);
  for (const shot of game.heartShots) drawHeartShot(shot, cam);
  for (const trail of game.powerTrails) drawPowerTrail(trail, cam);
  for (const burst of game.powerBursts) drawPowerBurst(burst, cam);
  drawPlayer(cam);
}

function drawHills(layer, factor, color) {
  for (const hill of game.hills) {
    if (hill.layer !== layer) continue;
    const x = hill.x - game.cameraX * factor;
    if (x + hill.w < -100 || x > SCREEN_W + 100) continue;
    ctx.fillStyle = color;
    const radius = hill.w / 2;
    const center = x + radius;
    for (let row = 0; row < hill.h; row += 1) {
      const width = radius * Math.sqrt(1 - row / hill.h) * 2;
      ctx.fillRect(center - width / 2, 440 - row, width, 1);
    }
  }
}

function drawCloud(cloud, cam) {
  const x = cloud.x - cam * 0.4;
  if (x + cloud.w < -20 || x > SCREEN_W + 20) return;
  ctx.globalAlpha = cloud.opacity;
  ctx.fillStyle = "#c0b0e0";
  ctx.fillRect(x, cloud.y + cloud.h * 0.2, cloud.w, cloud.h * 0.6);
  ctx.fillRect(x + cloud.w * 0.2, cloud.y, cloud.w * 0.6, cloud.h);
  ctx.globalAlpha = 1;
}

function drawBuilding(building, cam) {
  const x = building.x - cam * 0.6;
  if (x + building.w < -20 || x > SCREEN_W + 20) return;
  if (building.set === "yyqxStreet") {
    const image = gameAssets.yyqxStreet;
    if (image.complete && image.naturalWidth > 0) {
      ctx.globalAlpha = 0.94;
      ctx.drawImage(image, x, 440 - building.h, building.w, building.h);
      ctx.globalAlpha = 1;
    }
    return;
  }
  if (building.set === "wslStreet") {
    const image = gameAssets.wslStreet;
    if (image.complete && image.naturalWidth > 0) {
      ctx.globalAlpha = 0.94;
      ctx.drawImage(image, x, 440 - building.h, building.w, building.h);
      ctx.globalAlpha = 1;
    }
    return;
  }
  const image = building.set === "yyqx" ? gameAssets.yyqxBuildings?.[building.spriteIndex] : gameAssets.buildings?.[building.spriteIndex];
  if (image?.complete && image.naturalWidth > 0) {
    const ratio = image.naturalWidth / image.naturalHeight;
    let width = building.w;
    let height = width / ratio;
    if (height < building.h * 0.7) {
      height = building.h;
      width = height * ratio;
    }
    ctx.globalAlpha = 0.9;
    ctx.drawImage(image, x + (building.w - width) / 2, 440 - height, width, height);
    ctx.globalAlpha = 1;
  } else {
    ctx.fillStyle = "#1a1a2e";
    ctx.fillRect(x, building.y, building.w, building.h);
  }
}

function drawParticle(particle, cam) {
  const sway = particle.drift ? Math.sin(game.globalTime * 1.2 + particle.drift) * 10 : 0;
  const x = particle.x - cam * 0.6 + sway;
  if (x < -10 || x > SCREEN_W + 10) return;
  ctx.save();
  ctx.translate(x, particle.y);
  ctx.rotate(particle.rotation);
  ctx.globalAlpha = particle.type === "rose" ? 0.72 : 0.6;
  if (particle.type === "rose") {
    drawMiniRose(0, 0, particle.size);
  } else if (particle.type === "rose-petal") {
    drawRosePetal(0, 0, particle.size);
  } else {
    ctx.fillStyle = particle.type === "heart" ? "#ff69b4" : "#ffb6c1";
    ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
  }
  ctx.restore();
  ctx.globalAlpha = 1;
}

function drawMiniRose(x, y, size) {
  const s = Math.max(1.5, size / 5);
  ctx.fillStyle = "#2d8a45";
  ctx.fillRect(x - s * 2.4, y + s * 1.2, s * 2.8, s * 0.75);
  ctx.fillRect(x - s * 1.2, y + s * 0.3, s * 0.8, s * 1.5);
  ctx.fillStyle = "#8a1f29";
  ctx.fillRect(x - s * 1.4, y - s * 1.4, s * 2.8, s * 2.8);
  ctx.fillStyle = "#d94b55";
  ctx.fillRect(x - s * 0.6, y - s * 2, s * 1.5, s * 0.9);
  ctx.fillRect(x - s * 2, y - s * 0.4, s * 1.2, s * 1.2);
  ctx.fillRect(x + s * 0.8, y - s * 0.3, s * 1.2, s * 1.2);
  ctx.fillRect(x - s * 0.4, y + s * 0.8, s * 1.5, s * 0.9);
  ctx.fillStyle = "#fff1d6";
  ctx.fillRect(x + s * 0.1, y - s * 0.2, s * 0.55, s * 0.55);
}

function drawRosePetal(x, y, size) {
  const s = Math.max(2, size);
  ctx.fillStyle = "#d94b55";
  ctx.fillRect(x - s * 0.45, y - s * 0.25, s * 0.9, s * 0.5);
  ctx.fillRect(x - s * 0.25, y - s * 0.45, s * 0.5, s * 0.9);
  ctx.fillStyle = "#ff9aa4";
  ctx.fillRect(x - s * 0.12, y - s * 0.24, s * 0.24, s * 0.24);
}

function drawBlock(block, cam) {
  const x = block.x - cam;
  if (x + block.w < 0 || x > SCREEN_W) return;

  if (block.type === "question") {
    const reward = block.reward || questionRewards[0];
    const pulse = Math.min(1, 0.5 + Math.sin(game.globalTime * 7 + block.x * 0.02) * 0.5 + game.beatPulse * 0.22);
    const bob = block.hit ? 0 : Math.sin(game.globalTime * 4 + block.x * 0.01) * 2;
    const y = block.y + bob;
    if (!block.hit) {
      ctx.save();
      ctx.globalAlpha = 0.1 + pulse * 0.12;
      ctx.fillStyle = reward.accent;
      ctx.fillRect(x - 3, y - 3, block.w + 6, 2);
      ctx.fillRect(x - 3, y + block.h + 1, block.w + 6, 2);
      ctx.fillRect(x - 3, y - 1, 2, block.h + 2);
      ctx.fillRect(x + block.w + 1, y - 1, 2, block.h + 2);
      ctx.globalAlpha = 0.12 + pulse * 0.1;
      ctx.fillStyle = reward.glow;
      ctx.fillRect(x + 6, y - 7, block.w - 12, 2);
      ctx.fillRect(x + 6, y + block.h + 5, block.w - 12, 2);
      for (let i = 0; i < 4; i += 1) {
        const sx = x + 4 + i * 8 + Math.sin(game.globalTime * 5 + i) * 2;
        const sy = y - 8 + (i % 2) * (block.h + 16);
        ctx.fillRect(sx, sy, 2, 2);
      }
      ctx.restore();
    }

    ctx.fillStyle = block.hit ? "#4a2038" : "#ff1493";
    ctx.fillRect(x, y, block.w, block.h);
    ctx.fillStyle = block.hit ? "#6b2b56" : "#ff6ac6";
    ctx.fillRect(x + 3, y + 3, block.w - 6, 4);
    ctx.fillRect(x + 3, y + 3, 4, block.h - 6);
    ctx.fillStyle = block.hit ? "#251126" : "#b5006e";
    ctx.fillRect(x + 3, y + block.h - 7, block.w - 6, 4);
    ctx.fillRect(x + block.w - 7, y + 3, 4, block.h - 6);
    ctx.fillStyle = block.hit ? "#160a18" : "#5b1148";
    ctx.fillRect(x, y + block.h - 3, block.w, 3);
    ctx.fillRect(x + block.w - 3, y, 3, block.h);

    if (!block.hit) {
      ctx.fillStyle = reward.accent;
      ctx.fillRect(x + 3, y + 3, 5, 5);
      ctx.fillRect(x + block.w - 8, y + 3, 5, 5);
      ctx.fillRect(x + 3, y + block.h - 8, 5, 5);
      ctx.fillRect(x + block.w - 8, y + block.h - 8, 5, 5);
      ctx.fillStyle = pulse > 0.35 ? "#fff8dc" : reward.glow;
      ctx.font = '17px "Press Start 2P"';
      ctx.fillText("?", x + 7, y + 22);
      ctx.fillStyle = "#ffffff";
      ctx.globalAlpha = 0.85 * pulse;
      ctx.fillRect(x + 21, y + 6, 4, 2);
      ctx.fillRect(x + 24, y + 9, 2, 4);
      ctx.globalAlpha = 0.55 + pulse * 0.35;
      if (reward.type === "power") {
        ctx.fillStyle = "#ffd700";
        ctx.fillRect(x + 13, y + block.h - 9, 6, 3);
      } else if (reward.type === "points") {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(x + 12, y + block.h - 10, 8, 2);
        ctx.fillRect(x + 15, y + block.h - 13, 2, 8);
      } else if (reward.type === "jump") {
        ctx.fillStyle = "#b8ff3d";
        ctx.fillRect(x + 12, y + block.h - 8, 4, 3);
        ctx.fillRect(x + 16, y + block.h - 11, 4, 3);
      } else if (reward.type === "shock") {
        if (usesYyqxTheme() || reward.roseOrbit) {
          ctx.save();
          ctx.translate(x + 16, y + block.h - 10);
          drawMiniRose(0, 0, 10);
          ctx.restore();
        } else {
          ctx.fillStyle = "#ff8cff";
          ctx.fillRect(x + 13, y + block.h - 12, 6, 6);
          ctx.fillRect(x + 15, y + block.h - 15, 2, 12);
          ctx.fillRect(x + 10, y + block.h - 10, 12, 2);
        }
      } else {
        ctx.fillStyle = "#ff69b4";
        ctx.fillRect(x + 11, y + block.h - 12, 4, 4);
        ctx.fillRect(x + 17, y + block.h - 12, 4, 4);
        ctx.fillRect(x + 13, y + block.h - 8, 6, 4);
      }
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = "#28182a";
      ctx.font = '13px "Press Start 2P"';
      ctx.fillText("?", x + 9, y + 20);
    }
    return;
  }

  if (block.hit) return;
  ctx.fillStyle = "#1a1a1a";
  ctx.fillRect(x, block.y, block.w, block.h);
  ctx.fillStyle = "#ff69b4";
  ctx.fillRect(x, block.y, block.w, 3);
  ctx.fillStyle = "#c71585";
  ctx.fillRect(x, block.y + block.h - 3, block.w, 3);
}

function drawPlatform(platform, cam) {
  const x = platform.x - cam;
  if (x + platform.w < 0 || x > SCREEN_W) return;
  if (platform.type === "ground") {
    ctx.fillStyle = "#2a2030";
    ctx.fillRect(x, platform.y, platform.w, platform.h);
    ctx.fillStyle = "#ff69b4";
    ctx.fillRect(x, platform.y, platform.w, 3);
    ctx.fillStyle = "#4a2060";
    ctx.fillRect(x, platform.y + platform.h - 3, platform.w, 3);
    return;
  }

  const variant = platform.variant || "neon";
  if (variant === "roof") {
    ctx.fillStyle = "#3a1830";
    ctx.fillRect(x, platform.y + 4, platform.w, platform.h - 4);
    ctx.fillStyle = "#ff69b4";
    for (let i = 0; i < platform.w; i += 12) ctx.fillRect(x + i, platform.y, 9, 5);
    ctx.fillStyle = "#120a20";
    ctx.fillRect(x, platform.y + platform.h - 3, platform.w, 3);
    return;
  }
  if (variant === "glass") {
    ctx.globalAlpha = 0.82;
    ctx.fillStyle = "#16314a";
    ctx.fillRect(x, platform.y, platform.w, platform.h);
    ctx.fillStyle = "#7df9ff";
    ctx.fillRect(x, platform.y, platform.w, 3);
    ctx.fillRect(x + 6, platform.y + 6, Math.max(18, platform.w * 0.35), 2);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#07111c";
    ctx.fillRect(x, platform.y + platform.h - 2, platform.w, 2);
    return;
  }
  if (variant === "thin") {
    ctx.fillStyle = "#120a20";
    ctx.fillRect(x, platform.y + 4, platform.w, platform.h - 4);
    ctx.fillStyle = "#ffd700";
    ctx.fillRect(x, platform.y, platform.w, 2);
    ctx.fillStyle = "#ff69b4";
    ctx.fillRect(x + 8, platform.y + 3, platform.w - 16, 2);
    return;
  }
  if (variant === "step") {
    ctx.fillStyle = "#26142f";
    ctx.fillRect(x, platform.y, platform.w, platform.h);
    ctx.fillStyle = "#ff69b4";
    ctx.fillRect(x, platform.y, platform.w * 0.62, 3);
    ctx.fillStyle = "#7df9ff";
    ctx.fillRect(x + platform.w * 0.62, platform.y, platform.w * 0.38, 3);
    ctx.fillStyle = "#120a20";
    ctx.fillRect(x, platform.y + platform.h - 3, platform.w, 3);
    return;
  }

  ctx.fillStyle = "#2a2035";
  ctx.fillRect(x, platform.y, platform.w, platform.h);
  ctx.fillStyle = "#ff69b4";
  ctx.fillRect(x, platform.y, platform.w, 3);
  ctx.fillStyle = "#120a20";
  ctx.fillRect(x, platform.y + platform.h - 3, platform.w, 3);
}

function drawCoin(coin, cam) {
  if (coin.collected) return;
  const x = coin.x - cam;
  if (x + coin.w < 0 || x > SCREEN_W) return;
  const y = coin.y + Math.sin(game.globalTime * 4 + coin.bob) * 4;
  if (usesYyqxTheme()) {
    drawYyqxRoseCoin(x, y, coin.w, coin.h);
    return;
  }
  if (usesWslTheme()) {
    drawWslHeartCoin(x, y, coin.w, coin.h);
    return;
  }
  if (gameAssets.note?.complete && gameAssets.note.naturalWidth > 0) ctx.drawImage(gameAssets.note, x, y, coin.w, coin.h);
  else drawNoteFallback(x, y);
}

function drawWslHeartCoin(x, y, w, h) {
  const s = Math.min(w, h) / 24;
  const px = (vx, vy, vw, vh, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x + vx * s), Math.round(y + vy * s), Math.ceil(vw * s), Math.ceil(vh * s));
  };
  const pulse = 0.82 + Math.sin(game.globalTime * 5) * 0.12;
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.scale(pulse, pulse);
  ctx.translate(-x - w / 2, -y - h / 2);
  px(6, 2, 5, 3, "#ffb7d4");
  px(13, 2, 5, 3, "#ffb7d4");
  px(4, 5, 9, 5, "#ff6fae");
  px(11, 5, 9, 5, "#ff6fae");
  px(3, 10, 18, 5, "#f14c96");
  px(5, 15, 14, 4, "#df2f82");
  px(8, 19, 8, 3, "#c51f6d");
  px(10, 22, 4, 2, "#a71659");
  px(7, 5, 4, 2, "#ffd9e8");
  px(14, 5, 3, 2, "#ffd9e8");
  px(4, 9, 2, 6, "#9b174f");
  px(18, 9, 2, 6, "#9b174f");
  ctx.restore();
}

function drawYyqxRoseCoin(x, y, w, h) {
  const roseSize = Math.min(w, h) * 1.22;
  const x0 = x + (w - roseSize) / 2;
  const y0 = y + (h - roseSize) / 2;
  const s = roseSize / 24;
  const px = (vx, vy, vw, vh, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x0 + vx * s), Math.round(y0 + vy * s), Math.ceil(vw * s), Math.ceil(vh * s));
  };
  const pulse = 0.84 + Math.sin(game.globalTime * 5.2) * 0.1;
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.scale(pulse, pulse);
  ctx.translate(-x - w / 2, -y - h / 2);
  px(3, 15, 9, 3, "#2f7a3f");
  px(8, 13, 5, 3, "#1f5e32");
  px(12, 16, 8, 3, "#3b9b52");
  px(11, 10, 4, 8, "#237a34");
  px(7, 5, 10, 10, "#8b1f22");
  px(10, 2, 8, 7, "#d44745");
  px(4, 8, 8, 8, "#c72d3a");
  px(14, 8, 7, 8, "#b32330");
  px(8, 13, 10, 6, "#8f1d28");
  px(11, 7, 6, 7, "#ff727b");
  px(13, 10, 4, 4, "#5f1416");
  px(14, 8, 2, 2, "#fff1d6");
  ctx.restore();
}

function drawNoteFallback(x, y) {
  ctx.fillStyle = "#ffd700";
  ctx.fillRect(x + 9, y, 5, 19);
  ctx.fillRect(x + 4, y + 15, 14, 9);
}

function drawEnemy(enemy, cam) {
  if (!enemy.alive) return;
  const x = enemy.x - cam;
  if (x + enemy.w < -20 || x > SCREEN_W + 20) return;
  if (usesSheepEnemy()) {
    drawSheepEnemy(enemy, x);
    return;
  }
  drawWslDinoEnemy(enemy, x);
}

function drawWslDinoEnemy(enemy, x) {
  const firing = enemy.fireAnimTimer > 0;
  const faceRight = enemy.facing > 0;
  const y = enemy.y - enemy.h;
  const image = gameAssets.wslDino;
  if (!image.complete || image.naturalWidth <= 0) return drawLegacyDinoEnemy(enemy, x);
  const frames = firing ? wslDinoFrames.fire : Math.abs(enemy.vx) > 5 ? wslDinoFrames.walk : wslDinoFrames.idle;
  const frame = frames[Math.floor(enemy.walkAnimTime * (firing ? 0.38 : 0.55)) % frames.length];
  const bob = firing ? 0 : Math.sin(enemy.walkAnimTime * 0.8) * 1.2;
  const drawH = firing ? enemy.h * 1.22 : enemy.h * 1.18;
  const drawW = drawH * (frame.w / frame.h);
  const dx = Math.round(x + enemy.w / 2 - drawW / 2);
  const dy = Math.round(y + enemy.h - drawH + bob);

  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,.28)";
  ctx.fillRect(Math.round(x + 6), Math.round(enemy.y - 3), Math.round(enemy.w - 10), 4);
  const shouldFlip = firing ? !faceRight : faceRight;
  if (shouldFlip) {
    ctx.translate(Math.round(x + enemy.w / 2), 0);
    ctx.scale(-1, 1);
    ctx.drawImage(image, frame.x, frame.y, frame.w, frame.h, Math.round(-drawW / 2), dy, drawW, drawH);
  } else {
    ctx.drawImage(image, frame.x, frame.y, frame.w, frame.h, dx, dy, drawW, drawH);
  }
  ctx.restore();
}

function drawLegacyDinoEnemy(enemy, x) {
  const image = enemy.fireAnimTimer > 0 ? gameAssets.dinoFire : gameAssets.dinoWalk;
  const y = enemy.y - enemy.h;
  if (image?.complete && image.naturalWidth > 0) {
    ctx.save();
    if (enemy.facing > 0) {
      ctx.translate(x + enemy.w, y);
      ctx.scale(-1, 1);
      ctx.drawImage(image, 0, 0, enemy.w, enemy.h);
    } else ctx.drawImage(image, x, y, enemy.w, enemy.h);
    ctx.restore();
  } else {
    ctx.fillStyle = "#d8cece";
    ctx.fillRect(x + 8, y + 10, 32, 28);
    ctx.fillStyle = "#ff69b4";
    ctx.fillRect(x + 14, y + 6, 20, 8);
  }
}

function usesSheepEnemy() {
  return usesYyqxTheme();
}

function usesWslTheme() {
  return (tracks[state.index]?.artist || "").includes("汪苏泷");
}

function usesYyqxTheme() {
  return (tracks[state.index]?.artist || "").includes("易烊千玺");
}

function drawSheepEnemy(enemy, x) {
  const firing = enemy.fireAnimTimer > 0;
  const faceRight = enemy.facing > 0;
  const image = gameAssets.yyqxSprite;
  if (!image.complete || image.naturalWidth <= 0) return;
  const frames = firing ? yyqxEnemyFrames.attack : Math.abs(enemy.vx) > 5 ? yyqxEnemyFrames.run : yyqxEnemyFrames.idle;
  const frame = frames[Math.floor(enemy.walkAnimTime * (firing ? 0.34 : 0.55)) % frames.length];
  const y = enemy.y - enemy.h;
  const bob = firing ? 0 : Math.sin(enemy.walkAnimTime * 0.8) * 1.2;
  const drawH = firing ? enemy.h * 1.28 : enemy.h * 1.18;
  const drawW = drawH * (frame.w / frame.h);
  const dx = Math.round(x + enemy.w / 2 - drawW / 2);
  const dy = Math.round(y + enemy.h - drawH + bob);
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,.28)";
  ctx.fillRect(Math.round(x + 6), Math.round(enemy.y - 3), Math.round(enemy.w - 10), 4);
  if (!faceRight) {
    ctx.translate(Math.round(x + enemy.w / 2), 0);
    ctx.scale(-1, 1);
    ctx.drawImage(image, frame.x, frame.y, frame.w, frame.h, Math.round(-drawW / 2), dy, drawW, drawH);
  } else {
    ctx.drawImage(image, frame.x, frame.y, frame.w, frame.h, dx, dy, drawW, drawH);
  }
  ctx.restore();
}

function drawSheepRose(x, y) {
  ctx.fillStyle = "#237a34";
  ctx.fillRect(x - 8, y + 4, 14, 2);
  ctx.fillRect(x - 4, y + 2, 5, 4);
  ctx.fillStyle = "#8b1f22";
  ctx.fillRect(x + 3, y - 5, 9, 9);
  ctx.fillStyle = "#d44745";
  ctx.fillRect(x + 5, y - 7, 6, 3);
  ctx.fillRect(x + 6, y + 4, 5, 3);
  ctx.fillStyle = "#5f1416";
  ctx.fillRect(x + 6, y - 3, 4, 4);
}

function drawFireball(fireball, cam) {
  const x = fireball.x - cam;
  if (fireball.kind === "flower") {
    drawFlowerProjectile(x, fireball.y, fireball.size, fireball.spin || 0);
    return;
  }
  ctx.fillStyle = "#ff7a18";
  ctx.fillRect(x - fireball.size / 2, fireball.y - fireball.size / 2, fireball.size, fireball.size);
  ctx.fillStyle = "#ffd700";
  ctx.fillRect(x - fireball.size / 4, fireball.y - fireball.size / 4, fireball.size / 2, fireball.size / 2);
}

function drawFlowerProjectile(x, y, size, spin) {
  const s = Math.max(2.5, size / 3);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(spin);
  ctx.globalAlpha = 0.35;
  ctx.fillStyle = "#ff9aa4";
  ctx.fillRect(-s * 5.5, -s * 0.45, s * 3.2, s * 0.9);
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#237a34";
  ctx.fillRect(-s * 3.2, -s * 0.35, s * 2.7, s * 0.7);
  ctx.fillRect(-s * 1.3, -s * 1.1, s * 0.8, s * 0.8);
  ctx.fillStyle = "#8b1f22";
  ctx.fillRect(-s * 0.7, -s * 1.7, s * 2.8, s * 2.8);
  ctx.fillStyle = "#d44745";
  ctx.fillRect(-s * 0.1, -s * 2.2, s * 1.4, s * 1);
  ctx.fillRect(-s * 0.1, s * 1.1, s * 1.4, s * 1);
  ctx.fillRect(-s * 1.4, -s * 0.7, s, s * 1.4);
  ctx.fillRect(s * 1.3, -s * 0.7, s, s * 1.4);
  ctx.fillStyle = "#ff7b84";
  ctx.fillRect(-s * 0.4, -s * 0.9, s * 1.9, s * 1.8);
  ctx.fillStyle = "#5f1416";
  ctx.fillRect(s * 0.35, -s * 0.35, s * 0.7, s * 0.7);
  ctx.fillStyle = "#fff1d6";
  ctx.fillRect(s * 0.55, -s * 0.15, s * 0.35, s * 0.35);
  ctx.restore();
}

function drawHeartShot(shot, cam) {
  const x = shot.x - cam;
  const y = shot.y;
  if (shot.kind === "rose") {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(shot.spin);
    ctx.globalAlpha = Math.min(1, shot.life * 2);
    drawFlowerProjectile(0, 0, shot.size, 0);
    ctx.restore();
    return;
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(shot.spin);
  ctx.globalAlpha = Math.min(1, shot.life * 2);
  ctx.fillStyle = "#ff69b4";
  const s = shot.size / 4;
  ctx.fillRect(-s * 2, -s, s * 2, s * 2);
  ctx.fillRect(0, -s, s * 2, s * 2);
  ctx.fillRect(-s, s, s * 2, s * 2);
  ctx.fillStyle = "#fff8dc";
  ctx.fillRect(-s * 0.5, -s * 0.5, s, s);
  ctx.restore();
}

function drawPowerTrail(trail, cam) {
  const alpha = Math.max(0, trail.life / trail.maxLife);
  const x = trail.x - cam - trail.facing * (1 - alpha) * 18;
  const y = trail.y + Math.sin(trail.phase * 12) * 2;
  ctx.save();
  ctx.globalAlpha = alpha * 0.45;
  ctx.fillStyle = alpha > 0.65 ? "#7df9ff" : alpha > 0.35 ? "#ff69b4" : "#ffd700";
  ctx.fillRect(x - 17, y - 23, 34, 46);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(x - 10, y - 32, 7, 10);
  ctx.fillRect(x + 3, y - 32, 7, 10);
  ctx.restore();
}

function drawPowerBurst(burst, cam) {
  const alpha = Math.max(0, burst.life / burst.maxLife);
  if (burst.kind === "rose-orbit") {
    const p = game.player;
    const x = p.x + p.w / 2 - cam + Math.cos(burst.spin) * burst.orbitRadius;
    const y = p.y + p.h * 0.36 + Math.sin(burst.spin) * burst.orbitRadius * 0.62;
    ctx.save();
    ctx.globalAlpha = Math.min(1, alpha * 1.25);
    ctx.translate(x, y);
    ctx.rotate(burst.spin * 1.8);
    drawMiniRose(0, 0, burst.size);
    ctx.restore();
    return;
  }
  const x = burst.x - cam;
  const y = burst.y;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(burst.spin);
  ctx.globalAlpha = alpha;
  if (burst.kind === "pixel-pop") {
    ctx.fillStyle = burst.color;
    const s = Math.max(2, burst.size * (0.65 + alpha * 0.7));
    ctx.fillRect(Math.round(-s / 2), Math.round(-s / 2), Math.round(s), Math.round(s));
    ctx.globalAlpha = alpha * 0.55;
    ctx.fillRect(Math.round(-s * 1.7), Math.round(-s * 0.25), Math.round(s * 3.4), Math.max(1, Math.round(s * 0.5)));
    ctx.restore();
    return;
  }
  if (burst.kind === "rose") {
    drawMiniRose(0, 0, burst.size * 1.35);
    ctx.restore();
    return;
  }
  ctx.fillStyle = burst.color;
  const s = burst.size * (0.6 + alpha);
  ctx.fillRect(-s / 2, -s / 2, s, s);
  ctx.fillRect(-s * 0.18, -s * 0.95, s * 0.36, s * 1.9);
  ctx.fillRect(-s * 0.95, -s * 0.18, s * 1.9, s * 0.36);
  ctx.restore();
}

function drawPlayer(cam) {
  if (state.character === "pepe" && drawPepePlayer(cam)) return;
  const p = game.player;
  const scale = 0.7;
  const x = p.x + p.w / 2 - cam;
  const y = p.y + p.h;
  const powered = p.powerTimer > 0;
  if (powered) {
    const pulse = 0.5 + Math.sin(game.globalTime * 14) * 0.18;
    ctx.save();
    ctx.globalAlpha = 0.35 + pulse * 0.25;
    ctx.fillStyle = "#ffd700";
    ctx.fillRect(x - 24, y - 58, 48, 58);
    ctx.fillStyle = "#7df9ff";
    ctx.fillRect(x - 32, y - 42, 64, 18);
    ctx.fillStyle = "#ff69b4";
    ctx.fillRect(x - 18, y - 68, 36, 12);
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = "#ffffff";
    for (let i = 0; i < 5; i += 1) {
      const angle = game.globalTime * 5 + i * 1.26;
      const sx = x + Math.cos(angle) * 30;
      const sy = y - 34 + Math.sin(angle) * 24;
      ctx.fillRect(sx - 2, sy - 2, 4, 4);
      ctx.fillRect(sx - 1, sy - 5, 2, 10);
      ctx.fillRect(sx - 5, sy - 1, 10, 2);
    }
    ctx.restore();
  }
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.scale(scale, scale);

  const facing = p.facing;
  const walking = Math.abs(p.vx) > 20 && p.onGround;
  const rising = !p.onGround && p.vy < -100;
  const falling = !p.onGround && p.vy > 100;
  const idleBob = p.onGround && !walking ? Math.sin(p.animTime * 2.5) * 2.4 : 0;
  const squashX = p.squash * 6;
  const squashY = p.squash * -8;
  const blinking = p.blinkDuration > 0;
  const frame = p.walkFrame;
  const leftLeg = frame === 1 ? -6 : frame === 3 ? 6 : 0;
  const rightLeg = frame === 1 ? 6 : frame === 3 ? -6 : 0;
  const jumpHead = rising ? -4 : falling ? 4 : 0;
  const bodyStretch = rising ? 4 : falling ? -2 : 0;
  const earTilt = rising ? -6 : falling ? 4 : 0;
  const headTop = -64 + idleBob + squashY + jumpHead + earTilt;

  ctx.fillStyle = powered ? "#fff8dc" : "#f8f0f0";
  ctx.fillRect(-18 - squashX * 0.3, headTop - 12, 8, 4);
  ctx.fillRect(-16 - squashX * 0.2, headTop - 8, 6, 4);
  ctx.fillRect(-14, headTop - 4, 4, 4);
  ctx.fillRect(10 + squashX * 0.3, headTop - 12, 8, 4);
  ctx.fillRect(10 + squashX * 0.2, headTop - 8, 6, 4);
  ctx.fillRect(10, headTop - 4, 4, 4);
  ctx.fillStyle = powered ? "#ffd700" : "#ffb6c1";
  ctx.fillRect(-16 - squashX * 0.2, headTop - 8, 4, 4);
  ctx.fillRect(12 + squashX * 0.2, headTop - 8, 4, 4);

  const faceTop = -64 + idleBob + squashY + jumpHead;
  ctx.fillStyle = powered ? "#fff8dc" : "#f8f0f0";
  ctx.fillRect(-18 - squashX, faceTop, 36 + squashX * 2, 4);
  ctx.fillRect(-22 - squashX, faceTop + 4, 44 + squashX * 2, 20);
  ctx.fillRect(-18 - squashX, faceTop + 24, 36 + squashX * 2, 4);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(-14, faceTop + 4, 28, 4);

  const eyeY = faceTop + 10;
  if (blinking) {
    ctx.fillStyle = "#1a1a2e";
    if (facing > 0) {
      ctx.fillRect(-8, eyeY + 2, 6, 2);
      ctx.fillRect(6, eyeY + 2, 6, 2);
    } else {
      ctx.fillRect(-12, eyeY + 2, 6, 2);
      ctx.fillRect(2, eyeY + 2, 6, 2);
    }
  } else if (falling) {
    ctx.fillStyle = "#1a1a2e";
    if (facing > 0) {
      ctx.fillRect(-10, eyeY - 2, 10, 10);
      ctx.fillRect(4, eyeY - 2, 10, 10);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-8, eyeY - 2, 4, 4);
      ctx.fillRect(6, eyeY - 2, 4, 4);
    } else {
      ctx.fillRect(-14, eyeY - 2, 10, 10);
      ctx.fillRect(0, eyeY - 2, 10, 10);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-12, eyeY - 2, 4, 4);
      ctx.fillRect(2, eyeY - 2, 4, 4);
    }
    ctx.fillStyle = "#1a1a2e";
    ctx.fillRect(-4, faceTop + 18, 8, 6);
    ctx.fillStyle = powered ? "#ffd700" : "#ff8fab";
    ctx.fillRect(-2, faceTop + 20, 4, 2);
  } else {
    ctx.fillStyle = "#1a1a2e";
    if (facing > 0) {
      ctx.fillRect(-8, eyeY, 6, 6);
      ctx.fillRect(6, eyeY, 6, 6);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-6, eyeY, 2, 2);
      ctx.fillRect(8, eyeY, 2, 2);
    } else {
      ctx.fillRect(-12, eyeY, 6, 6);
      ctx.fillRect(2, eyeY, 6, 6);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(-10, eyeY, 2, 2);
      ctx.fillRect(4, eyeY, 2, 2);
    }
    ctx.fillStyle = powered ? "#ffd700" : "#ff8fab";
    ctx.fillRect(-2, faceTop + 16, 4, 4);
    ctx.fillStyle = "#d4a0a0";
    ctx.fillRect(-4, faceTop + 20, 2, 2);
    ctx.fillRect(2, faceTop + 20, 2, 2);
  }

  if (!falling) {
    ctx.fillStyle = "rgba(255, 182, 193, 0.5)";
    ctx.fillRect(-16, faceTop + 16, 6, 4);
    ctx.fillRect(10, faceTop + 16, 6, 4);
  }

  const bodyTop = -36 + idleBob * 0.5 + squashY * 0.3;
  const bodyHeight = 24 + bodyStretch;
  ctx.fillStyle = powered ? "#fff0b8" : "#f0e8e8";
  ctx.fillRect(-18 - squashX, bodyTop, 36 + squashX * 2, 4);
  ctx.fillRect(-22 - squashX, bodyTop + 4, 44 + squashX * 2, bodyHeight - 8);
  ctx.fillRect(-18 - squashX, bodyTop + bodyHeight - 4, 36 + squashX * 2, 4);
  ctx.fillStyle = powered ? "#ffffff" : "#faf6f6";
  ctx.fillRect(-10, bodyTop + 4, 20, bodyHeight - 8);
  ctx.fillStyle = powered ? "#ffd700" : "#e0d8d8";
  ctx.fillRect(-22 - squashX, bodyTop + bodyHeight - 8, 4, 4);
  ctx.fillRect(18 + squashX, bodyTop + bodyHeight - 8, 4, 4);

  ctx.fillStyle = powered ? "#fff0b8" : "#f0e8e8";
  if (rising) {
    ctx.fillRect(-28, bodyTop - 4, 6, 10);
    ctx.fillRect(22, bodyTop - 4, 6, 10);
  } else if (falling) {
    const flap = Math.sin(p.animTime * 12) * 6;
    ctx.fillRect(-28, bodyTop + 2 + flap, 6, 12);
    ctx.fillRect(22, bodyTop + 2 - flap, 6, 12);
  } else {
    const armSwing = walking ? Math.sin(p.animTime * 14) * 4 : 0;
    if (facing > 0) {
      ctx.fillRect(-26, bodyTop + 6 - armSwing, 6, 12);
      ctx.fillRect(20, bodyTop + 4 + armSwing, 6, 16);
    } else {
      ctx.fillRect(20, bodyTop + 6 + armSwing, 6, 12);
      ctx.fillRect(-26, bodyTop + 4 - armSwing, 6, 16);
    }
  }

  const feetY = bodyTop + bodyHeight;
  ctx.fillStyle = powered ? "#ffe7a6" : "#e8dede";
  if (rising) {
    ctx.fillRect(-16, feetY, 12, 4);
    ctx.fillRect(4, feetY, 12, 4);
    ctx.fillStyle = powered ? "#ffd700" : "#d8cece";
    ctx.fillRect(-18, feetY + 4, 16, 2);
    ctx.fillRect(2, feetY + 4, 16, 2);
  } else if (falling) {
    ctx.fillRect(-20, feetY, 12, 8);
    ctx.fillRect(8, feetY, 12, 8);
    ctx.fillStyle = powered ? "#ffd700" : "#d8cece";
    ctx.fillRect(-22, feetY + 6, 14, 4);
    ctx.fillRect(8, feetY + 6, 14, 4);
  } else {
    ctx.fillRect(-18 + leftLeg, feetY, 12, 8);
    ctx.fillRect(6 + rightLeg, feetY, 12, 8);
    ctx.fillStyle = powered ? "#ffd700" : "#d8cece";
    ctx.fillRect(-20 + leftLeg, feetY + 4, 16, 4);
    ctx.fillRect(4 + rightLeg, feetY + 4, 16, 4);
  }

  ctx.fillStyle = powered ? "#fff0b8" : "#f0e8e8";
  const wag = Math.round(p.tailWag * 4);
  if (facing > 0) {
    ctx.fillRect(-28 + wag, bodyTop + 16, 6, 4);
    ctx.fillRect(-32 + wag, bodyTop + 12, 6, 4);
    ctx.fillRect(-34 + wag, bodyTop + 8, 4, 4);
  } else {
    ctx.fillRect(22 - wag, bodyTop + 16, 6, 4);
    ctx.fillRect(26 - wag, bodyTop + 12, 6, 4);
    ctx.fillRect(30 - wag, bodyTop + 8, 4, 4);
  }

  ctx.restore();
}

function drawPepePlayer(cam) {
  const image = gameAssets.pepe;
  if (!image.complete || image.naturalWidth <= 0) return false;
  const p = game.player;
  const x = Math.round(p.x + p.w / 2 - cam);
  const y = Math.round(p.y + p.h);
  const powered = p.powerTimer > 0;
  const walking = Math.abs(p.vx) > 20 && p.onGround;
  const airborne = !p.onGround;
  const frames = airborne ? pepeFrames.jump : walking ? pepeFrames.walk : pepeFrames.idle;
  const frame = frames[Math.floor(p.animTime * (airborne ? 5 : walking ? 10 : 5)) % frames.length];
  const bob = walking ? Math.sin(p.animTime * 16) * 1.6 : p.onGround ? Math.sin(p.animTime * 3.2) * 1.2 : 0;
  const runLean = walking ? Math.sin(p.animTime * 16) * 0.025 : 0;
  const drawH = 64;
  const drawW = drawH * (frame.w / frame.h);
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,.28)";
  ctx.fillRect(Math.round(x - 20), Math.round(y - 2), 42, 4);
  if (powered) {
    const pulse = 0.5 + Math.sin(game.globalTime * 14) * 0.18;
    ctx.globalAlpha = 0.32 + pulse * 0.2;
    ctx.fillStyle = "#ffd700";
    ctx.fillRect(x - 34, y - 70, 68, 68);
    ctx.globalAlpha = 1;
  }
  if ((p.facing || 1) < 0) {
    ctx.translate(x, 0);
    ctx.scale(-1, 1);
    ctx.rotate(-runLean);
    ctx.drawImage(image, frame.x, frame.y, frame.w, frame.h, Math.round(-drawW / 2), Math.round(y - drawH + bob), drawW, drawH);
  } else {
    ctx.translate(x, 0);
    ctx.rotate(runLean);
    ctx.translate(-x, 0);
    ctx.drawImage(image, frame.x, frame.y, frame.w, frame.h, Math.round(x - drawW / 2), Math.round(y - drawH + bob), drawW, drawH);
  }
  ctx.restore();
  return true;
}

function drawHud() {
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillStyle = "rgba(0,0,0,.55)";
  const scoreText = `SCORE ${game.score}`;
  const width = Math.min(Math.max(ctx.measureText(scoreText).width + 20, game.combo > 1 ? 150 : 130), SCREEN_W - 20);
  roundRect(4, 4, width, 46, 5);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,105,180,.2)";
  ctx.stroke();
  ctx.fillStyle = "#ff69b4";
  ctx.font = '10px "Press Start 2P"';
  ctx.fillText(scoreText, 10, 8);
  if (game.round > 1) {
    ctx.fillStyle = "#ff1493";
    ctx.font = '8px "Press Start 2P"';
    ctx.fillText(`R${game.round}`, 10 + ctx.measureText(scoreText).width + 8, 9);
  }
  if (game.combo > 1) {
    ctx.fillStyle = "#ffd700";
    ctx.font = '9px "Press Start 2P"';
    ctx.fillText(`x${Math.floor(game.combo)}`, 10, 28);
  } else {
    const track = tracks[state.index] || tracks[0];
    ctx.fillStyle = game.beatPulse > 0.72 ? "#ffd700" : "#7df9ff";
    ctx.font = '7px "Press Start 2P"';
    ctx.fillText(`SYNC ${track.bpm || 92} BPM`, 10, 29);
  }
  if (game.streakRewardTimer > 0) {
    const alpha = Math.min(1, game.streakRewardTimer / 0.3);
    ctx.save();
    ctx.globalAlpha = alpha * 0.12;
    ctx.fillStyle = "#ffd700";
    ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
    ctx.globalAlpha = alpha;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fff8dc";
    ctx.font = '16px "Press Start 2P"';
    ctx.fillText("STREAK x6!", SCREEN_W / 2, SCREEN_H / 2 - 60 + (1 - alpha) * 20);
    ctx.font = '10px "Press Start 2P"';
    ctx.fillStyle = "#ffd700";
    ctx.fillText("+300 BONUS", SCREEN_W / 2, SCREEN_H / 2 - 36 + (1 - alpha) * 20);
    ctx.restore();
  }
  if (game.player.powerTimer > 0) {
    const timeLeft = Math.ceil(game.player.powerTimer);
    const barW = Math.max(18, (game.player.powerTimer / 8) * 88);
    ctx.save();
    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillStyle = "rgba(0,0,0,.58)";
    roundRect(SCREEN_W - 118, 4, 114, 34, 5);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,215,0,.55)";
    ctx.stroke();
    ctx.fillStyle = "#ffd700";
    ctx.font = '8px "Press Start 2P"';
    ctx.fillText(`POWER ${timeLeft}`, SCREEN_W - 12, 9);
    ctx.fillStyle = "#ff69b4";
    ctx.fillRect(SCREEN_W - 104, 24, barW, 5);
    ctx.fillStyle = "#7df9ff";
    ctx.fillRect(SCREEN_W - 104, 24, Math.min(barW, 28), 5);
    ctx.restore();
  }
  if (game.player.jumpBoostTimer > 0) {
    const y = game.player.powerTimer > 0 ? 42 : 4;
    const timeLeft = Math.ceil(game.player.jumpBoostTimer);
    const barW = Math.max(18, (game.player.jumpBoostTimer / 10) * 88);
    ctx.save();
    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillStyle = "rgba(0,0,0,.58)";
    roundRect(SCREEN_W - 118, y, 114, 34, 5);
    ctx.fill();
    ctx.strokeStyle = "rgba(184,255,61,.55)";
    ctx.stroke();
    ctx.fillStyle = "#b8ff3d";
    ctx.font = '8px "Press Start 2P"';
    ctx.fillText(`JUMP ${timeLeft}`, SCREEN_W - 12, y + 5);
    ctx.fillStyle = "#b8ff3d";
    ctx.fillRect(SCREEN_W - 104, y + 20, barW, 5);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(SCREEN_W - 104, y + 20, Math.min(barW, 24), 5);
    ctx.restore();
  }
  if (game.player.heartTimer > 0) {
    const y = game.player.powerTimer > 0 || game.player.jumpBoostTimer > 0 ? 80 : 4;
    const timeLeft = Math.ceil(game.player.heartTimer);
    const barW = Math.max(18, (game.player.heartTimer / 10) * 88);
    ctx.save();
    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillStyle = "rgba(0,0,0,.58)";
    roundRect(SCREEN_W - 118, y, 114, 34, 5);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,105,180,.6)";
    ctx.stroke();
    ctx.fillStyle = "#ff69b4";
    ctx.font = '8px "Press Start 2P"';
    ctx.fillText(`HEART ${timeLeft}`, SCREEN_W - 12, y + 5);
    ctx.fillStyle = "#ff69b4";
    ctx.fillRect(SCREEN_W - 104, y + 20, barW, 5);
    ctx.fillStyle = "#fff8dc";
    ctx.fillRect(SCREEN_W - 104, y + 20, Math.min(barW, 26), 5);
    ctx.restore();
  }
  if (game.rewardToastTimer > 0) {
    const alpha = Math.min(1, game.rewardToastTimer / 0.25);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "rgba(0,0,0,.55)";
    roundRect(SCREEN_W / 2 - 88, 70, 176, 28, 5);
    ctx.fill();
    ctx.strokeStyle = game.rewardToastColor;
    ctx.stroke();
    ctx.fillStyle = game.rewardToastColor;
    ctx.font = '10px "Press Start 2P"';
    ctx.fillText(game.rewardToastText, SCREEN_W / 2, 85);
    ctx.restore();
  }
  if (!game.gameOver) drawNowPlaying();
}

function drawNowPlaying() {
  const y = SCREEN_H - 68;
  const label = `${tracks[state.index].title} - ${tracks[state.index].artist}`.slice(0, 42);
  ctx.font = '8px "Press Start 2P"';
  const boxW = Math.min(SCREEN_W - 20, Math.max(118, ctx.measureText(label).width + 58));
  ctx.fillStyle = "rgba(0,0,0,.55)";
  roundRect(10, y, boxW, 28, 6);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,105,180,.4)";
  ctx.stroke();
  ctx.fillStyle = "#ff69b4";
  ctx.font = '12px "Press Start 2P"';
  ctx.textBaseline = "middle";
  ctx.fillText("♪", 22, y + 15 + Math.sin(game.globalTime * 3) * 2);
  ctx.font = '8px "Press Start 2P"';
  ctx.fillStyle = "#fff";
  ctx.fillText(label, 42, y + 15);
}

function drawIntro() {
  if (game.roundIntroPhase === "done") return;
  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const x = SCREEN_W / 2;
  const y = SCREEN_H / 2;
  if (game.roundIntroPhase === "round") {
    const fade = Math.min(1, (4.5 - game.roundIntroTimer) / 0.5) * Math.max(0, game.roundIntroTimer < 3.3 ? (game.roundIntroTimer - 3) / 0.3 : 1);
    ctx.globalAlpha = fade * 0.7;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
    ctx.globalAlpha = fade;
    ctx.fillStyle = "#fff";
    ctx.font = '28px "Press Start 2P"';
    ctx.fillText(`ROUND ${game.round}`, x, y);
    ctx.fillStyle = "#ff69b4";
    ctx.fillRect(x - 80, y + 24, 160, 2);
  } else if (game.roundIntroPhase === "countdown") {
    const number = Math.ceil(game.roundIntroTimer);
    const part = game.roundIntroTimer - Math.floor(game.roundIntroTimer);
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
    ctx.globalAlpha = Math.min(1, part * 3);
    ctx.fillStyle = number === 1 ? "#ffd700" : number === 2 ? "#ff69b4" : "#ff1493";
    ctx.font = '48px "Press Start 2P"';
    ctx.fillText(String(number), x, y);
  } else {
    const alpha = Math.max(0, 1 + game.roundIntroTimer / 0.6);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#fff";
    ctx.font = '36px "Press Start 2P"';
    ctx.fillText("GO!", x, y);
  }
  ctx.restore();
}

function drawGameOver() {
  if (!game.gameOver) return;
  ctx.fillStyle = "rgba(0,0,0,.85)";
  ctx.fillRect(0, 0, SCREEN_W, SCREEN_H);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ff1493";
  ctx.font = '20px "Press Start 2P"';
  ctx.fillText("GAME OVER", SCREEN_W / 2, SCREEN_H / 2 - 44);
  ctx.fillStyle = "#ff69b4";
  ctx.font = '14px "Press Start 2P"';
  ctx.fillText(`SCORE: ${game.score}`, SCREEN_W / 2, SCREEN_H / 2);
  ctx.fillStyle = "#888";
  ctx.font = '10px "Press Start 2P"';
  ctx.fillText("PRESS A TO RETRY", SCREEN_W / 2, SCREEN_H / 2 + 36);
}

function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function loopGame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000 || 0);
  lastFrame = now;
  updateGame(dt);
  drawGame();
  if (state.mode === "game") rafId = requestAnimationFrame(loopGame);
}

function updateDirectionalState() {
  keyLeft = activeDirectionPointers.left.size > 0;
  keyRight = activeDirectionPointers.right.size > 0;
  if (keyLeft && keyRight) keyLeft = false;
}

function holdDirection(direction, event) {
  event.preventDefault();
  const button = direction === "left" ? $("#leftBtn") : $("#rightBtn");
  pressButton(button, { skipHaptic: true });
  if (state.mode !== "game") {
    direction === "left" ? previousTrack() : nextTrack();
    return;
  }
  if (!state.character || characterSelect.hidden === false) return;
  activeDirectionPointers[direction].add(event.pointerId);
  button.setPointerCapture?.(event.pointerId);
  updateDirectionalState();
}

function releaseDirection(direction, event) {
  activeDirectionPointers[direction].delete(event.pointerId);
  updateDirectionalState();
}

function stopAllDirections() {
  activeDirectionPointers.left.clear();
  activeDirectionPointers.right.clear();
  updateDirectionalState();
}

function bindInstantHaptic(button) {
  let lastPulseAt = 0;
  const pulse = () => {
    const now = performance.now();
    if (now - lastPulseAt < 90) return;
    lastPulseAt = now;
    haptic(22);
  };
  button.addEventListener("pointerdown", pulse, { passive: true });
  button.addEventListener("touchstart", pulse, { passive: true });
}

function bindControls() {
  ["#playBtn", "#upBtn", "#downBtn", "#leftBtn", "#rightBtn", "#likeBtn", "#jumpBtn"].forEach((selector) => {
    bindInstantHaptic($(selector));
  });
  document.querySelectorAll("[data-character]").forEach((button) => {
    button.addEventListener("click", () => selectCharacter(button.dataset.character || "rabbit"));
  });
  $("#switchCharacterBtn").addEventListener("click", switchCharacter);
  $("#playBtn").addEventListener("click", () => {
    pressButton($("#playBtn"), { skipHaptic: true });
    togglePlay();
  });
  $("#leftBtn").addEventListener("pointerdown", (event) => holdDirection("left", event));
  $("#leftBtn").addEventListener("pointerup", (event) => releaseDirection("left", event));
  $("#leftBtn").addEventListener("pointercancel", (event) => releaseDirection("left", event));
  $("#leftBtn").addEventListener("pointerleave", (event) => releaseDirection("left", event));
  $("#leftBtn").addEventListener("lostpointercapture", (event) => releaseDirection("left", event));
  $("#rightBtn").addEventListener("pointerdown", (event) => holdDirection("right", event));
  $("#rightBtn").addEventListener("pointerup", (event) => releaseDirection("right", event));
  $("#rightBtn").addEventListener("pointercancel", (event) => releaseDirection("right", event));
  $("#rightBtn").addEventListener("pointerleave", (event) => releaseDirection("right", event));
  $("#rightBtn").addEventListener("lostpointercapture", (event) => releaseDirection("right", event));
  $("#upBtn").addEventListener("click", () => {
    pressButton($("#upBtn"), { skipHaptic: true });
    changeVolume(10);
  });
  $("#downBtn").addEventListener("click", () => {
    pressButton($("#downBtn"), { skipHaptic: true });
    changeVolume(-10);
  });
  $("#likeBtn").addEventListener("click", () => {
    pressButton($("#likeBtn"), { skipHaptic: true });
    shootHeart();
  });
  $("#jumpBtn").addEventListener("pointerdown", (event) => {
    event.preventDefault();
    pressButton($("#jumpBtn"), { skipHaptic: true });
    suppressJumpClick = true;
    jump();
  });
  $("#jumpBtn").addEventListener("click", () => {
    if (suppressJumpClick) {
      suppressJumpClick = false;
      return;
    }
    pressButton($("#jumpBtn"), { skipHaptic: true });
    jump();
  });
  $("#musicBtn").addEventListener("click", showMusic);
  $("#gameBtn").addEventListener("click", showGame);

  window.addEventListener("keydown", (event) => {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(event.code)) event.preventDefault();
    if (event.code === "Space" || event.code === "ArrowUp") jump();
    if (event.code === "ArrowLeft") state.mode === "game" ? keyLeft = true : previousTrack();
    if (event.code === "ArrowRight") state.mode === "game" ? keyRight = true : nextTrack();
    if (event.code === "ArrowDown") changeVolume(-10);
    if (event.code === "KeyM") showMusic();
    if (event.code === "KeyG") showGame();
  });

  window.addEventListener("keyup", (event) => {
    if (event.code === "ArrowLeft") {
      activeDirectionPointers.left.clear();
      updateDirectionalState();
    }
    if (event.code === "ArrowRight") {
      activeDirectionPointers.right.clear();
      updateDirectionalState();
    }
  });
}

audio.addEventListener("timeupdate", () => {
  state.elapsed = audio.currentTime;
  renderProgress();
});

audio.addEventListener("ended", () => setTrack(state.index + 1, true));
audio.addEventListener("play", () => {
  state.playing = true;
  renderPlayer();
});
audio.addEventListener("pause", () => {
  state.playing = false;
  renderPlayer();
});

audio.volume = state.volume / 100;
$("#volumeFill").style.width = `${state.volume}%`;
$("#volumeText").textContent = `${state.volume}%`;
setTrack(0, false);
bindControls();

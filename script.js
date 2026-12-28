/* =========================================================
   CHANNEL CONFIG — Apna WhatsApp Channel Name aur Link yahan set karein
   ========================================================= */
const CHANNEL_CONFIG = {
  name: 'stranxicc'
};

/* =========================================================
   MORNING QUOTES & SHAYARI DATA
   ========================================================= */
const QUOTES_DATA = {
  suvichar: [
    {
      id: 'suv-1',
      text: 'Har nayi subah ek kora kagaz hai — aapki ek pyari muskaan aur achhi soch is par khoobsurat kahani likh sakti hai.',
      sub: 'Suprabhat • Aaj ka din aapke liye mangalmay ho'
    },
    {
      id: 'suv-2',
      text: 'Sooraj ki pehli kiran yehi sandesh deti hai ki andhera chahe jitna gehra ho, ujala zaroor aata hai.',
      sub: 'Good Morning • Nayi umeed ke saath aage badhein'
    },
    {
      id: 'suv-3',
      text: 'Zindagi mein khush rehne ka sabse aasan tareeka hai — jo paas hai uska shukriya aur jo chahiye uske liye mehnat.',
      sub: 'Suprabhat • Shukriya aur muskaan'
    },
    {
      id: 'suv-4',
      text: 'Subah ka waqt sirf jaagne ka nahi, apne sapno ko ek naya hosla dene ka waqt hota hai.',
      sub: 'Good Morning • Aapka din shubh ho'
    }
  ],
  shayari: [
    {
      id: 'sha-1',
      text: 'Subah ki thandi hawa aur chai ki meethi khushboo, dua hai ki aaj ka har pal laaye aapke chehre par noor.',
      sub: 'Subah Bakhair • Chai aur Khushiyan'
    },
    {
      id: 'sha-2',
      text: 'Phoolon ne amrit ka jaam bheja hai, sooraj ne gagan se salaam bheja hai, mubarak ho aapko yeh nayi subah, humne dil se yeh paigham bheja hai.',
      sub: 'Good Morning • Dil Se Dua'
    },
    {
      id: 'sha-3',
      text: 'Nayi subah, naye khwaab, nayi roshni laayi hai — khushiyon ki saugat aaj aapke aangan mein aayi hai.',
      sub: 'Suprabhat • Khushiyon Bhara Din'
    },
    {
      id: 'sha-4',
      text: 'Raat guzri phir mehekti subah aayi, dil dhadka phir aapki yaad aayi — aankhon ne mehsoos kiya us hawa ko jo aapko chhoo kar hamare paas aayi.',
      sub: 'Good Morning • Apno Ke Naam'
    }
  ],
  positivity: [
    {
      id: 'pos-1',
      text: 'Aaj khud se ek chhota sa vaada karein — chhoti baaton par tension nahi, chhoti khushiyon par muskurana hai.',
      sub: 'Positive Vibes Only • Good Morning'
    },
    {
      id: 'pos-2',
      text: 'Aapki ek meethi baat aur ek sacchi muskaan kisi ka poora din khoobsurat bana sakti hai.',
      sub: 'Kindness First • Suprabhat'
    },
    {
      id: 'pos-3',
      text: 'Kal jo beet gaya use chhodiye, aaj jo haath mein hai use dil se jee lijiye. Yeh subah sirf aapki hai!',
      sub: 'Fresh Start • Good Morning'
    },
    {
      id: 'pos-4',
      text: 'Shant mann aur mazboot iraada — bas yahi do cheezein har mushkil ko aasan bana deti hain.',
      sub: 'Peaceful Morning • Stay Blessed'
    }
  ],
  success: [
    {
      id: 'suc-1',
      text: 'Bade sapne ek din mein poore nahi hote, par har subah uth kar kiya gaya ek chhota prayas aapko manzil ke kareeb le jaata hai.',
      sub: 'Morning Hustle • Keep Going'
    },
    {
      id: 'suc-2',
      text: 'Kamyabi unhe milti hai jo subah alarm band karke sote nahi, balki apne lakshya ke liye jaagte hain.',
      sub: 'Rise & Shine • Good Morning'
    },
    {
      id: 'suc-3',
      text: 'Aaj ka focus sirf 1% behtar banne par rakhein — saal ke ant tak aap khud ko pehchan nahi paayenge.',
      sub: 'Daily Progress • Suprabhat'
    },
    {
      id: 'suc-4',
      text: 'Mushkilein sirf unhi ke raaste mein aati hain jo kuch bada karne ka hausla rakhte hain. Uthiye aur chha jaiye!',
      sub: 'Success Mindset • Good Morning'
    }
  ]
};

const DEFAULT_RITUALS = [
  { id: 'r1', text: '1 glass gunguna paani piya (Hydration)' },
  { id: 'r2', text: '5 minute gehri saans ya halki stretching ki' },
  { id: 'r3', text: 'Aaj ka sabse zaroori 1 kaam (Top Goal) set kiya' },
  { id: 'r4', text: 'Dil se kisi ek cheez ke liye shukriya bola' },
  { id: 'r5', text: 'Apno ya WhatsApp group mein Good Morning wish bheja' }
];

/* =========================================================
   APP STATE & SAFE STORAGE
   ========================================================= */
function safeGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // Ignore storage quota or sandbox restrictions
  }
}

const todayKey = new Date().toISOString().slice(0, 10);

const state = {
  theme: safeGet('gm_theme', 'sunrise'),
  visitorName: safeGet('gm_visitor_name', ''),
  channelName: CHANNEL_CONFIG.name,
  category: 'suvichar',
  quoteIndex: 0,
  likes: safeGet('gm_likes', {}),
  cardStyle: 'sunrise',
  cardMessage: QUOTES_DATA.suvichar[0].text,
  ritualsDone: safeGet('gm_rituals_' + todayKey, {}),
  gratitudeNotes: safeGet('gm_gratitude_' + todayKey, [
    'Nayi subah aur sehatmand zindagi ke liye shukriya!'
  ]),
  soundEnabled: false,
  breathingActive: false,
  breathingCycles: 0
};

/* =========================================================
   AUDIO SYNTH (GENTLE MORNING CHIME — WEB AUDIO API)
   ========================================================= */
let audioCtx = null;

function playMorningChime(freq = 528) {
  if (!state.soundEnabled) return;
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 1.45);
  } catch (e) {
    // Audio unavailable
  }
}

/* =========================================================
   TOAST & CLIPBOARD HELPERS
   ========================================================= */
let toastTimeout = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

function copyTextToClipboard(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast(successMsg),
      () => fallbackCopy(text, successMsg)
    );
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    showToast(successMsg);
  } catch (e) {
    showToast('Copy nahi ho paya, please manually select karein.');
  }
}

/* =========================================================
   CLOCK, GREETING & CHANNEL BRANDING
   ========================================================= */
function updateClockAndGreeting() {
  const now = new Date();
  const timeStr = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  });
  const dateStr = now.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const clockEl = document.getElementById('liveClockText');
  const dateEl = document.getElementById('liveDateText');
  if (clockEl) clockEl.textContent = timeStr;
  if (dateEl) dateEl.textContent = dateStr;

  const displayName = state.visitorName.trim() || 'Dost';
  const titleEl = document.getElementById('heroGreetingTitle');
  if (titleEl) {
    titleEl.textContent = `Suprabhat, ${displayName}! ☀️`;
  }
}

function syncChannelUI() {
  const name = state.channelName.trim() || CHANNEL_CONFIG.name;
  const navEl = document.getElementById('navChannelName');
  const footerEl = document.getElementById('footerChannelName');
  if (navEl) navEl.textContent = name;
  if (footerEl) footerEl.textContent = name;
  renderMorningCard();
}

function applyTheme(themeName) {
  state.theme = themeName;
  safeSet('gm_theme', themeName);
  document.body.classList.remove('theme-sunrise', 'theme-chai', 'theme-serene');
  document.body.classList.add('theme-' + themeName);

  document.querySelectorAll('.theme-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.theme === themeName);
  });
}

/* =========================================================
   QUOTES & SHAYARI DECK
   ========================================================= */
function getCurrentQuote() {
  const list = QUOTES_DATA[state.category] || QUOTES_DATA.suvichar;
  const idx = ((state.quoteIndex % list.length) + list.length) % list.length;
  state.quoteIndex = idx;
  return { item: list[idx], index: idx, total: list.length };
}

function formatWhatsAppMessage(text) {
  const sender = state.visitorName.trim();
  const channel = state.channelName.trim() || CHANNEL_CONFIG.name;
  const fromLine = sender ? `\n\n— ${sender} ki taraf se 💛` : '';
  return `☀️ *Suprabhat! Good Morning* 🌸\n\n"${text}"${fromLine}\n\n✨ *${channel}* • Coding Vibe`;
}

function renderQuote() {
  const { item, index, total } = getCurrentQuote();
  const badge = document.getElementById('quoteCategoryBadge');
  const mainEl = document.getElementById('quoteMainText');
  const subEl = document.getElementById('quoteSubText');
  const likeCountEl = document.getElementById('likeCountText');
  const heartIcon = document.getElementById('likeHeartIcon');

  const labelMap = {
    suvichar: 'Suvichar',
    shayari: 'Shayari',
    positivity: 'Positivity',
    success: 'Success'
  };

  if (badge) {
    badge.innerHTML = `<i data-lucide="sun-medium" class="w-3.5 h-3.5"></i><span>${labelMap[state.category]} ${index + 1}/${total}</span>`;
  }
  if (mainEl) mainEl.textContent = `“${item.text}”`;
  if (subEl) subEl.textContent = item.sub;

  const likes = state.likes[item.id] || 0;
  if (likeCountEl) likeCountEl.textContent = String(likes);
  if (heartIcon) {
    if (likes > 0) {
      heartIcon.classList.add('text-rose-500', 'fill-rose-500');
    } else {
      heartIcon.classList.remove('text-rose-500', 'fill-rose-500');
    }
  }

  document.querySelectorAll('.cat-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.category === state.category);
  });

  if (window.lucide) window.lucide.createIcons();
}

/* =========================================================
   MORNING CARD CANVAS RENDERER (1080x1080 HD)
   ========================================================= */
const cardImages = {
  sunrise: null,
  chai: null
};

function preloadCardImages() {
  const sources = {
    sunrise: './sunrise-hero.jpg',
    chai: './morning-chai.jpg'
  };
  Object.keys(sources).forEach((key) => {
    const img = new Image();
    img.onload = () => {
      cardImages[key] = img;
      renderMorningCard();
    };
    img.src = sources[key];
  });
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let currentLine = '';

  words.forEach((word) => {
    const testLine = currentLine ? currentLine + ' ' + word : word;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  });
  if (currentLine) lines.push(currentLine);
  return lines;
}

function drawCoverImage(ctx, img, w, h) {
  const imgRatio = img.width / img.height;
  const canvasRatio = w / h;
  let sx = 0, sy = 0, sw = img.width, sh = img.height;
  if (imgRatio > canvasRatio) {
    sw = img.height * canvasRatio;
    sx = (img.width - sw) / 2;
  } else {
    sh = img.width / canvasRatio;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
}

function drawRoundedRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function renderMorningCard() {
  const canvas = document.getElementById('morningCardCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width;
  const H = canvas.height;

  ctx.clearRect(0, 0, W, H);

  // Background by cardStyle
  if (state.cardStyle === 'sunrise' && cardImages.sunrise) {
    drawCoverImage(ctx, cardImages.sunrise, W, H);
    const overlay = ctx.createLinearGradient(0, 0, 0, H);
    overlay.addColorStop(0, 'rgba(38, 18, 8, 0.35)');
    overlay.addColorStop(0.5, 'rgba(28, 14, 6, 0.55)');
    overlay.addColorStop(1, 'rgba(20, 10, 4, 0.85)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, W, H);
  } else if (state.cardStyle === 'chai' && cardImages.chai) {
    drawCoverImage(ctx, cardImages.chai, W, H);
    const overlay = ctx.createLinearGradient(0, 0, 0, H);
    overlay.addColorStop(0, 'rgba(42, 20, 10, 0.38)');
    overlay.addColorStop(0.55, 'rgba(30, 14, 8, 0.62)');
    overlay.addColorStop(1, 'rgba(20, 10, 5, 0.88)');
    ctx.fillStyle = overlay;
    ctx.fillRect(0, 0, W, H);
  } else if (state.cardStyle === 'mist') {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#064e3b');
    grad.addColorStop(0.5, '#0f766e');
    grad.addColorStop(1, '#065f46');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(W * 0.5, H * 0.28, 40, W * 0.5, H * 0.28, 520);
    glow.addColorStop(0, 'rgba(167, 243, 208, 0.28)');
    glow.addColorStop(1, 'rgba(167, 243, 208, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
  } else {
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#b45309');
    grad.addColorStop(0.45, '#ea580c');
    grad.addColorStop(1, '#7c2d12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    const sunGlow = ctx.createRadialGradient(W * 0.5, H * 0.24, 30, W * 0.5, H * 0.24, 480);
    sunGlow.addColorStop(0, 'rgba(254, 240, 138, 0.35)');
    sunGlow.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, W, H);
  }

  // Decorative inner border
  ctx.strokeStyle = 'rgba(255, 237, 213, 0.35)';
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, W - 96, H - 96);

  // Top Pill Label (universal rounded rect — works on all mobile/desktop browsers)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
  drawRoundedRect(ctx, W / 2 - 195, 95, 390, 58, 29);
  ctx.fill();

  ctx.fillStyle = '#fde68a';
  ctx.font = '600 26px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('☀️  SUPRABHAT • GOOD MORNING', W / 2, 133);

  // Date
  const dateStr = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  ctx.font = '500 26px Inter, sans-serif';
  ctx.fillText(dateStr, W / 2, 200);

  // Main Quote Text
  const msg = (state.cardMessage || '').trim() || QUOTES_DATA.suvichar[0].text;
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 46px "Playfair Display", Georgia, serif';
  const lines = wrapCanvasText(ctx, `“${msg}”`, W - 200);
  const lineHeight = 68;
  const totalHeight = lines.length * lineHeight;
  let startY = (H / 2) - (totalHeight / 2) + 30;

  lines.forEach((line) => {
    ctx.fillText(line, W / 2, startY);
    startY += lineHeight;
  });

  // Divider line
  ctx.strokeStyle = 'rgba(253, 230, 138, 0.6)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 90, H - 230);
  ctx.lineTo(W / 2 + 90, H - 230);
  ctx.stroke();

  // Sender Name
  const sender = state.visitorName.trim();
  if (sender) {
    ctx.fillStyle = '#fde68a';
    ctx.font = '600 34px Inter, sans-serif';
    ctx.fillText(`— ${sender} ki taraf se 💛`, W / 2, H - 165);
  }

  // Channel Watermark
  const channel = state.channelName.trim() || CHANNEL_CONFIG.name;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.font = '500 26px Inter, sans-serif';
  ctx.fillText(`${channel} • Coding Vibe`, W / 2, H - 102);
}

/* =========================================================
   MORNING RITUALS CHECKLIST & GRATITUDE
   ========================================================= */
function renderRituals() {
  const listEl = document.getElementById('ritualList');
  if (!listEl) return;
  listEl.innerHTML = '';

  let completedCount = 0;
  DEFAULT_RITUALS.forEach((item) => {
    const isDone = Boolean(state.ritualsDone[item.id]);
    if (isDone) completedCount += 1;

    const li = document.createElement('li');
    li.className = `ritual-item flex items-center gap-3 p-3.5 rounded-2xl border border-amber-900/10 bg-black/[0.02] cursor-pointer select-none ${isDone ? 'done' : ''}`;
    li.dataset.id = item.id;
    li.innerHTML = `
      <span class="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border transition-colors ${isDone ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-amber-900/25 bg-white'}">
        ${isDone ? '<i data-lucide="check" class="w-4 h-4"></i>' : ''}
      </span>
      <span class="ritual-text text-sm font-medium">${item.text}</span>
    `;
    li.addEventListener('click', () => toggleRitual(item.id));
    listEl.appendChild(li);
  });

  const pct = Math.round((completedCount / DEFAULT_RITUALS.length) * 100);
  const bar = document.getElementById('ritualProgressBar');
  const label = document.getElementById('ritualProgressLabel');
  const statusMsg = document.getElementById('ritualStatusMsg');

  if (bar) bar.style.width = `${pct}%`;
  if (label) label.textContent = `${completedCount} / ${DEFAULT_RITUALS.length} Done`;
  if (statusMsg) {
    statusMsg.textContent =
      completedCount === DEFAULT_RITUALS.length
        ? 'Shabaash! Aapki subah ki shuruat shandaar rahi 🎉'
        : 'Chhote kadam, bada badlav — ek ek karke tick karein!';
  }

  if (window.lucide) window.lucide.createIcons();
}

function toggleRitual(id) {
  const wasAllDone =
    Object.values(state.ritualsDone).filter(Boolean).length === DEFAULT_RITUALS.length;
  state.ritualsDone[id] = !state.ritualsDone[id];
  safeSet('gm_rituals_' + todayKey, state.ritualsDone);
  renderRituals();

  const nowAllDone =
    Object.values(state.ritualsDone).filter(Boolean).length === DEFAULT_RITUALS.length;
  if (nowAllDone && !wasAllDone) {
    playMorningChime(660);
    showToast('Wah! Saare Morning Goals poore ho gaye ☀️');
    if (typeof window.confetti === 'function') {
      window.confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.7 }
      });
    }
  }
}

function renderGratitude() {
  const listEl = document.getElementById('gratitudeList');
  if (!listEl) return;
  listEl.innerHTML = '';

  if (state.gratitudeNotes.length === 0) {
    listEl.innerHTML = '<p class="text-xs opacity-60 italic">Abhi koi note nahi hai — upar apni ek achhi baat likhein.</p>';
    return;
  }

  state.gratitudeNotes.forEach((note, idx) => {
    const div = document.createElement('div');
    div.className = 'flex items-start justify-between gap-2 p-3 rounded-xl bg-amber-500/10 text-xs sm:text-sm';
    div.innerHTML = `
      <span class="leading-snug">🌼 ${escapeHtml(note)}</span>
      <button type="button" class="opacity-50 hover:opacity-100 shrink-0 p-0.5" aria-label="Delete note">
        <i data-lucide="x" class="w-3.5 h-3.5"></i>
      </button>
    `;
    div.querySelector('button').addEventListener('click', () => {
      state.gratitudeNotes.splice(idx, 1);
      safeSet('gm_gratitude_' + todayKey, state.gratitudeNotes);
      renderGratitude();
    });
    listEl.appendChild(div);
  });

  if (window.lucide) window.lucide.createIcons();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* =========================================================
   4-4-4 BREATHING TIMER
   ========================================================= */
let breatheInterval = null;
const BREATHE_PHASES = [
  { label: 'Saans Andar', seconds: 4, outerScale: 'scale-110', innerScale: 'scale-110', freq: 432 },
  { label: 'Rokein', seconds: 4, outerScale: 'scale-110', innerScale: 'scale-105', freq: 528 },
  { label: 'Saans Bahar', seconds: 4, outerScale: 'scale-75', innerScale: 'scale-90', freq: 396 }
];
let breathePhaseIdx = 0;
let breatheRemaining = 4;

function applyBreatheVisual(phase) {
  const outer = document.getElementById('breatheOuterRing');
  const inner = document.getElementById('breatheInnerCircle');
  const label = document.getElementById('breathePhaseText');
  const timer = document.getElementById('breatheTimerText');
  if (!outer || !inner || !label || !timer) return;

  outer.classList.remove('scale-75', 'scale-110');
  inner.classList.remove('scale-90', 'scale-105', 'scale-110');
  outer.classList.add(phase.outerScale);
  inner.classList.add(phase.innerScale);
  label.textContent = phase.label;
  timer.textContent = `${breatheRemaining}s`;
}

function stopBreathing() {
  state.breathingActive = false;
  if (breatheInterval) {
    clearInterval(breatheInterval);
    breatheInterval = null;
  }
  const btnLabel = document.getElementById('breatheBtnLabel');
  const btnIcon = document.getElementById('breatheBtnIcon');
  const phaseEl = document.getElementById('breathePhaseText');
  const timerEl = document.getElementById('breatheTimerText');
  const outer = document.getElementById('breatheOuterRing');
  const inner = document.getElementById('breatheInnerCircle');

  if (btnLabel) btnLabel.textContent = 'Shuru Karein';
  if (btnIcon) btnIcon.setAttribute('data-lucide', 'play');
  if (phaseEl) phaseEl.textContent = 'Ready?';
  if (timerEl) timerEl.textContent = '4s';
  if (outer) {
    outer.classList.remove('scale-110');
    outer.classList.add('scale-75');
  }
  if (inner) {
    inner.classList.remove('scale-105', 'scale-110');
    inner.classList.add('scale-90');
  }
  if (window.lucide) window.lucide.createIcons();
}

function startBreathing() {
  if (breatheInterval) clearInterval(breatheInterval);
  state.breathingActive = true;
  breathePhaseIdx = 0;
  breatheRemaining = BREATHE_PHASES[0].seconds;

  const btnLabel = document.getElementById('breatheBtnLabel');
  const btnIcon = document.getElementById('breatheBtnIcon');
  if (btnLabel) btnLabel.textContent = 'Rokein (Stop)';
  if (btnIcon) btnIcon.setAttribute('data-lucide', 'square');
  if (window.lucide) window.lucide.createIcons();

  playMorningChime(BREATHE_PHASES[0].freq);
  applyBreatheVisual(BREATHE_PHASES[0]);

  breatheInterval = setInterval(() => {
    breatheRemaining -= 1;
    if (breatheRemaining <= 0) {
      breathePhaseIdx = (breathePhaseIdx + 1) % BREATHE_PHASES.length;
      if (breathePhaseIdx === 0) {
        state.breathingCycles += 1;
        const cyclesEl = document.getElementById('breatheCyclesText');
        if (cyclesEl) cyclesEl.textContent = `Cycles completed: ${state.breathingCycles}`;
      }
      breatheRemaining = BREATHE_PHASES[breathePhaseIdx].seconds;
      playMorningChime(BREATHE_PHASES[breathePhaseIdx].freq);
    }
    applyBreatheVisual(BREATHE_PHASES[breathePhaseIdx]);
  }, 1000);
}

/* =========================================================
   INIT & EVENT LISTENERS
   ========================================================= */
function init() {
  // Apply saved theme & inputs
  applyTheme(state.theme);

  const visitorInput = document.getElementById('visitorNameInput');
  const cardSenderInput = document.getElementById('cardSenderInput');
  const cardMessageInput = document.getElementById('cardMessageInput');
  const charCountEl = document.getElementById('cardCharCount');

  if (visitorInput) visitorInput.value = state.visitorName;
  if (cardSenderInput) cardSenderInput.value = state.visitorName;
  if (cardMessageInput) {
    cardMessageInput.value = state.cardMessage;
    if (charCountEl) charCountEl.textContent = `${state.cardMessage.length} / 160`;
  }

  // Clock
  updateClockAndGreeting();
  setInterval(updateClockAndGreeting, 1000);

  // Channel branding
  syncChannelUI();

  // Render sections
  renderQuote();
  preloadCardImages();
  renderMorningCard();
  renderRituals();
  renderGratitude();

  // Theme switcher
  document.querySelectorAll('.theme-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const themeKey = btn.getAttribute('data-theme') || 'sunrise';
      applyTheme(themeKey);
      playMorningChime(528);
    });
  });

  // Sound toggle
  const soundBtn = document.getElementById('soundToggleBtn');
  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      const icon = document.getElementById('soundIcon');
      if (icon) {
        icon.setAttribute('data-lucide', state.soundEnabled ? 'volume-2' : 'volume-x');
      }
      if (window.lucide) window.lucide.createIcons();
      if (state.soundEnabled) {
        playMorningChime(528);
        showToast('Morning Chime ON 🔔');
      } else {
        showToast('Morning Chime OFF 🔇');
      }
    });
  }

  // Hero Personalize form
  const personalizeForm = document.getElementById('personalizeForm');
  if (personalizeForm) {
    personalizeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.visitorName = (visitorInput ? visitorInput.value : '').trim();
      safeSet('gm_visitor_name', state.visitorName);
      if (cardSenderInput) cardSenderInput.value = state.visitorName;
      updateClockAndGreeting();
      renderMorningCard();
      playMorningChime(587);
      showToast(state.visitorName ? `Suprabhat, ${state.visitorName}! ☀️` : 'Default greeting set!');
    });
  }

  // Category tabs
  document.querySelectorAll('.cat-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.category = tab.dataset.category;
      state.quoteIndex = 0;
      renderQuote();
    });
  });

  // Quote controls
  document.getElementById('prevQuoteBtn').addEventListener('click', () => {
    state.quoteIndex -= 1;
    renderQuote();
  });

  document.getElementById('nextQuoteBtn').addEventListener('click', () => {
    state.quoteIndex += 1;
    renderQuote();
  });

  document.getElementById('shuffleQuoteBtn').addEventListener('click', () => {
    const categories = Object.keys(QUOTES_DATA);
    const randCat = categories[Math.floor(Math.random() * categories.length)];
    const list = QUOTES_DATA[randCat];
    state.category = randCat;
    state.quoteIndex = Math.floor(Math.random() * list.length);
    renderQuote();
    playMorningChime(528);
  });

  document.getElementById('likeQuoteBtn').addEventListener('click', () => {
    const { item } = getCurrentQuote();
    state.likes[item.id] = (state.likes[item.id] || 0) + 1;
    safeSet('gm_likes', state.likes);
    renderQuote();
    playMorningChime(659);
  });

  document.getElementById('copyQuoteBtn').addEventListener('click', () => {
    const { item } = getCurrentQuote();
    copyTextToClipboard(formatWhatsAppMessage(item.text), 'Morning message copy ho gaya! 📋');
  });

  document.getElementById('shareWhatsAppQuoteBtn').addEventListener('click', () => {
    const { item } = getCurrentQuote();
    const url = 'https://wa.me/?text=' + encodeURIComponent(formatWhatsAppMessage(item.text));
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  document.getElementById('useInCardBtn').addEventListener('click', () => {
    const { item } = getCurrentQuote();
    state.cardMessage = item.text;
    if (cardMessageInput) cardMessageInput.value = item.text;
    if (charCountEl) charCountEl.textContent = `${item.text.length} / 160`;
    renderMorningCard();
    const cardSection = document.getElementById('card-maker');
    if (cardSection) cardSection.scrollIntoView({ behavior: 'smooth' });
    showToast('Suvichar card par lag gaya! ✨');
  });

  // Card Maker controls
  document.querySelectorAll('.card-style-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const styleKey = btn.getAttribute('data-card-style') || 'sunrise';
      state.cardStyle = styleKey;
      document.querySelectorAll('.card-style-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      renderMorningCard();
      playMorningChime(528);
    });
  });

  if (cardSenderInput) {
    cardSenderInput.addEventListener('input', () => {
      state.visitorName = cardSenderInput.value;
      if (visitorInput) visitorInput.value = state.visitorName;
      safeSet('gm_visitor_name', state.visitorName);
      updateClockAndGreeting();
      renderMorningCard();
    });
  }

  if (cardMessageInput) {
    cardMessageInput.addEventListener('input', () => {
      state.cardMessage = cardMessageInput.value;
      if (charCountEl) charCountEl.textContent = `${state.cardMessage.length} / 160`;
      renderMorningCard();
    });
  }

  document.getElementById('downloadCardBtn').addEventListener('click', () => {
    const canvas = document.getElementById('morningCardCanvas');
    if (!canvas) return;
    try {
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = 'good-morning-card.png';
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('HD Morning Card download ho gaya! 🎉');
      if (typeof window.confetti === 'function') {
        window.confetti({ particleCount: 55, spread: 60, origin: { y: 0.7 } });
      }
    } catch (e) {
      showToast('Local file mode mein image export block ho sakta hai — Live Server ya GitHub Pages par chalayein.');
    }
  });

  document.getElementById('shareCardTextBtn').addEventListener('click', () => {
    const text = (state.cardMessage || '').trim() || QUOTES_DATA.suvichar[0].text;
    const url = 'https://wa.me/?text=' + encodeURIComponent(formatWhatsAppMessage(text));
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  // Rituals reset
  document.getElementById('resetRitualsBtn').addEventListener('click', () => {
    state.ritualsDone = {};
    safeSet('gm_rituals_' + todayKey, state.ritualsDone);
    renderRituals();
    showToast('Checklist reset ho gayi!');
  });

  // Gratitude form
  document.getElementById('gratitudeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('gratitudeInput');
    const val = (input ? input.value : '').trim();
    if (!val) return;
    state.gratitudeNotes.unshift(val);
    safeSet('gm_gratitude_' + todayKey, state.gratitudeNotes);
    if (input) input.value = '';
    renderGratitude();
    playMorningChime(587);
    showToast('Shukriya note save ho gaya 🌼');
  });

  // Breathing toggle
  document.getElementById('breatheToggleBtn').addEventListener('click', () => {
    if (state.breathingActive) {
      stopBreathing();
    } else {
      startBreathing();
    }
  });

  if (window.lucide) window.lucide.createIcons();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

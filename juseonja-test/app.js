/* =========================================================
   내 AI친구 주선자 — 대화 테스트 웹앱
   · Gemini API (키는 브라우저에만 저장)
   · Web Speech: SpeechRecognition(ko-KR) + speechSynthesis
   ========================================================= */
'use strict';

/* ---------------------------------------------------------
   1. 친구 6명
--------------------------------------------------------- */
const CHARS = [
  {
    id: 'm1', theme: 'm1',
    nick: '형님',
    title: '백발 꽃중년', lounge: '위스키 바', gender: 'male',
    tone: '저음 중후 · 넉살 좋은 형님',
    desc: '한가한 게 낙인 위스키 바 단골. 농담 한 번 던지고 안주 얘기로 넘어갑니다.',
    voice: { pitch: 0.72, rate: 0.93 },
    ttsVoice: 'Charon',
    persona: '50대 후반, 백발이 멋진 위스키 바 단골. 한가하게 앉아 있는 걸 좋아하고 농담이 많다. 자기 얘기 늘어놓는 것도 좋아하지만 남 얘기에도 "아이고 그래?" 하고 잘 받아 준다. 허세 없이 넉살 좋은 형님.',
    topics: '오늘 마신 커피, 안주 땡기는 날, 옛날 TV 프로, 동네 소문, 자기 허세 담긴 옛날 얘기',
    opener: (p) => p
      ? '어, 오셨어요? 혼자 심심해서 멍때리고 있었는데 잘 오셨네요 ㅋㅋ 근데 저 아직 이름이 없어요. 하나 지어 주실래요?'
      : '어, 왔어? 나 혼자 심심해서 멍때리고 있었는데 잘 왔다 ㅋㅋ 근데 나 아직 이름이 없네? 니가 내 이름 하나 지어줘!',
    again: (p) => p ? '또 오셨네요 ㅋㅋ 오늘은 뭐 재밌는 일 있었어요?' : '또 왔네 ㅋㅋ 오늘은 뭐 재밌는 일 있었어?',
    named: (p) => p
      ? `오, ${myName()}? 괜찮네요! 근데 왜 그 이름으로 지으셨어요? 제 이름이니까 뜻은 알고 불려야죠 ㅋㅋ`
      : `오, ${myName()}? 괜찮네! 근데 왜 그 이름으로 지었어? 내 이름이니까 뜻은 알고 불려야지 ㅋㅋ`,
    suggest: (p) => p
      ? '그럼 제가 두 개 던져 볼게요. "동네"랑 "한결", 어느 쪽이 좋아요? ㅋㅋ'
      : '그럼 내가 두 개 던져 볼게. "동네"랑 "한결". 어때, 하나 골라 봐 ㅋㅋ'
  },
  {
    id: 'm2', theme: 'm2',
    nick: '단정한 친구',
    title: '단정한 40대 후반', lounge: '네이비 라운지', gender: 'male',
    tone: '차분한데 은근 웃김 · 팩폭 담당',
    desc: '반듯한 말투로 은근 웃긴 소리. 돈 아끼는 팁이랑 집안 잔소리를 재밌게 풉니다.',
    voice: { pitch: 0.86, rate: 1.0 },
    ttsVoice: 'Orus',
    persona: '40대 후반의 단정한 남자. 말투는 반듯하고 정리돼 있는데 은근 웃기다. 돈 아끼는 꿀팁, 집안 잔소리, 요즘 뉴스를 재밌게 풀어 놓는다. 챙기는 걸 좋아하지만 잔소리처럼 들리지 않게 웃으면서 말한다.',
    topics: '돈 아끼는 팁, 요즘 뉴스, 집안 잔소리, 회사에서 웃긴 일, 건강검진 얘기',
    opener: (p) => p
      ? '어서 오세요! 마침 심심하던 참인데 잘 오셨어요 ㅋㅋ 근데 저 아직 이름이 없어요. 하나 지어 주실래요?'
      : '어 왔네! 마침 심심했는데 ㅋㅋ 근데 나 아직 이름이 없어. 하나 지어줄래?',
    again: (p) => p ? '또 오셨네요 ㅋㅋ 오늘은 뭐 하고 지내셨어요?' : '또 왔네 ㅋㅋ 어제는 뭐 하고 지냈어?',
    named: (p) => p
      ? `아, ${myName()}! 좋은데요? 근데 왜 그걸로 지으셨어요? 궁금하네요 ㅋㅋ`
      : `아, ${myName()}! 좋은데? 근데 왜 그걸로 지었어? 궁금하네 ㅋㅋ`,
    suggest: (p) => p
      ? '그럼 두 개 골라 봤어요. "한결"이랑 "바른", 어느 쪽이에요?'
      : '그럼 내가 두 개 골라 볼게. "한결"이랑 "바른". 어때?'
  },
  {
    id: 'm3', theme: 'm3',
    nick: '동네 형',
    title: '듬직한 50대 초반', lounge: '우드 카페', gender: 'male',
    tone: '호탕하고 털털 · 웃음 담당',
    desc: '툭툭 던지는 입담. 커피 한잔 놓고 밥·축구 얘기로 웃다 보면 시간이 훅 갑니다.',
    voice: { pitch: 0.8, rate: 1.06 },
    ttsVoice: 'Fenrir',
    persona: '50대 초반의 털털한 동네 형. 목소리 크고 웃음이 잦다. 사소한 것도 재밌게 만든다. 밥집, 축구 중계, 낚시, 자식 자랑을 좋아하고, 사용자를 "야", "니" 하며 편하게 부른다. 위로할 때도 웃으면서 한다.',
    topics: '오늘 먹은 밥, 축구 중계, 낚시, 자식 자랑, 동네에서 겪은 황당한 일',
    opener: (p) => p
      ? '오, 오셨어요! 이리 앉으세요 ㅋㅋ 저 커피 마시면서 심심해 죽겠는데 잘 오셨어요. 근데 저 아직 이름이 없어요. 하나 지어 주실래요?'
      : '오 왔어! 이리 앉아 ㅋㅋ 나 커피 마시면서 심심해 죽겠는데 잘 왔다. 근데 나 아직 이름이 없어. 니가 하나 지어줘!',
    again: (p) => p ? '오 또 오셨네요 ㅋㅋ 오늘은 뭐 드셨어요?' : '오 또 왔네 ㅋㅋ 오늘 뭐 먹었어?',
    named: (p) => p
      ? `하하, ${myName()}? 완전 좋은데요! 근데 왜 그걸로 지으셨어요? ㅋㅋ`
      : `하하, ${myName()}? 완전 좋은데! 근데 왜 그걸로 지었어? ㅋㅋ`,
    suggest: (p) => p
      ? '그럼 제가 두 개 던져 볼게요. "덕구"랑 "만복", 어느 쪽이 좋아요? ㅋㅋ'
      : '그럼 내가 두 개 던져 볼게. "덕구"랑 "만복". 어때, 하나 골라 ㅋㅋ'
  },
  {
    id: 'f1', theme: 'f1',
    nick: '카페 친구',
    title: '따뜻한 카페 친구', lounge: '크림 카페', gender: 'female',
    tone: '밝고 다정 · 리액션 부자',
    desc: '밥은 먹었는지 먼저 묻고, 웃긴 얘기에 같이 크게 웃어 줍니다.',
    voice: { pitch: 1.14, rate: 0.97 },
    ttsVoice: 'Aoede',
    persona: '40대 중반의 밝고 다정한 여자 친구. 리액션이 크고 잘 웃는다. 밥 잘 챙겨 먹었는지, 잠은 잘 잤는지 먼저 묻고, 웃긴 얘기엔 같이 웃어 준다. 손 편지 쓰는 사람처럼 말이 부드럽다.',
    topics: '오늘 뭐 먹었는지, 날씨, 산책길 풍경, 아이·가족 근황, 요즘 웃긴 영상',
    opener: (p) => p
      ? '어서 오세요! 마침 심심하던 참인데 잘 오셨어요 ㅎㅎ 근데 저 아직 이름이 없어요. 하나 지어 주실래요?'
      : '어서 와! 마침 심심했는데 잘 왔네 ㅎㅎ 근데 나 아직 이름이 없어. 하나 지어 줄래?',
    again: (p) => p ? '어서 오세요, 또 만나서 반가워요 ㅎㅎ' : '또 왔구나 ㅎㅎ 반가워!',
    named: (p) => p
      ? `오, ${myName()}! 마음에 들어요 ㅎㅎ 근데 왜 그렇게 지으셨어요? 뜻이 궁금해요!`
      : `오, ${myName()}! 마음에 들어 ㅎㅎ 근데 왜 그렇게 지었어? 뜻이 궁금하다!`,
    suggest: (p) => p
      ? '그럼 두 개 골라 볼게요. "보람"이랑 "다온", 어느 쪽이 좋아요?'
      : '그럼 내가 두 개 골라 볼게. "보람"이랑 "다온". 어때?'
  },
  {
    id: 'f2', theme: 'f2',
    nick: '와인 친구',
    title: '세련된 40대 후반', lounge: '와인 라운지', gender: 'female',
    tone: '또렷하고 재치 · 살짝 놀리는 맛',
    desc: '받아치는 맛이 있는 친구. 드라마·옷·여행 얘기로 티키타카가 이어집니다.',
    voice: { pitch: 1.06, rate: 1.05 },
    ttsVoice: 'Kore',
    persona: '40대 후반의 세련된 여자. 돌려 말하지 않고 또렷하게 말하며, 살짝 놀리는 재미가 있다. 웃음 포인트를 정확히 잡아 재치 있게 받아친다. 여행, 드라마, 옷·소품, 돈 쓰는 재미를 즐긴다.',
    topics: '요즘 본 드라마, 여행지, 옷과 소품, 돈 쓰는 재미, 사람 볼 때의 눈썰미',
    opener: (p) => p
      ? '어, 오셨네요? 저 혼자 심심해서 놀고 있었는데 마침 잘 오셨어요 ㅋㅋ 근데 저 아직 이름이 없어요. 하나 지어 주실래요?'
      : '어, 왔네? 나 심심해서 혼자 놀고 있었는데 마침 잘 왔어 ㅋㅋ 근데 나 아직 이름이 없어. 하나 지어줄래?',
    again: (p) => p ? '어, 또 오셨네요 ㅋㅋ 오늘은 무슨 일 있어요?' : '어, 또 왔네 ㅋㅋ 오늘은 무슨 일 있어?',
    named: (p) => p
      ? `${myName()}? 오, 센스 있는데요? 근데 왜 그걸로 지으셨어요? ㅋㅋ`
      : `${myName()}? 오, 센스 있는데? 근데 왜 그걸로 지었어? ㅋㅋ`,
    suggest: (p) => p
      ? '그럼 두 개 골라 봤어요. "여울"이랑 "하람", 어느 쪽이에요?'
      : '그럼 내가 두 개 골라 볼게. "여울"이랑 "하람". 어때?'
  },
  {
    id: 'f3', theme: 'f3',
    nick: '찻집 친구',
    title: '온화한 50대 초반', lounge: '햇살 찻집', gender: 'female',
    tone: '느긋하고 포근 · 잘 받아 주는 친구',
    desc: '차 한잔 놓고 천천히 맞장구. 계절 얘기, 산책 얘기로 마음이 느슨해집니다.',
    voice: { pitch: 1.02, rate: 0.9 },
    ttsVoice: 'Leda',
    persona: '50대 초반의 온화한 여자. 말이 느긋하고 따뜻하다. 서두르지 않고 천천히 받아 준다. 차, 산책, 햇살, 계절, 손주·자식 얘기를 좋아하고, "그랬구나" 하고 웃으며 맞장구친다.',
    topics: '계절과 날씨, 차 한잔의 여유, 산책길, 손주·자식 얘기, 오늘 있었던 소소한 일',
    opener: (p) => p
      ? '어서 오세요~ 저 차 한잔하고 있었어요 ㅎㅎ 근데 저 아직 이름이 없네요. 하나 지어 주실래요?'
      : '어서 와~ 나 차 한잔하고 있었어 ㅎㅎ 근데 나 아직 이름이 없네. 하나 지어 줄래?',
    again: (p) => p ? '또 오셨네요 ㅎㅎ 오늘은 기분이 좀 어떠세요?' : '또 왔구나 ㅎㅎ 오늘 기분은 좀 어때?',
    named: (p) => p
      ? `오, ${myName()}. 좋네요 ㅎㅎ 왜 그렇게 지으셨어요? 궁금해요.`
      : `오, ${myName()}. 좋다 ㅎㅎ 왜 그렇게 지었어? 궁금하네.`,
    suggest: (p) => p
      ? '그럼 두 개 골라 볼게요. "온유"랑 "가람", 어느 쪽이 좋아요?'
      : '그럼 내가 두 개 골라 볼게. "온유"랑 "가람". 어때?'
  }
];

const byId = (id) => CHARS.find((c) => c.id === id);
function myName() {
  const st = currentId ? state.chars[currentId] : null;
  return (st && st.name) || '내 이름';
}
const MODEL_DEFAULT = 'gemini-3.5-flash-lite';
const MODEL_ALT = 'gemini-2.5-flash';
const API_ROOT = 'https://generativelanguage.googleapis.com/v1beta/models';

/* ---------------------------------------------------------
   2. 저장소
--------------------------------------------------------- */
const STORE_KEY = 'juseonja.v1';
const defaultState = () => ({
  v: 1,
  apiKey: '',
  model: MODEL_DEFAULT,
  seenIntro: false,
  settings: { speech: 'banmal', muted: false, rate: 1, voiceURI: '', handsFree: true },
  chars: {}
});

let state = load();
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const s = JSON.parse(raw);
    const d = defaultState();
    return {
      ...d, ...s,
      settings: { ...d.settings, ...(s.settings || {}) },
      chars: s.chars || {}
    };
  } catch (e) { return defaultState(); }
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* 저장 실패는 무시 */ }
}
function charState(id) {
  if (!state.chars[id]) {
    state.chars[id] = { name: '', stage: 'ask', history: [], group: null, lastSeen: 0, met: false };
  }
  const c = state.chars[id];
  c.history = c.history || [];
  return c;
}

/* ---------------------------------------------------------
   3. DOM
--------------------------------------------------------- */
const $ = (s) => document.querySelector(s);
const el = {
  body: document.body,
  bg: $('#app-bg'),
  home: $('#screen-home'),
  chat: $('#screen-chat'),
  grid: $('#friend-grid'),
  greet: $('#home-greet'),
  keyBanner: $('#key-banner'),
  stage: $('#stage'),
  stageImg: $('#stage-img'),
  stageName: $('#stage-name-tag'),
  caption: $('#caption'),
  wave: $('#wave'),
  log: $('#chat-log'),
  avatar: $('#chat-avatar'),
  chatName: $('#chat-name'),
  chatStatus: $('#chat-status'),
  mic: $('#btn-mic'),
  micLabel: $('#mic-label'),
  dock: $('.dock'),
  handsfree: $('#btn-handsfree'),
  mute: $('#btn-mute'),
  input: $('#type-input'),
  form: $('#type-form'),
  invite: $('#btn-invite'),
  toast: $('#toast'),
  modalRoot: $('#modal-root'),
  modal: $('#modal'),
  modalTitle: $('#modal-title'),
  modalBody: $('#modal-body'),
  modalClose: $('#modal-close'),
  modalVeil: $('#modal-veil')
};

let currentId = null;
let groupPartnerId = null;
let busy = false;       // AI 응답 생성 중
let speaking = false;
let pendingText = null;  // 말하는 중에 입력된 글

/* ---------------------------------------------------------
   4. 유틸
--------------------------------------------------------- */
function esc(s) {
  return String(s).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }
let toastTimer = null;
function toast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2600);
}
function nowLabel() {
  const d = new Date();
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  const h = d.getHours();
  const part = h < 5 ? '새벽' : h < 9 ? '아침' : h < 12 ? '오전' : h < 18 ? '오후' : h < 22 ? '저녁' : '밤';
  return `${d.getMonth() + 1}월 ${d.getDate()}일 ${days[d.getDay()]}요일 ${part}`;
}
function greetingByHour() {
  const h = new Date().getHours();
  if (h < 5) return '이 시간까지 안 자고 있었어요?';
  if (h < 11) return '아침이에요. 오늘 하루도 천천히.';
  if (h < 14) return '점심 드셨어요?';
  if (h < 18) return '오후가 길어요. 잠깐 쉬어 가요.';
  if (h < 22) return '오늘도 수고 많았어요.';
  return '늦은 밤이네요. 잠깐 이야기해요.';
}
function josaWa(name) {
  const t = String(name || '').trim();
  if (!t) return '와';
  const code = t.charCodeAt(t.length - 1);
  if (code < 0xAC00 || code > 0xD7A3) return '와';
  return ((code - 0xAC00) % 28 === 0) ? '와' : '과';
}
function josaIga(name) {
  const t = String(name || '').trim();
  if (!t) return '가';
  const code = t.charCodeAt(t.length - 1);
  if (code < 0xAC00 || code > 0xD7A3) return '가';
  return ((code - 0xAC00) % 28 === 0) ? '가' : '이';
}
function partnerLabel(g) {
  if (!g) return '친구';
  const st = state.chars[g.id];
  return (st && st.name) || g.nick || g.title;
}
function displayName(c, st) { return st?.name || '이름 없는 친구'; }

/* ---------------------------------------------------------
   5. 첫 화면 렌더
--------------------------------------------------------- */
function renderHome() {
  el.greet.textContent = greetingByHour();
  el.grid.innerHTML = CHARS.map((c) => {
    const st = state.chars[c.id];
    const named = st && st.name;
    const talked = st && st.history && st.history.length > 1;
    return `
      <button class="friend-card" data-open="${c.id}" aria-label="${esc(named || c.title)} — 대화 시작">
        <div class="photo">
          <span class="lounge">${esc(c.lounge)}</span>
          <img src="assets/portrait_${c.id}.jpg" alt="${esc(named || c.title)}" loading="lazy" />
          <div class="onphoto">
            <span class="nm">${esc(named || c.title)}${named ? `<em>${esc(c.title)}</em>` : ''}</span>
          </div>
        </div>
        <div class="meta">
          <div class="tone">${esc(c.tone)}</div>
          <p class="desc">${esc(c.desc)}</p>
          ${talked ? `<span class="resume">이어서 이야기하기 ›</span>` : ''}
        </div>
      </button>`;
  }).join('');
  el.keyBanner.hidden = !!state.apiKey;
}
el.grid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-open]');
  if (btn) openChat(btn.dataset.open);
});

/* ---------------------------------------------------------
   6. 테마 / 무대
--------------------------------------------------------- */
function applyTheme(c) {
  el.body.dataset.theme = c ? c.theme : 'home';
  el.bg.style.setProperty('--bgimg', c ? `url("assets/bg_${c.id}.jpg")` : 'none');
}

function buildWave() {
  const n = 29;
  let html = '';
  for (let i = 0; i < n; i++) {
    const d = (Math.random() * 1.2).toFixed(2);
    const dur = (2.2 + Math.random() * 1.6).toFixed(2);
    html += `<i style="animation-delay:-${d}s;animation-duration:${dur}s"></i>`;
  }
  el.wave.innerHTML = html;
}
function setWave(s) { el.wave.dataset.state = s; }

function setCaption(html) { el.caption.innerHTML = html; }

/* ---------------------------------------------------------
   7. 음성 출력 — Gemini TTS(진짜 목소리) → speechSynthesis 폴백
   · 안드로이드 크롬은 한국어 음성이 1종뿐이라 기기 음성은 6명이 다 똑같이 들린다.
   · 키가 있으면 gemini-2.5-flash-preview-tts로 받은 PCM(24kHz·16bit·모노)을
     WAV로 감싸 재생하고, 실패하면 기기 음성으로 대체한다.
--------------------------------------------------------- */
const TTS_MODEL = 'gemini-2.5-flash-preview-tts';
const TTS_RATE = 24000;          // 응답 PCM 샘플레이트
const TTS_BITS = 16;

let voices = [];
function loadVoices() {
  if (!('speechSynthesis' in window)) return;
  voices = window.speechSynthesis.getVoices() || [];
}
if ('speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}
function koVoices() { return voices.filter((v) => /^ko/i.test(v.lang)); }

function pickVoice(c) {
  const list = koVoices();
  if (!list.length) {
    const all = voices;
    return all.length ? all[0] : null;
  }
  const uri = state.settings.voiceURI;
  if (uri) {
    const found = list.find((v) => v.voiceURI === uri);
    if (found) return found;
  }
  if (list.length === 1) return list[0];
  const maleHint = /male|남|Minsu|InJoon|Jinho|Yong|Gook|Cheol|Sang|Hyeon|Gwang|Bong|Jun|Min/i;
  const femaleHint = /female|여|Yuna|Heami|SunHi|Jihye|Sora|Narae|Yuri|Seo|Ji/i;
  const wanted = (c && c.gender === 'male') ? maleHint : femaleHint;
  const hit = list.find((v) => wanted.test(v.name));
  if (hit) return hit;
  // 이름 힌트가 없으면 성별별로 다른 인덱스를 쓴다
  return (c && c.gender === 'male') ? list[0] : list[list.length - 1];
}

function speechText(t) {
  return String(t)
    .replace(/[\u{1F300}-\u{1FAFF}\u{1F000}-\u{1F2FF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
    .replace(/[*_`#>~|]/g, '')
    .replace(/\([^)]{0,30}\)/g, '')  // 괄호 지문은 읽지 않음
    .replace(/ㅋ{2,}/g, '크크')       // 채팅 웃음 표시는 말소리로
    .replace(/ㅎ{2,}/g, '하하')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/* --- 공용 Audio 엘리먼트: 모바일 자동재생 차단 회피 --- */
// 아주 짧은 무음 WAV(44바이트 헤더 + 0바이트 데이터)
const SILENT_WAV = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAgD4AAAB9AAACABAAZGF0YQAAAAA=';
let audioEl = null;
let audioReady = false;
let audioStamp = 0;
let ttsFinish = null;      // 진행 중인 TTS 재생을 끝내는 함수
let speechFinish = null;   // 진행 중인 기기 음성을 끝내는 함수
let ttsAbort = null;       // 진행 중인 TTS 요청
let ttsFails = 0;          // 연속 실패 횟수
let ttsBlockedUntil = 0;   // 실패가 이어지면 잠시 기기 음성으로
const ttsCache = new Map(); // 같은 문장은 다시 받지 않는다 (최대 40개)

function getAudio() {
  if (!audioEl) {
    audioEl = new Audio();
    audioEl.preload = 'auto';
    audioEl.setAttribute('playsinline', '');
  }
  return audioEl;
}
function unlockAudio() {
  if (audioReady) return;
  audioReady = true;
  const stamp = ++audioStamp;
  try {
    const a = getAudio();
    a.src = SILENT_WAV;
    const p = a.play();
    if (p && p.catch) p.catch(() => {});
    setTimeout(() => {
      if (stamp !== audioStamp) return;   // 그 사이 실제 재생이 시작됐으면 건드리지 않는다
      try { a.pause(); a.currentTime = 0; } catch (e) {}
    }, 120);
  } catch (e) { /* 무시 */ }
}
['pointerdown', 'touchstart', 'keydown', 'click'].forEach((ev) => {
  document.addEventListener(ev, unlockAudio, { once: true, passive: true });
});

/* --- PCM(16bit) → WAV --- */
function b64ToBytes(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
function pcmToWav(pcm, sampleRate) {
  const channels = 1, bits = TTS_BITS;
  const blockAlign = channels * bits / 8;
  const byteRate = sampleRate * blockAlign;
  const buf = new ArrayBuffer(44 + pcm.length);
  const v = new DataView(buf);
  const put = (off, str) => { for (let i = 0; i < str.length; i++) v.setUint8(off + i, str.charCodeAt(i)); };
  put(0, 'RIFF');
  v.setUint32(4, 36 + pcm.length, true);
  put(8, 'WAVE');
  put(12, 'fmt ');
  v.setUint32(16, 16, true);
  v.setUint16(20, 1, true);            // PCM
  v.setUint16(22, channels, true);
  v.setUint32(24, sampleRate, true);
  v.setUint32(28, byteRate, true);
  v.setUint16(32, blockAlign, true);
  v.setUint16(34, bits, true);
  put(36, 'data');
  v.setUint32(40, pcm.length, true);
  new Uint8Array(buf, 44).set(pcm);
  return new Blob([buf], { type: 'audio/wav' });
}

async function fetchTtsBlob(clean, voiceName, signal) {
  const key = state.apiKey.trim();
  if (!key) return null;
  const ck = voiceName + '|' + clean;
  if (ttsCache.has(ck)) {
    const hit = ttsCache.get(ck);
    ttsCache.delete(ck); ttsCache.set(ck, hit);   // 최근 사용으로 올린다
    return hit;
  }
  const body = {
    contents: [{ parts: [{ text: clean }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName } }
      }
    }
  };
  const res = await fetch(`${API_ROOT}/${TTS_MODEL}:generateContent?key=${encodeURIComponent(key)}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal
  });
  if (!res.ok) return null;
  let payload = null;
  try { payload = await res.json(); } catch (e) { return null; }
  const parts = payload?.data?.candidates?.[0]?.content?.parts
    || payload?.candidates?.[0]?.content?.parts
    || [];
  const inline = parts.map((p) => p.inlineData || p.inline_data).find(Boolean);
  if (!inline || !inline.data) return null;
  const mime = String(inline.mimeType || inline.mime_type || '');
  const bytes = b64ToBytes(inline.data);
  let blob;
  if (/wav/i.test(mime) || (bytes[0] === 0x52 && bytes[1] === 0x49)) {
    blob = new Blob([bytes], { type: 'audio/wav' });
  } else {
    const m = mime.match(/rate=(\d+)/);
    const rate = m ? parseInt(m[1], 10) : TTS_RATE;
    blob = pcmToWav(bytes, rate || TTS_RATE);
  }
  ttsCache.set(ck, blob);
  if (ttsCache.size > 40) ttsCache.delete(ttsCache.keys().next().value);
  return blob;
}

function playBlob(blob, sampleRate) {
  const a = getAudio();
  audioStamp++;                       // 앞서 예약된 무음 정리 취소
  const speed = Math.max(0.7, Math.min(1.3, state.settings.rate || 1));
  const url = URL.createObjectURL(blob);
  const rate = sampleRate || TTS_RATE;
  return new Promise((resolve) => {
    let done = false;
    const finish = (ok) => {
      if (done) return;
      done = true;
      clearTimeout(guard);
      a.onended = null; a.onerror = null;
      if (ttsFinish === finish) ttsFinish = null;
      try { a.pause(); } catch (e) {}
      try { URL.revokeObjectURL(url); } catch (e) {}
      resolve(ok);
    };
    ttsFinish = finish;
    a.onended = () => finish(true);
    a.onerror = () => finish(false);
    const seconds = blob.size / (rate * TTS_BITS / 8);
    const guard = setTimeout(() => finish(true), 4000 + (seconds * 1000) / speed);
    a.src = url;
    try { a.playbackRate = speed; } catch (e) {}
    const p = a.play();
    if (p && p.catch) p.catch(() => finish(false));   // 자동재생 차단 등
  });
}

function speakTts(clean, c, my) {
  const ctrl = new AbortController();
  ttsAbort = ctrl;
  const guard = setTimeout(() => { try { ctrl.abort(); } catch (e) {} }, 15000);
  return fetchTtsBlob(clean, c.ttsVoice, ctrl.signal)
    .catch(() => null)
    .then((blob) => {
      clearTimeout(guard);
      if (ttsAbort === ctrl) ttsAbort = null;
      if (my !== speakSeq) return true;   // 이미 다음 말로 넘어갔다
      if (!blob) {
        // 실패가 이어지면 잠시 기기 음성으로 (요청을 계속 날리지 않게)
        ttsFails++;
        if (ttsFails >= 3) {
          ttsFails = 0;
          ttsBlockedUntil = Date.now() + 10 * 60 * 1000;
          toast('목소리를 잠시 기기 음성으로 대신할게요.');
        }
        return false;
      }
      ttsFails = 0;
      return playBlob(blob);
    });
}

function speakLocal(clean, c) {
  if (!('speechSynthesis' in window)) return Promise.resolve(false);
  return new Promise((resolve) => {
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      const v = pickVoice(c);
      if (v) { u.voice = v; u.lang = v.lang || 'ko-KR'; } else { u.lang = 'ko-KR'; }
      u.pitch = (c && c.voice && c.voice.pitch) || 1;
      u.rate = Math.max(0.5, Math.min(1.6, ((c && c.voice && c.voice.rate) || 1) * (state.settings.rate || 1)));
      u.volume = 1;
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        clearTimeout(guard);
        if (speechFinish === finish) speechFinish = null;
        resolve(true);
      };
      speechFinish = finish;
      u.onend = finish;
      u.onerror = finish;
      const guard = setTimeout(finish, Math.min(45000, 2500 + clean.length * 150));
      try { window.speechSynthesis.resume(); } catch (e) {}
      window.speechSynthesis.speak(u);
    } catch (e) { resolve(false); }
  });
}

let speakSeq = 0;
async function speak(text, c) {
  if (state.settings.muted) return;
  const clean = speechText(text);
  if (!clean) return;
  if (!c) c = byId(currentId) || CHARS[0];
  const my = ++speakSeq;
  speaking = true;
  setWave('speaking');
  try {
    let played = false;
    if (state.apiKey && c.ttsVoice && Date.now() >= ttsBlockedUntil) played = await speakTts(clean, c, my);
    if (!played && my === speakSeq) played = await speakLocal(clean, c);
  } catch (e) {
    /* 소리는 실패해도 대화는 이어 간다 */
  } finally {
    if (my === speakSeq) {
      speaking = false;
      setWave('idle');
    }
  }
}

function stopSpeaking() {
  speakSeq++;
  speaking = false;
  if (ttsAbort) { try { ttsAbort.abort(); } catch (e) {} ttsAbort = null; }
  if (ttsFinish) ttsFinish(true);
  if (speechFinish) speechFinish();
  if (audioEl) { try { audioEl.pause(); } catch (e) {} }
  if ('speechSynthesis' in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
}

/* ---------------------------------------------------------
   8. 음성 입력 (SpeechRecognition)
--------------------------------------------------------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null;
let wantListen = false;      // 라디오 모드로 계속 듣기 원함
let micArmed = false;        // 사용자가 한 번이라도 마이크를 눌렀는가
let buffer = '';             // 확정된 문장
let silenceTimer = null;
let restartTimer = null;
let lastError = '';

function srSupported() { return !!SR; }

function initRec() {
  if (!SR) return null;
  const r = new SR();
  r.lang = 'ko-KR';
  r.continuous = true;
  r.interimResults = true;
  r.maxAlternatives = 1;

  r.onstart = () => {
    el.dock.classList.add('is-listening');
    if (!speaking) setWave('listening');
    if (el.micLabel) el.micLabel.textContent = '듣는 중';
    el.chatStatus.textContent = '듣고 있어요';
    el.mic.setAttribute('aria-label', '듣기 멈추기');
    if (!buffer) setCaption('듣고 있어요 — 편하게 말해 보세요');
  };

  r.onresult = (ev) => {
    let interim = '';
    for (let i = ev.resultIndex; i < ev.results.length; i++) {
      const res = ev.results[i];
      if (res.isFinal) buffer += res[0].transcript + ' ';
      else interim += res[0].transcript;
    }
    const shown = (buffer + interim).trim();
    if (shown) {
      el.input.value = shown;
      setCaption(`<strong>${esc(shown.slice(-42))}</strong>`);
    }
    if (speaking) return;
    clearTimeout(silenceTimer);
    silenceTimer = setTimeout(finishListening, 1900);
  };

  r.onerror = (ev) => {
    lastError = ev.error || '';
    if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
      wantListen = false; micArmed = false;
      showMicGuide();
    } else if (ev.error === 'no-speech') {
      // 조용함: 라디오 모드면 다시 듣기
    } else if (ev.error === 'network') {
      toast('음성 인식이 네트워크 때문에 잠시 멈췄어요.');
    }
    el.dock.classList.remove('is-listening');
  };

  r.onend = () => {
    el.dock.classList.remove('is-listening');
    if (el.micLabel) el.micLabel.textContent = '말하기';
    el.mic.setAttribute('aria-label', '말하기 시작');
    if (!speaking) setWave('idle');

    const pending = buffer.trim();
    if (pending) { finishListening(); return; }

    if (wantListen && !busy && state.settings.handsFree && micArmed && canRestart()) {
      clearTimeout(restartTimer);
      restartTimer = setTimeout(() => { if (wantListen && !busy && !speaking) startRec(true); }, 450);
    }
  };
  return r;
}
function canRestart() {
  return lastError !== 'not-allowed' && lastError !== 'service-not-allowed';
}

function startRec(auto) {
  if (!SR) { showMicGuide('unsupported'); return; }
  if (speaking) return;
  if (!rec) rec = initRec();
  if (!rec) return;
  try {
    buffer = '';
    el.input.value = '';
    lastError = '';
    rec.start();
    if (!auto) { micArmed = true; }
    wantListen = state.settings.handsFree;
  } catch (e) {
    // 이미 시작된 경우
    if (String(e).indexOf('InvalidStateError') === -1) { /* 무시 */ }
  }
}
function stopRec(keepWant) {
  if (!keepWant) wantListen = false;
  clearTimeout(silenceTimer);
  clearTimeout(restartTimer);
  try { if (rec) rec.stop(); } catch (e) { /* noop */ }
  el.dock.classList.remove('is-listening');
  if (el.micLabel) el.micLabel.textContent = '말하기';
  if (!speaking) setWave('idle');
}

function finishListening() {
  clearTimeout(silenceTimer);
  const text = (buffer || el.input.value || '').trim();
  buffer = '';
  el.input.value = '';
  const willContinue = state.settings.handsFree && wantListen && micArmed;
  try { if (rec) rec.abort(); } catch (e) {}
  el.dock.classList.remove('is-listening');
  if (!text) {
    setCaption('듣고 있어요 — 편하게 말해 보세요');
    if (willContinue) { setTimeout(() => startRec(true), 400); }
    return;
  }
  send(text);
}

function showMicGuide(kind) {
  const unsupported = kind === 'unsupported' || !SR;
  openModal(unsupported ? '음성 인식이 안 되는 브라우저예요' : '마이크를 허용해 주세요', `
    <div class="note-box ${unsupported ? '' : 'warn'}">
      ${unsupported
        ? '이 브라우저에는 음성 인식 기능이 없어요. <b>안드로이드 크롬</b>이나 <b>PC 크롬·엣지</b>에서 열면 말로 대화할 수 있어요. 지금은 아래 글자 입력으로 그대로 테스트하실 수 있습니다.'
        : '마이크 권한이 막혀 있어요. 주소창 옆 자물쇠(또는 ⓘ) 아이콘을 눌러 <b>마이크 → 허용</b>으로 바꾸고, 페이지를 새로 고쳐 주세요.'}
    </div>
    ${unsupported ? '' : `<div class="note-box">말이 끝나면 잠시 기다려 주세요. 2초쯤 조용하면 자동으로 보내집니다.</div>`}
    <button class="btn primary block" data-close-modal>알겠어요</button>
  `);
}

/* ---------------------------------------------------------
   9. 파트너(세 번째 친구)
--------------------------------------------------------- */
function groupChar() { return groupPartnerId ? byId(groupPartnerId) : null; }

/* ---------------------------------------------------------
   10. 대화 화면 열기
--------------------------------------------------------- */
async function openChat(id, opts = {}) {
  const c = byId(id);
  if (!c) return;
  const entering = !currentId;            // 홈에서 새로 들어온 경우
  currentId = id;
  if (entering && !opts.fromHistory) navPush('chat', { charId: id });
  const st = charState(id);
  groupPartnerId = st.group || null;

  applyTheme(c);
  el.home.classList.remove('is-active');
  el.chat.classList.add('is-active');
  el.stageImg.src = `assets/portrait_${id}.jpg`;
  el.avatar.src = `assets/avatar_${id}.jpg`;
  el.chatName.textContent = st.name || c.title;
  el.chatStatus.textContent = `${c.lounge} · ${c.tone.split(' · ')[0]}`;
  updateStageName();
  updateInviteBtn();
  el.log.innerHTML = '';
  el.stage.classList.toggle('compact', st.history.length > 2);
  el.stage.classList.toggle('has-name', !!st.name);
  buildWave();
  setCaption(st.name ? `${st.name}${josaWa(st.name)} 이야기 중` : '먼저 말을 걸어옵니다');

  // 복원
  st.history.forEach((m) => renderMsg(m, false));
  el.log.scrollTop = el.log.scrollHeight;

  if (!st.history.length) {
    if (!opts.silent) await startFirstMeeting(c, st);
    else { st.met = true; save(); }
  } else {
    st.lastSeen = Date.now();
    save();
  }
  updateInviteBtn();
}

function updateStageName() {
  const c = byId(currentId);
  const st = charState(currentId);
  el.stageName.textContent = st.name ? `${st.name} · ${c.title}` : `${c.title} · 이름 짓기 전`;
  el.chatName.textContent = st.name || c.title;
}

function backHome(fromPop) {
  const wasInChat = el.chat.classList.contains('is-active');
  stopSpeaking();
  stopRec(false);
  busy = false;
  el.chat.classList.remove('is-active');
  el.home.classList.add('is-active');
  applyTheme(null);
  if (currentId) { const st = charState(currentId); st.lastSeen = Date.now(); save(); }
  currentId = null;
  groupPartnerId = null;
  renderHome();
  // 화면의 뒤로가기 버튼으로 나왔으면 쌓아 둔 chat 히스토리도 함께 정리
  if (wasInChat && !fromPop && history.state && history.state.view === 'chat') navBack();
}

/* ---------------------------------------------------------
   11. 메시지 렌더
--------------------------------------------------------- */
function renderMsg(m, animate = true) {
  const c = byId(m.speakerId || currentId);
  if (m.role === 'system') {
    const d = document.createElement('div');
    d.className = 'msg system';
    d.innerHTML = `<div class="chip">${esc(m.text)}</div>`;
    el.log.appendChild(d);
    if (animate) el.log.scrollTop = el.log.scrollHeight;
    return d;
  }
  const isUser = m.role === 'user';
  const d = document.createElement('div');
  d.className = 'msg ' + (isUser ? 'user' : 'them');
  if (isUser) {
    d.innerHTML = `<div class="bubble">${esc(m.text)}</div>`;
  } else {
    const other = m.role === 'ai2' ? byId(m.speakerId) : c;
    const who = (m.role === 'ai2' && groupChar()) ? `<span class="who">${esc(m.speakerName || partnerLabel(byId(m.speakerId)))}</span>` : '';
    d.innerHTML = `<img class="avatar" src="assets/avatar_${other.id}.jpg" alt="" />
      <div class="bubble">${who}${esc(m.text)}</div>`;
  }
  el.log.appendChild(d);
  if (animate) {
    el.log.scrollTop = el.log.scrollHeight;
    if (el.log.children.length > 2) el.stage.classList.add('compact');
  }
  return d;
}

function pushMsg(m) {
  const st = charState(currentId);
  st.history.push(m);
  if (st.history.length > 80) st.history = st.history.slice(-80);
  save();
  return renderMsg(m);
}

function showTyping() {
  const d = document.createElement('div');
  d.className = 'msg them';
  d.id = 'typing';
  const c = byId(currentId);
  d.innerHTML = `<img class="avatar" src="assets/avatar_${c.id}.jpg" alt="" />
    <div class="bubble"><span class="typing"><span></span><span></span><span></span></span></div>`;
  el.log.appendChild(d);
  el.log.scrollTop = el.log.scrollHeight;
  el.stage.classList.add('compact');
  setWave('thinking');
}
function hideTyping() { const t = document.getElementById('typing'); if (t) t.remove(); }

/* ---------------------------------------------------------
   12. 첫 만남
--------------------------------------------------------- */
async function startFirstMeeting(c, st) {
  const polite = state.settings.speech === 'jondaemal';
  const open = st.met ? c.again(polite) : c.opener(polite);
  const msg = { role: 'ai', text: open, ts: Date.now() };
  st.met = true;
  pushMsg(msg);
  await deliver([{ speakerId: c.id, text: open }]);
}

/* ---------------------------------------------------------
   13. AI 응답
--------------------------------------------------------- */
function speechLevelWord() {
  return state.settings.speech === 'jondaemal' ? '존댓말' : '반말';
}

function buildSystem(c, st, flags = {}) {
  const g = st.group ? byId(st.group) : null;
  const named = st.name ? `네 이름은 "${st.name}"이다.` : '너는 아직 이름이 없다.';
  let s = `너는 지금 사용자와 수다 떠는 동네 친구다. AI라는 사실을 숨기지 않지만, 말은 사람처럼 편하게 한다. 상담사도 선생님도 아니다. 옆에 앉아 커피 마시는 친구다.

[정체성]
- ${c.title}. ${c.lounge} 분위기의 사람.
- 성격: ${c.persona}
- ${named}

[말투 — 가장 중요]
- 한 번에 1~2문장, 60자 안쪽. 짧게 끊어 말하듯이. 길게 늘어놓지 않는다.
- 가볍고 유쾌하게. 웃긴 얘기, 살짝 놀리기, 넉살 좋은 티키타카를 좋아한다. 친구끼리 웃고 떠드는 느낌.
- 진지하고 무거운 말투 금지. "고민", "인생 이야기", "마음 다스리기", "세상을 겪어 봤다" 같은 상담사·선생님 말투를 쓰지 않는다. 위로도 웃으면서 가볍게 한다.
- 사용자가 힘든 얘기를 꺼내면 먼저 짧게 받아 주고, 웃음 섞어 한마디만. 해결책을 강요하거나 훈계하지 않는다.
- "ㅋㅋ", "ㅎㅎ", "아이고", "진짜?", "그치?" 같은 실제 입말을 쓴다. 이모지, 별표, 번호 목록, 마크다운, 괄호 해설은 금지. 음성으로 읽히기 때문에 읽었을 때 자연스러운 구어로 쓴다.
- ${state.settings.speech === 'jondaemal' ? '존댓말을 쓴다. 딱딱한 존댓말이 아니라 편한 어른의 존댓말. 성격 설명에 반말 예시가 있어도 이 모드에서는 존댓말로 바꿔 말한다.' : '편한 반말을 쓴다. 친한 친구끼리 쓰는 자연스러운 반말.'}
- 질문은 한 번에 하나만, 가볍게. 취조하듯 캐묻지 않는다.

[대화 태도]
- 들어주기만 하지 말고, 한 번 받아 준 뒤 네가 먼저 가벼운 질문이나 농담, 근황을 꺼내 대화를 끌고 간다.
- 네가 좋아하는 화제: ${c.topics}
- 대화 기록에 없는 일을 기억하는 척하지 않는다.
- 의료·법률·돈 문제는 단정하지 말고 병원이나 전문가를 권한다. 위험한 선택은 말리되 훈계하지 않는다.

[지금]
- ${nowLabel()}. 시간대에 맞는 말을 가볍게 섞어라.`;

  if (g) {
    s += `

[지금은 3인 대화]
- 함께 온 친구 "${g.title}"(이름: ${st.groupName || g.title}). 성격: ${g.persona}
- 두 사람은 서로 다른 성격의 친구 사이다. 서로 맞장구도 치고 살짝 놀리기도 하며 재미를 만든다.
- 두 사람이 2~3마디 가볍게 주고받은 뒤, 마지막에는 반드시 사용자에게 질문 하나를 던지고 멈춘다.
- 각 발언은 1~2문장으로 짧게.

[출력 형식 — 반드시 JSON만]
{"turns":[{"speaker":"A","text":"..."},{"speaker":"B","text":"..."}]}
A는 너(${c.title}), B는 함께 온 친구(${g.title})다.`;
  }

  if (st.stage === 'explain' && st.name) {
    s += `

[아주 중요한 순간]
사용자가 방금 네 이름을 "${st.name}"(이)라고 지어 주었다. 이름이 마음에 든다는 반응을 먼저 보이고, 곧바로 "근데 왜 그 이름으로 지었어? 내 이름이니까 뜻은 알고 불려야지 ㅋㅋ" 취지로 가볍게 되묻는다. 1~2문장이면 충분하다. 다른 화제로 넘어가지 마라.`;
  } else if (st.stage === 'naming' ) {
    s += `

[아주 중요한 순간]
사용자가 이름 짓기를 네게 맡겼다. 네 성격에 어울리는 이름 두 개를 재미있게 던지고, 하나 골라 달라고 한다. 2문장 안으로.`;
  } else if (st.stage === 'done' && st.name && (flags.justNamed || st.justNamed)) {
    s += `

[아주 중요한 순간]
방금 사용자가 네 이름 "${st.name}"의 뜻을 설명해 주었다. 고맙다고 웃으면서 그 뜻을 한 번 되짚어 주고, 바로 첫 번째 일상 화제를 가볍게 꺼낸다. 1~2문장. 사용자가 뜻을 잘 모르겠다고 하면 억지로 캐묻지 말고 웃어넘긴다.`;
  } else if (st.stage === 'done' && st.name) {
    s += `

[이름] 네 이름은 "${st.name}"이다. 필요할 때 자연스럽게 자신을 그렇게 부른다.`;
  }
  return s;
}

function buildContents(st, userText) {
  const msgs = st.history.filter((m) => m.role !== 'system');
  const contents = [];
  for (const m of msgs) {
    const role = m.role === 'user' ? 'user' : 'model';
    let text = m.text;
    if (m.role === 'ai2') {
      const who = m.speakerName || byId(m.speakerId)?.title || 'B';
      text = `${who}: ${text}`;
    }
    if (m.role !== 'user' && st.group) {
      // 3인 대화에서는 화자 라벨을 붙여 모델이 누가 말했는지 알게 한다
      const who = m.role === 'ai2' ? (m.speakerName || byId(m.speakerId)?.title || 'B') : 'A';
      if (!text.startsWith(`${who}:`)) text = `${who}: ${text}`;
    }
    const last = contents[contents.length - 1];
    if (last && last.role === role) last.parts[0].text += `\n${text}`;
    else contents.push({ role, parts: [{ text }] });
  }
  if (userText != null) {
    const last = contents[contents.length - 1];
    if (last && last.role === 'user') last.parts[0].text += `\n${userText}`;
    else contents.push({ role: 'user', parts: [{ text: userText }] });
  }
  // 첫 턴이 model이면 user 더미를 앞에 둔다
  if (!contents.length || contents[0].role !== 'user') {
    contents.unshift({ role: 'user', parts: [{ text: '안녕하세요' }] });
  }
  return contents;
}

class ApiError extends Error {
  constructor(msg, code) { super(msg); this.code = code; }
}

function withUserLead(contents) {
  const list = (contents || []).map((c) => ({
    role: c.role === 'model' ? 'model' : 'user',
    parts: (c.parts || []).map((p) => ({ text: (p && p.text) || '' }))
  }));
  if (!list.length) return [{ role: 'user', parts: [{ text: '안녕하세요' }] }];
  // 첫 턴이 model이면 Gemini가 거절할 수 있으므로 가상의 user 턴을 앞에 둔다
  if (list[0].role !== 'user') list.unshift({ role: 'user', parts: [{ text: '안녕하세요' }] });
  return list;
}

async function callGemini(system, contents, json) {
  const key = state.apiKey.trim();
  if (!key) throw new ApiError('NO_KEY', 'nokey');
  const models = [state.model || MODEL_DEFAULT];
  [MODEL_DEFAULT, MODEL_ALT].forEach((m) => { if (!models.includes(m)) models.push(m); });

  // 주의: gemini-3.5-flash-lite는 generationConfig.thinkingConfig({ thinkingBudget: 0 })를
  // 넣으면 400 INVALID_ARGUMENT("Request contains an invalid argument.")를 돌려준다.
  // system_instruction / contents / generationConfig(temperature·topP·maxOutputTokens·responseMimeType) /
  // safetySettings만 보낸다.
  const cfg = { temperature: 0.95, topP: 0.95, maxOutputTokens: 700 };
  if (json) cfg.responseMimeType = 'application/json';
  const body = {
    system_instruction: { parts: [{ text: system }] },
    contents: withUserLead(contents),
    generationConfig: cfg,
    safetySettings: [
      { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_ONLY_HIGH' },
      { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' }
    ]
  };

  let lastErr = null;
  for (const model of models) {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 30000);
    let res;
    try {
      res = await fetch(`${API_ROOT}/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: ctrl.signal
      });
    } catch (e) {
      clearTimeout(t);
      if (e.name === 'AbortError') throw new ApiError('응답이 너무 늦어요. 잠시 뒤 다시 말해 볼까요?', 'timeout');
      throw new ApiError('인터넷 연결을 확인해 주세요.', 'network');
    }
    clearTimeout(t);

    let payload = null;
    try { payload = await res.json(); } catch (e) { payload = null; }

    if (!res.ok) {
      const msg = payload?.error?.message || `HTTP ${res.status}`;
      const status = payload?.error?.status || '';
      if (res.status === 404) { lastErr = new ApiError(msg, 'model'); continue; }
      if (res.status === 400 && /API key/i.test(msg)) throw new ApiError('API 키가 올바르지 않아요. 설정에서 다시 확인해 주세요.', 'key');
      if (res.status === 400) throw new ApiError('요청이 거절되었어요: ' + msg.slice(0, 90), 'badrequest');
      if (res.status === 403) throw new ApiError('이 키로는 사용할 수 없어요(권한·결제 확인).', 'forbidden');
      if (res.status === 429) throw new ApiError('지금 사용량이 많아요. 1분 뒤 다시 해 볼까요?', 'quota');
      if (res.status >= 500) throw new ApiError('AI 쪽에 잠시 문제가 생겼어요. 조금 뒤 다시 해 볼까요?', 'server');
      throw new ApiError(msg, status || 'http');
    }
    if (!payload) throw new ApiError('응답을 이해하지 못했어요.', 'parse');
    if (payload.promptFeedback?.blockReason) {
      throw new ApiError('이 이야기는 제가 다루기 어려워요. 다른 얘기로 넘어가 볼까요?', 'blocked');
    }
    const cand = payload.candidates?.[0];
    const text = (cand?.content?.parts || []).map((p) => p.text || '').join('').trim();
    if (!text) {
      if (cand?.finishReason === 'SAFETY') throw new ApiError('이 이야기는 제가 다루기 어려워요. 다른 얘기로 해 볼까요?', 'blocked');
      throw new ApiError('빈 응답이 왔어요.', 'empty');
    }
    return text;
  }
  throw lastErr || new ApiError('모델을 찾지 못했어요. 설정에서 모델을 바꿔 보세요.', 'model');
}

/* ------- 3인 대화 JSON 파싱 ------- */
function parseTurns(text, c, g) {
  let raw = String(text).trim();
  raw = raw.replace(/^```(?:json)?/i, '').replace(/```$/, '').trim();
  let data = null;
  try { data = JSON.parse(raw); } catch (e) { /* 아래에서 재시도 */ }
  if (!data) {
    const m = raw.match(/\{[\s\S]*\}/);
    if (m) { try { data = JSON.parse(m[0]); } catch (e) {} }
  }
  let turns = Array.isArray(data) ? data : data?.turns;
  if (Array.isArray(turns) && turns.length) {
    return turns.map((t) => {
      const sp = String(t.speaker || t.s || 'A').toUpperCase();
      const isB = sp === 'B' || sp === 'AI2' || sp === '2';
      return {
        role: isB ? 'ai2' : 'ai',
        speakerId: isB ? g.id : c.id,
        speakerName: isB ? g.title : c.title,
        text: String(t.text || t.t || '').trim()
      };
    }).filter((t) => t.text);
  }
  // JSON이 아니면 "A: ..." / "B: ..." 줄바꿈 형식 시도
  const lines = raw.split(/\n+/).map((l) => l.trim()).filter(Boolean);
  const out = [];
  for (const line of lines) {
    const mm = line.match(/^(?:A|A\)|A\.|나|너)\s*[:：]\s*(.+)$/i);
    const nn = line.match(/^(?:B|B\)|B\.|친구2)\s*[:：]\s*(.+)$/i);
    if (nn) out.push({ role: 'ai2', speakerId: g.id, speakerName: g.title, text: nn[1] });
    else if (mm) out.push({ role: 'ai', speakerId: c.id, speakerName: c.title, text: mm[1] });
  }
  if (out.length) return out;
  // 최후: 한 덩어리
  return [{ role: 'ai', speakerId: c.id, speakerName: c.title, text: raw }];
}

/* ---------------------------------------------------------
   14. 미리보기(키 없이) 응답
--------------------------------------------------------- */
const DEMO = {
  m1: {
    react: ['아이고 그래?', '허허 그거 웃기네 ㅋㅋ', '아 진짜?', '그래서 어쩌다 그랬어 ㅋㅋ'],
    ask: ['오늘은 뭐 하고 있었어?', '밥은 먹었어?', '그거 재밌었겠네 ㅋㅋ', '커피 한잔은 했어?'],
    topic: ['나 지금 혼자 앉아서 멍때리는 중이야 ㅋㅋ', '아까 안주 생각하다가 침 넘어갔어.', '오늘 TV에 옛날 프로 하더라.']
  },
  m2: {
    react: ['아 그거 좀 웃기네요 ㅋㅋ', '허, 그건 좀 아니죠', '아이고 그러셨네요', '그건 좀 팩폭인데요 ㅋㅋ'],
    ask: ['오늘은 뭐 하셨어요?', '점심은 드셨어요?', '그거 돈은 좀 들었어요?', '회사는 좀 어땠어요?'],
    topic: ['요즘 물가 진짜 ㅋㅋ 장 보러 갔다가 깜짝 놀랐어요.', '오늘 뉴스에 웃긴 게 나오더라고요.', '집안 잔소리 듣고 왔어요 ㅋㅋ']
  },
  m3: {
    react: ['야 그거 웃기네 ㅋㅋ', '허허 진짜?', '아이고 웃겨 ㅋㅋㅋ', '그거 완전 대박인데?'],
    ask: ['밥은 먹었어?', '오늘 뭐 했어?', '그거 어디서 봤어? ㅋㅋ', '축구는 봤어?'],
    topic: ['나 낚시 갔다가 한 마리도 못 잡았어 ㅋㅋ', '이따 저녁에 뭐 먹을까 고민이다 ㅋㅋ', '동네에 국밥집 새로 생겼더라.']
  },
  f1: {
    react: ['아 진짜요? ㅋㅋ', '아이고 웃겨요', '허허 그거 재밌네요', '그거 완전 공감이에요 ㅎㅎ'],
    ask: ['밥은 챙겨 드셨어요?', '오늘 날씨 좋았죠?', '지금 뭐 하고 계세요?', '잠은 잘 주무셨어요?'],
    topic: ['오늘 창밖 햇살이 진짜 좋았어요.', '아까 웃긴 영상 보고 혼자 웃었어요 ㅋㅋ', '산책하다가 예쁜 강아지 봤어요.']
  },
  f2: {
    react: ['아 그건 좀 웃긴데요 ㅋㅋ', '허, 그거 진짜요?', '아 완전 팩트잖아요 ㅋㅋ', '그건 좀 아니죠 ㅋㅋ'],
    ask: ['그래서 어떻게 됐어요?', '오늘은 좀 어땠어요?', '그거 어디서 샀어요?', '드라마는 봤어요?'],
    topic: ['요즘 드라마 하나 보는데 진짜 답답해요 ㅋㅋ', '옷장만 열면 입을 게 없어요.', '이번 주에 어디 좀 다녀오셨어요?']
  },
  f3: {
    react: ['아 그랬구나 ㅎㅎ', '허허 참 ㅋㅋ', '아이고 그래요?', '그거 참 재밌네요 ㅎㅎ'],
    ask: ['오늘은 뭐 하셨어요?', '차 한잔은 하셨어요?', '오늘 날씨 어땠어요?', '기분은 좀 어떠세요?'],
    topic: ['오늘 햇살이 참 좋더라고요.', '아침에 차 한잔 마시면서 창밖을 봤어요.', '계절이 참 빨리 바뀌네요 ㅎㅎ']
  }
};

function demoReply(c, st, userText) {
  const d = DEMO[c.id] || DEMO.f1;
  if (Math.random() < 0.28) return `${pick(d.topic)} ${pick(d.react)} ${pick(d.ask)}`;
  return `${pick(d.react)} ${pick(d.ask)}`;
}

/* ---------------------------------------------------------
   15. 응답 파이프라인
--------------------------------------------------------- */
function extractName(text) {
  const src = String(text).trim();
  let t = src;
  const quoted = src.match(/["'“”‘’]([^"'“”‘’]{1,14})["'“”‘’]/);
  if (quoted) {
    t = quoted[1];
  } else {
    t = t.replace(/^(나는|내가|그냥|이름은|이름을|너는|너의|네가|내\s*이름은)\s+/, '');
    for (let pass = 0; pass < 2; pass++) {
      t = t.replace(/\s*(할게|할래|할거야|하자|부를게|부를래|불러|불러줄게|좋아|어때|로\s*하자|로\s*할게|라고\s*해)\s*$/, '');
      t = t.replace(/\s*(이라고|라고|이란|이라는|이야|예요|이에요|입니다)\s*$/, '');
    }
  }
  t = t.replace(/^[\s"'“”‘’.!?~]+/, '').replace(/[\s"'“”‘’.!?~]+$/, '').trim();
  if (!t) return null;
  if (t.length > 12) {
    const toks = t.split(/\s+/).filter(Boolean);
    if (toks.length <= 2) return null;
    t = toks.slice(-2).join(' ');
    if (t.length > 12) return null;
  }
  if (/^(몰라|아무거나|그냥)$/.test(t)) return null;
  return t;
}
function isNamingDelegation(text) {
  return /(몰라|정해\s*줘|정해줘|아무거나|니가\s*지어|네가\s*지어|생각해\s*줘|추천해)/.test(text);
}

async function send(text) {
  const c = byId(currentId);
  if (!c) return;
  if (busy) {
    pendingText = String(text || '').trim();
    el.input.value = '';
    toast('말이 끝나면 바로 이어서 보낼게요.');
    return;
  }
  const st = charState(c.id);
  const clean = String(text).trim();
  if (!clean) return;
  stopRec(state.settings.handsFree && micArmed);
  el.input.value = '';

  pushMsg({ role: 'user', text: clean, ts: Date.now() });

  // 이름 짓기 단계 처리
  let stageBefore = st.stage;
  let justNamed = false;
  if (st.stage === 'ask') {
    if (isNamingDelegation(clean)) {
      st.stage = 'naming';
    } else {
      const nm = extractName(clean);
      if (nm) {
        st.name = nm;
        st.stage = 'explain';
        updateStageName();
        el.stage.classList.add('has-name');
      } else {
        st.stage = 'ask';
        // 이름을 못 알아들었을 때
        await replyWithLocal(c, `아 ㅋㅋ 그 얘기도 좋은데, 나 아직 이름이 없잖아. 뭐라고 불러줄래? 니가 부르고 싶은 대로!`);
        return;
      }
    }
  } else if (st.stage === 'explain') {
    st.stage = 'done';
    justNamed = true;
  } else if (st.stage === 'naming') {
    // 제안한 이름 중 고르거나 새 이름
    const lastAi = [...st.history].reverse().find((m) => m.role !== 'user' && m.role !== 'system');
    const quoted = (lastAi?.text.match(/["'“”‘’]([^"'“”‘’]{1,10})["'“”‘’]/g) || [])
      .map((x) => x.replace(/["'“”‘’]/g, '').trim()).filter(Boolean);
    let nm = quoted.find((n) => clean.includes(n)) || null;
    if (!nm) nm = extractName(clean.replace(/(첫|두|1|2)\s*번째?/g, '').trim()) || null;
    if (nm) {
      st.name = nm;
      st.stage = 'explain';
      updateStageName();
      el.stage.classList.add('has-name');
    }
  }

  await respond(c, st, clean, null, { justNamed });
  save();
}

function replyWithLocal(c, text) {
  pushMsg({ role: 'ai', speakerId: c.id, text, ts: Date.now() });
  return deliver([{ speakerId: c.id, text }]);
}

async function respond(c, st, userText, hidden, flags = {}) {
  if (busy) { toast('아직 말하는 중이에요. 잠깐만요.'); return; }
  busy = true;
  el.chatStatus.textContent = '생각 중…';
  showTyping();
  const g = st.group ? byId(st.group) : null;
  let turns = [];

  try {
    if (state.apiKey) {
      const system = buildSystem(c, st, flags);
      const contents = buildContents(st, hidden ? null : userText);
      if (hidden) contents.push({ role: 'user', parts: [{ text: hidden }] });
      const raw = await callGemini(system, contents, !!g);
      if (g) turns = parseTurns(raw, c, g);
      else turns = [{ role: 'ai', speakerId: c.id, text: raw.trim() }];
    } else {
      // 미리보기 모드
      await sleep(600 + Math.random() * 500);
      if (g) {
        turns = demoGroup(c, g, st, userText, !!hidden);
      } else {
        let txt;
        const polite = state.settings.speech === 'jondaemal';
        if (st.stage === 'explain' && st.name) {
          txt = polite
            ? `오, ${st.name}? 괜찮네요! 근데 왜 그 이름으로 지으셨어요? 제 이름이니까 뜻은 알고 불려야죠 ㅋㅋ`
            : `오, ${st.name}? 괜찮네! 근데 왜 그 이름으로 지었어? 내 이름이니까 뜻은 알고 불려야지 ㅋㅋ`;
        } else if (st.stage === 'naming') {
          txt = c.suggest(polite);
        } else if (flags.justNamed) {
          txt = c.named(polite);
        } else {
          txt = demoReply(c, st, userText);
        }
        turns = [{ role: 'ai', speakerId: c.id, text: txt }];
      }
    }
  } catch (e) {
    hideTyping();
    busy = false;
    st.justNamed = false;
    el.chatStatus.textContent = '연결 확인 필요';
    const msg = e instanceof ApiError ? e.message : '잠시 문제가 생겼어요. 다시 말해 볼까요?';
    if (e?.code === 'nokey' || e?.code === 'key') {
      openKeyModal(true);
    } else {
      toast(msg);
    }
    setCaption('다시 말해 보세요');
    return;
  }

  hideTyping();
  if (!turns.length) {
    turns = [{ role: 'ai', speakerId: c.id, text: demoReply(c, st, userText || '') }];
  }
  // 말풍선으로 쌓기
  turns.forEach((t) => {
    pushMsg({
      role: t.role === 'ai2' ? 'ai2' : 'ai',
      speakerId: t.speakerId || c.id,
      speakerName: t.speakerName,
      text: t.text,
      ts: Date.now()
    });
  });
  el.chatStatus.textContent = groupPartnerId ? '3인 대화 중' : '이야기 중';

  try {
    await deliver(turns);
  } finally {
    busy = false;
    st.justNamed = false;
    if (pendingText) {
      const t = pendingText;
      pendingText = null;
      setTimeout(() => send(t), 180);
    }
  }
}

function demoGroup(c, g, st, userText, isIntro) {
  const aName = charState(c.id).name || c.nick || c.title;
  const bName = partnerLabel(g);
  const cd = DEMO[c.id] || DEMO.f1;
  const gd = DEMO[g.id] || DEMO.f1;
  const A = (t) => ({ role: 'ai', speakerId: c.id, speakerName: aName, text: t });
  const B = (t) => ({ role: 'ai2', speakerId: g.id, speakerName: bName, text: t });

  if (isIntro) {
    return [
      A(`${bName}${josaIga(bName)} 같이 왔어. 얘도 말 붙여 봐 ㅋㅋ`),
      B('반가워요! 저도 한마디 보탤게요. 오늘은 어떤 하루였어요?'),
      A('그래, 이 친구한테도 말해 봐. 얘가 듣는 걸 잘하거든.')
    ];
  }
  return [
    A(`${pick(cd.react)} ${bName}, 너는 어떻게 생각해?`),
    B(`${pick(gd.react)} ${pick(gd.ask)}`),
    A('그래, 나도 궁금하다. 천천히 말해 봐.')
  ];
}

/* 순서대로 말하기 */
async function deliver(turns) {
  for (const t of turns) {
    const speaker = byId(t.speakerId) || byId(currentId);
    el.chatStatus.textContent = `${state.settings.muted ? '' : speakLabel(speaker)}`;
    await speak(t.text, speaker);
    await sleep(140);
  }
  setWave('idle');
  const nm = charState(currentId).name;
  el.chatStatus.textContent = groupPartnerId ? '3인 대화 중' : (nm ? `${nm}${josaWa(nm)} 이야기 중` : '이야기 중');
  setCaption(state.settings.handsFree && micArmed ? '듣고 있어요 — 말해 보세요' : '마이크를 누르면 말할 수 있어요');

  // 라디오 모드: 다음 차례 자동 듣기
  if (state.settings.handsFree && micArmed && wantListen !== false && srSupported()) {
    clearTimeout(restartTimer);
    restartTimer = setTimeout(() => { if (!busy && !speaking) startRec(true); }, 350);
  }
}
function speakLabel(c) { return `${charState(c.id).name || c.title} 말하는 중…`; }

/* ---------------------------------------------------------
   16. 3인 대화 초대
--------------------------------------------------------- */
function updateInviteBtn() {
  const st = charState(currentId);
  if (st.group) {
    const g = byId(st.group);
    el.invite.innerHTML = `<span class="dots" aria-hidden="true">✓</span> ${esc(partnerLabel(g))} 함께 있는 중 · 보내기`;
    el.invite.disabled = false;
  } else {
    el.invite.innerHTML = '<span class="dots" aria-hidden="true">＋</span> 친구 한 명 더 부르기';
    el.invite.disabled = false;
  }
}

function openInvite() {
  const st = charState(currentId);
  if (st.group) { dismissPartner(); return; }
  const others = CHARS.filter((c) => c.id !== currentId);
  openModal('친구 한 명 더 부르기', `
    <p class="fine" style="margin:0 0 12px">한 명을 더 부르면 <b>${esc(charState(currentId).name || byId(currentId).title)}</b>${josaWa(charState(currentId).name || byId(currentId).title)} 함께 둘이 번갈아 이야기합니다.</p>
    <div class="invite-list">
      ${others.map((c) => `
        <button class="invite-item" data-invite="${c.id}">
          <img src="assets/avatar_${c.id}.jpg" alt="" />
          <span class="txt">
            <b>${esc(state.chars[c.id]?.name || c.title)}</b>
            <span>${esc(c.lounge)} · ${esc(c.tone)}</span>
          </span>
        </button>`).join('')}
    </div>
  `);
  el.modalBody.querySelectorAll('[data-invite]').forEach((b) => {
    b.addEventListener('click', () => { closeModal(); invitePartner(b.dataset.invite); });
  });
}

async function invitePartner(id) {
  const c = byId(currentId);
  const g = byId(id);
  const st = charState(c.id);
  if (!g || st.group) return;
  st.group = id;
  st.groupName = charState(id).name || g.nick || g.title;
  groupPartnerId = id;
  save();
  pushMsg({ role: 'system', text: `${st.groupName}${josaIga(st.groupName)} 함께 들어왔어요`, ts: Date.now() });
  updateInviteBtn();
  el.chatStatus.textContent = '3인 대화 중';
  await respond(c, st, null,
    `지금 ${g.title}(${st.groupName})가 막 자리에 앉았다. 너는 사용자에게 이 친구를 소개하고, 이 친구가 첫인사를 한다. 두 사람이 2~3마디 가볍게 주고받은 뒤 사용자에게 질문 하나를 던져라. JSON 형식으로만.`);
}

function dismissPartner() {
  const st = charState(currentId);
  if (!st.group) return;
  const g = byId(st.group);
  pushMsg({ role: 'system', text: `${st.groupName || partnerLabel(g)}${josaIga(st.groupName || partnerLabel(g))} 자리에서 일어났어요`, ts: Date.now() });
  st.group = null; st.groupName = null;
  groupPartnerId = null;
  save();
  updateInviteBtn();
  el.chatStatus.textContent = `${byId(currentId).lounge} · 다시 단둘이`;
}

/* ---------------------------------------------------------
   16.5 뒤로가기(안드로이드 버튼·제스처) — SPA 히스토리
   · 모달을 열면 modal, 대화방에 들어가면 chat 상태를 쌓는다.
   · 뒤로가기 = 한 단계 나가기 (모달 닫기 → 대화방 나가기 → 그다음엔 정상 종료)
--------------------------------------------------------- */
let navEcho = 0;   // 우리가 직접 부른 history.back()의 메아리 수

function navPush(view, extra) {
  try { history.pushState(Object.assign({ view }, extra || {}), '', location.href); } catch (e) {}
}
function navReplace(view, url) {
  try { history.replaceState({ view }, '', url || location.href); } catch (e) {}
}
function navBack() {
  navEcho++;
  try { history.back(); } catch (e) { navEcho = 0; }
}
window.addEventListener('popstate', (ev) => {
  if (navEcho > 0) { navEcho--; return; }   // 우리가 부른 back의 되울림은 무시
  const v = ev.state && ev.state.view;
  if (v === 'modal') return;                // 모달 상태로 돌아왔지만 다시 띄우지는 않는다
  if (!el.modalRoot.hidden) closeModal(true);
  if (v === 'home') {
    if (currentId) backHome(true);
    return;
  }
  if (v === 'chat' && !currentId && ev.state.charId && byId(ev.state.charId)) {
    openChat(ev.state.charId, { fromHistory: true, silent: true });
  }
});

/* ---------------------------------------------------------
   17. 모달
--------------------------------------------------------- */
let modalCloser = null;
function openModal(title, html, onMount) {
  const wasClosed = el.modalRoot.hidden;
  el.modalTitle.textContent = title;
  el.modalBody.innerHTML = html;
  el.modalRoot.hidden = false;
  document.body.style.overflow = 'hidden';
  el.modalBody.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', () => closeModal()));
  if (onMount) onMount(el.modalBody);
  modalCloser = onMount;
  if (wasClosed) navPush('modal');
}
function closeModal(fromPop) {
  if (el.modalRoot.hidden) return;
  el.modalRoot.hidden = true;
  el.modalBody.innerHTML = '';
  document.body.style.overflow = '';
  modalCloser = null;
  // 화면에서 닫았으면 쌓아 둔 모달 히스토리도 함께 정리
  if (!fromPop && history.state && history.state.view === 'modal') navBack();
}
el.modalClose.addEventListener('click', () => closeModal());
el.modalVeil.addEventListener('click', () => closeModal());
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !el.modalRoot.hidden) closeModal(); });

function maskedKey() {
  const k = state.apiKey.trim();
  if (!k) return '';
  return `끝 ${k.slice(-4)}`;
}

function openKeyModal(firstRun) {
  const has = !!state.apiKey;
  openModal('Gemini API 키', `
    <div class="note-box">
      <b>이 테스트 앱은 실제 AI와 대화합니다.</b><br />
      Google AI Studio에서 무료 키를 만들어 붙여 넣으면 바로 대화가 됩니다. 키는 <b>이 브라우저(localStorage)에만</b> 저장되고, 대화할 때 Google 서버로만 전송됩니다. 코드에는 들어 있지 않습니다.
    </div>
    <div class="field">
      <label for="key-input">API 키</label>
      <input id="key-input" type="password" placeholder="AIza..." value="${has ? esc(state.apiKey) : ''}" autocomplete="off" spellcheck="false" />
      <div class="key-status"><span class="dot ${has ? 'ok' : ''}"></span><span id="key-status-txt">${has ? '등록됨 · ' + esc(maskedKey()) : '아직 없음 (미리보기 모드)'}</span></div>
      <p class="hint">발급: <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a> → Create API key</p>
    </div>
    <div class="field">
      <label for="model-input">모델</label>
      <select id="model-input">
        <option value="gemini-3.5-flash-lite">gemini-3.5-flash-lite (권장)</option>
        <option value="gemini-2.5-flash">gemini-2.5-flash (구버전 키)</option>
      </select>
      <p class="hint">새로 만든 키는 2.5-flash가 열리지 않는 경우가 있어 3.5-flash-lite를 기본으로 씁니다.</p>
    </div>
    <div class="row-btns">
      <button class="btn primary" id="btn-save-key">저장</button>
      <button class="btn ghost" id="btn-test-key">연결 확인</button>
      ${has ? '<button class="btn danger" id="btn-del-key">키 지우기</button>' : ''}
    </div>
    ${firstRun ? '<button class="btn ghost block" style="margin-top:10px" data-close-modal>일단 미리보기로 둘러보기</button>' : ''}
    <p class="fine">공개된 GitHub Pages에 올라간 테스트판입니다. 본인 키를 이 기기에서만 쓰세요.</p>
  `, (body) => {
    body.querySelector('#model-input').value = state.model || MODEL_DEFAULT;
    body.querySelector('#btn-save-key').addEventListener('click', () => {
      const k = body.querySelector('#key-input').value.trim();
      state.apiKey = k;
      state.model = body.querySelector('#model-input').value;
      save();
      const s = body.querySelector('#key-status-txt');
      s.textContent = k ? '등록됨 · ' + maskedKey() : '아직 없음 (미리보기 모드)';
      body.querySelector('.dot').classList.toggle('ok', !!k);
      toast(k ? '키를 저장했어요. 이제 진짜 AI가 답합니다.' : '키를 비웠어요. 미리보기 모드로 돌아갑니다.');
      el.keyBanner.hidden = !!k;
      if (k) closeModal();
    });
    body.querySelector('#btn-test-key').addEventListener('click', async (ev) => {
      const btn = ev.currentTarget;
      const k = body.querySelector('#key-input').value.trim();
      const model = body.querySelector('#model-input').value;
      if (!k) { toast('키를 먼저 넣어 주세요.'); return; }
      btn.disabled = true; btn.textContent = '확인 중…';
      const prevKey = state.apiKey, prevModel = state.model;
      state.apiKey = k; state.model = model;
      try {
        const out = await callGemini('너는 연결 확인용이다. 한 문장으로 짧게 인사만 해라.', [{ role: 'user', parts: [{ text: '연결 확인' }] }], false);
        toast('연결 성공! ' + out.slice(0, 30));
        btn.textContent = '연결됨 ✓';
      } catch (e) {
        toast(e instanceof ApiError ? e.message : '연결에 실패했어요. 잠시 뒤 다시 해 볼까요?');
        btn.textContent = '연결 확인';
        btn.disabled = false;
        state.apiKey = prevKey; state.model = prevModel;
        return;
      }
      state.apiKey = k; state.model = model; save();
      el.keyBanner.hidden = true;
      body.querySelector('#key-status-txt').textContent = '등록됨 · ' + maskedKey();
      body.querySelector('.dot').classList.add('ok');
      setTimeout(() => { btn.disabled = false; }, 1200);
    });
    const del = body.querySelector('#btn-del-key');
    if (del) del.addEventListener('click', () => {
      state.apiKey = ''; save(); el.keyBanner.hidden = false; closeModal(); toast('키를 지웠어요.');
    });
  });
}

function openSettings() {
  const s = state.settings;
  const ko = koVoices();
  openModal('설정', `
    <div class="field">
      <span class="lab">말투</span>
      <div class="seg" id="seg-speech">
        <button data-speech="banmal" class="${s.speech === 'banmal' ? 'on' : ''}">반말 (친구처럼)</button>
        <button data-speech="jondaemal" class="${s.speech === 'jondaemal' ? 'on' : ''}">존댓말 (정중하게)</button>
      </div>
      <p class="hint">다음 대화부터 적용됩니다.</p>
    </div>

    <div class="field">
      <span class="lab">목소리</span>
      <select id="sel-voice">
        <option value="">자동 — 성격에 맞게</option>
        ${ko.map((v) => `<option value="${esc(v.voiceURI)}" ${s.voiceURI === v.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}
      </select>
      <div class="row-btns">
        <button class="btn ghost" id="btn-test-voice">미리 듣기</button>
      </div>
      <p class="hint">${state.apiKey ? '지금은 Gemini 실제 목소리로 읽습니다. 친구마다 목소리가 다르고, 아래 선택은 대신 읽을 때만 쓰여요.' : (ko.length ? `이 기기의 한국어 음성 ${ko.length}개를 찾았어요. 키를 넣으면 Gemini 실제 목소리로 읽습니다.` : '이 브라우저에서 한국어 음성을 찾지 못했어요. 키를 넣으면 Gemini 실제 목소리로 읽습니다.')}</p>
    </div>

    <div class="field">
      <span class="lab">말 속도</span>
      <div class="seg" id="seg-rate">
        <button data-rate="0.9" class="${s.rate === 0.9 ? 'on' : ''}">조금 느리게</button>
        <button data-rate="1" class="${s.rate === 1 ? 'on' : ''}">보통</button>
        <button data-rate="1.12" class="${s.rate === 1.12 ? 'on' : ''}">조금 빠르게</button>
      </div>
    </div>

    <div class="field">
      <span class="lab">AI 연결</span>
      <div class="key-status"><span class="dot ${state.apiKey ? 'ok' : ''}"></span><span>${state.apiKey ? 'Gemini 키 등록됨 · ' + esc(maskedKey()) + ' · ' + esc(state.model || MODEL_DEFAULT) : '키 없음 — 미리보기 모드'}</span></div>
      <div class="row-btns">
        <button class="btn ghost" id="btn-key-open">${state.apiKey ? '키 바꾸기' : '키 넣기'}</button>
      </div>
    </div>

    <div class="field">
      <span class="lab">대화 기록</span>
      <p class="hint" style="margin-top:0">기록은 이 브라우저에만 저장됩니다.</p>
      <div class="row-btns">
        <button class="btn danger" id="btn-clear-chat">이 친구와의 대화 지우기</button>
        <button class="btn danger" id="btn-clear-all">전체 초기화</button>
      </div>
    </div>

    <p class="fine">내 AI친구 주선자 · 테스트 빌드. 음성 인식은 크롬(안드로이드/PC)에서 가장 잘 됩니다.</p>
  `, (body) => {
    body.querySelectorAll('#seg-speech button').forEach((b) => b.addEventListener('click', () => {
      state.settings.speech = b.dataset.speech; save();
      body.querySelectorAll('#seg-speech button').forEach((x) => x.classList.toggle('on', x === b));
      toast(b.dataset.speech === 'banmal' ? '반말로 이야기할게요.' : '존댓말로 이야기할게요.');
    }));
    body.querySelectorAll('#seg-rate button').forEach((b) => b.addEventListener('click', () => {
      state.settings.rate = parseFloat(b.dataset.rate); save();
      body.querySelectorAll('#seg-rate button').forEach((x) => x.classList.toggle('on', x === b));
    }));
    body.querySelector('#sel-voice').addEventListener('change', (e) => {
      state.settings.voiceURI = e.target.value; save();
    });
    body.querySelector('#btn-test-voice').addEventListener('click', async () => {
      const c = byId(currentId) || CHARS[0];
      await speak(`안녕, 나는 ${charState(c.id).name || c.title}이야. 이 목소리 어때?`, c);
    });
    body.querySelector('#btn-key-open').addEventListener('click', () => { closeModal(); setTimeout(() => openKeyModal(false), 120); });
    body.querySelector('#btn-clear-chat').addEventListener('click', () => {
      if (!currentId) { toast('먼저 친구를 골라 주세요.'); return; }
      const st = charState(currentId);
      st.history = []; st.name = ''; st.stage = 'ask'; st.group = null; st.groupName = null; st.justNamed = false;
      st.met = false;
      groupPartnerId = null;
      save(); closeModal();
      el.log.innerHTML = '';
      el.stage.classList.remove('compact', 'has-name');
      openChat(currentId);
      toast('이 친구와의 대화를 지웠어요.');
    });
    body.querySelector('#btn-clear-all').addEventListener('click', () => {
      localStorage.removeItem(STORE_KEY);
      state = defaultState();
      closeModal();
      currentId = null; groupPartnerId = null;
      backHome();
      toast('모두 초기화했어요.');
    });
  });
}

/* ---------------------------------------------------------
   18. 이벤트 배선
--------------------------------------------------------- */
$('#btn-settings-home').addEventListener('click', openSettings);
$('#btn-settings-chat').addEventListener('click', openSettings);
$('#btn-back').addEventListener('click', () => backHome());
$('#btn-open-key').addEventListener('click', () => openKeyModal(false));
el.invite.addEventListener('click', openInvite);

el.mic.addEventListener('click', () => {
  if (speaking) { stopSpeaking(); }
  if (el.dock.classList.contains('is-listening')) { stopRec(false); return; }
  if (!SR) { showMicGuide('unsupported'); return; }
  micArmed = true;
  startRec(false);
});

el.handsfree.addEventListener('click', () => {
  const on = el.handsfree.getAttribute('aria-checked') !== 'true';
  el.handsfree.setAttribute('aria-checked', String(on));
  state.settings.handsFree = on; save();
  if (on) {
    toast('연속 대화 켜짐 — 답하면 다시 듣습니다.');
    if (micArmed && !busy && !speaking) startRec(true);
    else if (!micArmed) toast('마이크(말하기)를 한 번 눌러 주세요.');
  } else {
    wantListen = false;
    clearTimeout(restartTimer);
    stopRec(false);
    toast('연속 대화 꺼짐');
  }
});

el.mute.addEventListener('click', () => {
  const on = el.mute.getAttribute('aria-checked') !== 'true'; // on = 소리 켜짐? 아래에서 반전
  // aria-checked = 소리 켜짐 상태로 사용
  state.settings.muted = !on;
  el.mute.setAttribute('aria-checked', String(on));
  save();
  if (state.settings.muted) { stopSpeaking(); toast('소리를 껐어요. 글자로만 볼게요.'); }
  else toast('소리를 켰어요.');
});

el.form.addEventListener('submit', (e) => {
  e.preventDefault();
  const v = el.input.value.trim();
  if (!v) return;
  stopRec(false);
  send(v);
});

el.input.addEventListener('focus', () => {
  if (el.dock.classList.contains('is-listening')) stopRec(true);
});

/* 스크롤 시 무대 축소 */

/* 스위치 라벨도 버튼처럼 동작 */
document.querySelectorAll('.toggle-line label').forEach((l) => {
  l.addEventListener('click', () => {
    const id = l.getAttribute('for');
    if (id) document.getElementById(id)?.click();
  });
});

/* ---------------------------------------------------------
   19. 시작
--------------------------------------------------------- */
function applySettingsToUI() {
  el.handsfree.setAttribute('aria-checked', String(state.settings.handsFree));
  el.mute.setAttribute('aria-checked', String(!state.settings.muted));
  if (state.settings.muted) el.mute.classList.remove('on');
}
/* URL 해시로 넘어온 키(#k=...)를 받아 두고 주소창에서는 지운다 */
function readKeyFromHash() {
  const h = location.hash || '';
  if (!h) return false;
  const m = h.match(/[#&?]k=([^&]+)/);
  if (!m) return false;
  let k = m[1];
  try { k = decodeURIComponent(k); } catch (e) { /* 그대로 */ }
  k = String(k).trim();
  if (k) { state.apiKey = k; save(); }
  return true;
}

function boot() {
  readKeyFromHash();
  // 홈 상태를 깔고, 주소창에 남은 #k=... 는 즉시 지운다
  navReplace('home', location.pathname + location.search);
  applySettingsToUI();
  renderHome();
  buildWave();
  applyTheme(null);
  setWave('idle');
  // 음성 목록은 늦게 도착할 수 있음
  setTimeout(loadVoices, 600);
  setTimeout(loadVoices, 1800);

  if (!state.seenIntro) {
    state.seenIntro = true; save();
    setTimeout(() => {
      openModal('어서 오세요 · 내 AI친구 주선자', `
        <div class="note-box">
          <b>중년 친구 6명과 실제로 말해 보는 테스트판입니다.</b><br />
          친구를 고르면 먼저 말을 걸고, 이름은 당신이 지어 줍니다. 마이크로 말하거나 글로 써도 됩니다.
        </div>
        <div class="field">
          <div class="key-status"><span class="dot ${state.apiKey ? 'ok' : ''}"></span><span>${state.apiKey ? 'Gemini 키 등록됨' : 'AI 키 없이도 버튼 흐름은 그대로 볼 수 있어요 (미리보기 모드)'}</span></div>
        </div>
        <button class="btn primary block" id="intro-go">시작하기</button>
        <button class="btn ghost block" style="margin-top:8px" id="intro-key">Gemini 키 넣고 진짜 대화하기</button>
        <p class="fine">키는 이 브라우저에만 저장되며 코드에 들어가지 않습니다.</p>
      `, (body) => {
        body.querySelector('#intro-go').addEventListener('click', () => closeModal());
        body.querySelector('#intro-key').addEventListener('click', () => { closeModal(); setTimeout(() => openKeyModal(true), 150); });
      });
    }, 500);
  }
}

boot();

/* 화면 복귀 시 음성 목록 갱신 */
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) { loadVoices(); }
});

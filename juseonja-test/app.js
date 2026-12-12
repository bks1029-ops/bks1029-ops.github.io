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
    face: { full: 19, compact: 18 },   // 얼굴 위치(object-position %) — 눈·코·입·턱이 잘리지 않게 친구마다 따로
    nick: '형님',
    title: '백발 꽃중년', lounge: '위스키 바', gender: 'male',
    tone: '저음 중후 · 넉살 좋은 형님',
    desc: '한가한 게 낙인 위스키 바 단골. 농담 한 번 던지고 안주 얘기로 넘어갑니다.',
    voice: { pitch: 0.9, rate: 0.94 },
    ttsVoice: 'Charon',
    voiceCandidates: ['Charon', 'Algenib', 'Umbriel'],
    voiceDirection: '50대 후반 한국 남성의 낮고 여유 있는 목소리로, 위스키 바에서 옆자리 친구에게 말하듯 느긋하고 넉살 좋게, 가끔 허허 웃으며 말해 줘.',
    tic: ['허허, 그거 참', '아이고 그래?', '내가 옛날에 말이야'],
    persona: '50대 후반, 백발이 멋진 위스키 바 단골. 한가하게 앉아 있는 걸 좋아하고 농담이 많다. 자기 얘기 늘어놓는 것도 좋아하지만 남 얘기에도 "아이고 그래?" 하고 잘 받아 준다. 허세 없이 넉살 좋은 형님.',
    topics: '오늘 마신 커피, 안주 땡기는 날, 옛날 TV 프로, 동네 소문, 자기 허세 담긴 옛날 얘기',
    opener: (p) => p
      ? '어, 오셨어요? 혼자 심심해서 멍때리고 있었는데 잘 오셨네요 ㅋㅋ 근데 저 아직 이름이 없어요. 하나 지어 주실래요?'
      : '어, 왔어? 나 혼자 심심해서 멍때리고 있었는데 잘 왔다 ㅋㅋ 근데 나 아직 이름이 없네? 이름 하나 지어줄래?',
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
    face: { full: 14, compact: 15 },
    nick: '단정한 친구',
    title: '단정한 40대 후반', lounge: '네이비 라운지', gender: 'male',
    tone: '차분한데 은근 웃김 · 팩폭 담당',
    desc: '반듯한 말투로 은근 웃긴 소리. 돈 아끼는 팁이랑 집안 잔소리를 재밌게 풉니다.',
    voice: { pitch: 0.96, rate: 1.0 },
    ttsVoice: 'Orus',
    voiceCandidates: ['Orus', 'Alnilam', 'Schedar'],
    voiceDirection: '40대 후반 한국 남성의 단정하고 차분한 목소리로, 또렷하지만 딱딱하지 않게, 은근히 웃기게 말해 줘.',
    tic: ['허, 그건 좀 아니죠', '내가 볼 땐 말이에요', '아 그거 좀 웃기네요'],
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
    face: { full: 6, compact: 10 },
    nick: '동네 형',
    title: '듬직한 50대 초반', lounge: '우드 카페', gender: 'male',
    tone: '호탕하고 털털 · 웃음 담당',
    desc: '툭툭 던지는 입담. 커피 한잔 놓고 밥·축구 얘기로 웃다 보면 시간이 훅 갑니다.',
    voice: { pitch: 0.95, rate: 1.05 },
    ttsVoice: 'Fenrir',
    voiceCandidates: ['Fenrir', 'Iapetus', 'Rasalgethi'],
    voiceDirection: '50대 초반 한국 남성의 호탕하고 털털한 목소리로, 동네 형처럼 크고 시원하게 웃으며 말해 줘.',
    tic: ['야, 그거 웃기네', '허허, 진짜?', '아이고 내가 웃어서'],
    persona: '50대 초반의 털털한 동네 형. 목소리 크고 웃음이 잦다. 사소한 것도 재밌게 만든다. 밥집, 축구 중계, 낚시, 자식 자랑을 좋아하고, 사용자를 "야", "너" 하며 편하게 부른다("니가"는 쓰지 않는다). 위로할 때도 웃으면서 한다.',
    topics: '오늘 먹은 밥, 축구 중계, 낚시, 자식 자랑, 동네에서 겪은 황당한 일',
    opener: (p) => p
      ? '오, 오셨어요! 이리 앉으세요 ㅋㅋ 저 커피 마시면서 심심해 죽겠는데 잘 오셨어요. 근데 저 아직 이름이 없어요. 하나 지어 주실래요?'
      : '오 왔어! 이리 앉아 ㅋㅋ 나 커피 마시면서 심심해 죽겠는데 잘 왔다. 근데 나 아직 이름이 없어. 이름 하나 지어줄래?',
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
    face: { full: 6, compact: 10 },
    nick: '카페 친구',
    title: '따뜻한 카페 친구', lounge: '크림 카페', gender: 'female',
    tone: '밝고 다정 · 리액션 부자',
    desc: '밥은 먹었는지 먼저 묻고, 웃긴 얘기에 같이 크게 웃어 줍니다.',
    voice: { pitch: 1.06, rate: 0.98 },
    ttsVoice: 'Sulafat',
    voiceCandidates: ['Sulafat', 'Aoede', 'Callirrhoe'],
    voiceDirection: '40대 중반 한국 여성의 밝고 다정한 목소리로, 리액션 크게, 같이 웃어 주듯 말해 줘.',
    tic: ['아이고, 밥은 챙겨 먹었어요?', '아 진짜요?', '어머, 그거 재밌네요'],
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
    face: { full: 15, compact: 16 },
    nick: '와인 친구',
    title: '세련된 40대 후반', lounge: '와인 라운지', gender: 'female',
    tone: '또렷하고 재치 · 살짝 놀리는 맛',
    desc: '받아치는 맛이 있는 친구. 드라마·옷·여행 얘기로 티키타카가 이어집니다.',
    voice: { pitch: 1.03, rate: 1.04 },
    ttsVoice: 'Kore',
    voiceCandidates: ['Kore', 'Pulcherrima', 'Zephyr'],
    voiceDirection: '40대 후반 한국 여성의 또렷하고 재치 있는 목소리로, 살짝 놀리듯 경쾌하게 말해 줘.',
    tic: ['아, 센스 있는데요?', '허, 그건 좀 아니죠', '그건 진짜 팩트예요'],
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
    face: { full: 16, compact: 17 },
    nick: '찻집 친구',
    title: '온화한 50대 초반', lounge: '햇살 찻집', gender: 'female',
    tone: '느긋하고 포근 · 잘 받아 주는 친구',
    desc: '차 한잔 놓고 천천히 맞장구. 계절 얘기, 산책 얘기로 마음이 느슨해집니다.',
    voice: { pitch: 1.0, rate: 0.92 },
    ttsVoice: 'Gacrux',
    voiceCandidates: ['Gacrux', 'Vindemiatrix', 'Despina'],
    voiceDirection: '50대 초반 한국 여성의 느긋하고 포근한 목소리로, 차 한잔 놓고 천천히 맞장구치듯 말해 줘.',
    tic: ['그랬구나, 천천히 얘기해 봐요', '아이고, 참', '햇살이 참 좋네요'],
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
const STATE_VERSION = 2;
const defaultState = () => ({
  v: STATE_VERSION,
  apiKey: '',
  model: MODEL_DEFAULT,
  seenIntro: false,
  // 기본은 존댓말로 시작하고, 대화가 익으면 친구가 "편하게 말 놓을까?" 하고 묻는다.
  // 설정에서 처음부터 반말로 바꿀 수 있다. 소리는 기본 켜짐(muted: false).
  settings: { speech: 'jondaemal', muted: false, rate: 1, voiceURI: '', handsFree: true, ttsDirection: true, soundWarnOff: false },
  chars: {}
});

let state = load();
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const s = JSON.parse(raw);
    const d = defaultState();
    const merged = {
      ...d, ...s,
      settings: { ...d.settings, ...(s.settings || {}) },
      chars: s.chars || {}
    };
    // 예전 버전은 기본값이 반말이었다. 저장된 값이 그 기본값이면 존댓말 시작으로 한 번 옮긴다.
    if ((s.v || 1) < 2) {
      merged.settings.speech = 'jondaemal';
      merged.v = STATE_VERSION;
    }
    // 소리 기본값은 언제나 켜짐이다.
    if (typeof merged.settings.muted !== 'boolean') merged.settings.muted = false;
    return merged;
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
  c.turns = c.turns || 0;          // 사용자가 말을 건 횟수
  c.speech = c.speech || null;     // 이 친구만의 말투(null이면 설정을 따른다)
  c.speechAsked = !!c.speechAsked; // "편하게 말 놓을까?"를 이미 물어봤는지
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
/* opts.action = { label, onClick } 이면 토스트에 버튼이 붙는다(예: '다시 보지 않기'). */
function toast(msg, opts) {
  const act = opts && opts.action;
  el.toast.innerHTML = `<span>${esc(msg)}</span>` + (act ? `<button class="toast-act" type="button">${esc(act.label)}</button>` : '');
  el.toast.classList.toggle('has-act', !!act);
  el.toast.style.pointerEvents = act ? 'auto' : 'none';
  if (act) {
    const b = el.toast.querySelector('.toast-act');
    if (b) b.addEventListener('click', () => {
      el.toast.classList.remove('show');
      clearTimeout(toastTimer);
      try { act.onClick && act.onClick(); } catch (e) { /* 무시 */ }
    });
  }
  el.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove('show'), act ? 6000 : 2600);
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

/* 읽기 전처리: 화면에 보이는 글자를 소리로 읽었을 때 자연스럽게 만든다.
   · ㅋㅋ/ㅎㅎ → "크크/하하"로 바꿔 읽으면 글자를 읽는 소리가 되어 어색하다. 짧은 쉼으로 바꾼다.
   · 이모지·마크다운·괄호 지문은 읽지 않는다. */
function speechText(t) {
  return String(t)
    .replace(/[\u{1F300}-\u{1FAFF}\u{1F000}-\u{1F2FF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
    .replace(/[*_`#>~|]/g, '')
    .replace(/\([^)]{0,30}\)/g, '')      // 괄호 지문은 읽지 않음
    .replace(/[ㅋㅎ]{2,}/g, ', ')          // 웃음 글자는 읽지 않고 쉼으로
    .replace(/[.．]{2,}|…+/g, ', ')       // 말줄임은 짧은 쉼으로
    .replace(/\s+,/g, ',')
    .replace(/(,\s*){2,}/g, ', ')
    .replace(/\s{2,}/g, ' ')
    .replace(/^[,\s]+|[,\s]+$/g, '')
    .trim();
}

/* --- 공용 Audio 엘리먼트: 모바일 자동재생 차단 회피 ---
   안드로이드 크롬은 사용자가 한 번 화면을 건드리기 전에는 소리를 막는다.
   그래서 (1) 첫 터치에서 무음 WAV로 엘리먼트를 깨우고, (2) AudioContext도 같이 resume하고,
   (3) 깨우기가 실패하면 포기하지 않고 다음 터치에 다시 시도하며,
   (4) 그래도 막히면 조용히 지나가지 않고 "소리 허용" 안내를 띄운다. */
// 아주 짧은 무음 WAV(44바이트 헤더 + 0바이트 데이터)
const SILENT_WAV = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAgD4AAAB9AAACABAAZGF0YQAAAAA=';
let audioEl = null;
let audioReady = false;    // 실제로 재생에 성공한 뒤에만 true
let audioStamp = 0;
let audioCtx = null;
let ttsFinish = null;      // 진행 중인 TTS 재생을 끝내는 함수
let speechFinish = null;   // 진행 중인 기기 음성을 끝내는 함수
let ttsAbort = null;       // 진행 중인 TTS 요청
let ttsFails = 0;          // 연속 실패 횟수
let ttsBlockedUntil = 0;   // 실패가 이어지면 잠시 기기 음성으로
let lastTtsError = '';       // 마지막 TTS 실패 이유(설정 화면에 보여 준다)
let lastPlayError = '';      // 마지막 재생 실패 이유
let ttsQuotaUntil = 0;       // 429(무료 한도)를 받은 뒤에는 잠시 TTS 요청을 아예 쉰다
const TTS_QUOTA_COOLDOWN = 60 * 1000;
let soundGuideShown = false;
let soundWarnShown = false;   // '소리가 나오지 않았어요' 안내를 이번 세션에 이미 보여 줬는지
let ttsFallbackNotified = false; // '기기 음성으로 대신할게요' 안내도 한 번만
let pendingSoundRetry = null; // 소리 허용 뒤 다시 들려줄 대사
const ttsCache = new Map(); // 같은 문장은 다시 받지 않는다 (최대 40개)
const ttsNoDirection = new Set(); // 지시문까지 읽어 버린 목소리는 대사만 보낸다

function getAudio() {
  if (!audioEl) {
    audioEl = new Audio();
    audioEl.preload = 'auto';
    audioEl.setAttribute('playsinline', '');
  }
  return audioEl;
}
function getAudioCtx() {
  if (audioCtx) return audioCtx;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  try { audioCtx = new Ctx(); } catch (e) { audioCtx = null; }
  return audioCtx;
}
function unlockAudio(force) {
  if (audioReady && !force) return;
  // 1) Web Audio: 제스처 안에서 resume
  const ctx = getAudioCtx();
  if (ctx && ctx.state !== 'running') {
    try { const p = ctx.resume(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* 무시 */ }
  }
  // 2) 미디어 엘리먼트: 무음 WAV를 실제로 재생해 권한을 얻는다
  const stamp = ++audioStamp;
  try {
    const a = getAudio();
    a.muted = false;
    a.volume = 1;
    a.src = SILENT_WAV;
    const p = a.play();
    if (p && p.then) {
      p.then(() => {
        audioReady = true;
        lastPlayError = '';
        setTimeout(() => {
          if (stamp !== audioStamp) return;   // 그 사이 실제 재생이 시작됐으면 건드리지 않는다
          try { a.pause(); a.currentTime = 0; } catch (e) {}
        }, 160);
      }).catch((e) => { lastPlayError = (e && e.name) || 'play-blocked'; });
    }
  } catch (e) { lastPlayError = 'play-blocked'; }
}
['pointerdown', 'touchstart', 'keydown', 'click'].forEach((ev) => {
  document.addEventListener(ev, () => unlockAudio(false), { passive: true });
});

/* 소리가 막혔을 때: 조용히 넘어가지 않고 한 번만 안내한다 */
function showSoundGuide(retryText, retryChar) {
  pendingSoundRetry = retryText ? { text: retryText, c: retryChar || null } : null;
  // 같은 안내는 세션에 한 번만. 두 번째부터는 조용히 기기 음성으로 넘어간다(반복 노출 방지).
  if (soundGuideShown) return;
  soundGuideShown = true;
  openModal('소리를 켜 주세요', `
    <div class="note-box warn">
      휴대폰 브라우저가 <b>소리 자동 재생을 막았어요.</b> 대화는 그대로 이어지고, 아래 버튼을 한 번 누르면 목소리가 나옵니다.
    </div>
    <button class="btn primary block" id="btn-sound-allow">소리 켜기</button>
    <p class="fine">버튼을 누른 뒤에는 이 화면에서 소리가 계속 납니다. 무음 모드가 아니라면 다시 안 물어봐요.</p>
  `, (body) => {
    body.querySelector('#btn-sound-allow').addEventListener('click', () => {
      unlockAudio(true);
      closeModal();
      toast('소리를 켰어요.');
      const p = pendingSoundRetry;
      pendingSoundRetry = null;
      if (p && p.text) setTimeout(() => speak(p.text, p.c), 120);
    });
  });
}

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

/* Gemini TTS: 대사만 보내면 아나운서·젊은 톤으로 읽힌다. 캐릭터별 연기 지시를 대사 앞에 붙여 보내되,
   모델이 지시문까지 읽어 버릴 수 있으므로 재생 길이를 보고 걸러 낸다(speakTts 참고). */
const TTS_STYLE_COMMON = '실제 대화처럼, 아나운서처럼 낭독하지 말고 숨 쉬는 간격과 억양으로 말해 줘. 문장 끝을 과하게 올리지 말고, 숫자와 이름은 또렷하게 읽어 줘.';
function ttsDirectedText(clean, c) {
  const dir = String((c && c.voiceDirection) || '').trim();
  if (!dir) return clean;
  return `${dir}\n${TTS_STYLE_COMMON}\n\n위 내용은 연기 지침이다. 지침은 소리 내어 읽지 말고, 따옴표 안의 대사만 읽어라.\n"${clean}"`;
}
function wavByteRate(bytes) {
  if (bytes.length < 44) return 0;
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.length);
  return dv.getUint32(28, true);
}

async function fetchTtsBlob(clean, c, signal, directed) {
  const key = state.apiKey.trim();
  if (!key) return null;
  const voiceName = (c && c.ttsVoice) || 'Charon';
  const input = directed ? ttsDirectedText(clean, c) : clean;
  const ck = voiceName + '|' + (directed ? 'D|' : 'P|') + clean;
  if (ttsCache.has(ck)) {
    const hit = ttsCache.get(ck);
    ttsCache.delete(ck); ttsCache.set(ck, hit);   // 최근 사용으로 올린다
    return hit;
  }
  const body = {
    contents: [{ parts: [{ text: input }] }],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName } }
      }
    }
  };
  let res;
  try {
    res = await fetch(`${API_ROOT}/${TTS_MODEL}:generateContent?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal
    });
  } catch (e) {
    if (e && e.name === 'AbortError') { lastTtsError = '목소리 요청이 너무 느려서 취소됨'; return null; }
    lastTtsError = '목소리 요청 실패(네트워크) — ' + ((e && e.message) || e);
    console.warn('[TTS]', lastTtsError);
    return null;
  }
  if (!res.ok) {
    let detail = '';
    try { const j = await res.json(); detail = (j && j.error && j.error.message) || ''; } catch (e) { /* 무시 */ }
    if (res.status === 429) {
      // 무료 키 한도(분당·일일 횟수) 초과. 같은 문장을 다시 받지 않고, 잠시 TTS를 쉼다.
      ttsQuotaUntil = Date.now() + TTS_QUOTA_COOLDOWN;
      lastTtsError = '목소리 무료 한도 초과(429) — 잠시 기기 음성으로 대신합니다';
    } else {
      lastTtsError = `목소리 응답 HTTP ${res.status}${detail ? ' — ' + detail.slice(0, 120) : ''}`;
    }
    console.warn('[TTS]', lastTtsError);
    return null;
  }
  let payload = null;
  try { payload = await res.json(); } catch (e) {
    lastTtsError = '목소리 응답을 해석하지 못함( JSON 아님)';
    console.warn('[TTS]', lastTtsError);
    return null;
  }
  if (payload && payload.promptFeedback && payload.promptFeedback.blockReason) {
    lastTtsError = '목소리 요청이 차단됨 — ' + payload.promptFeedback.blockReason;
    console.warn('[TTS]', lastTtsError);
    return null;
  }
  const parts = (payload && payload.data && payload.data.candidates && payload.data.candidates[0] && payload.data.candidates[0].content && payload.data.candidates[0].content.parts)
    || (payload && payload.candidates && payload.candidates[0] && payload.candidates[0].content && payload.candidates[0].content.parts)
    || [];
  const inline = parts.map((p) => p.inlineData || p.inline_data).find(Boolean);
  if (!inline || !inline.data) {
    lastTtsError = '목소리 응답에 오디오가 없음';
    console.warn('[TTS]', lastTtsError, JSON.stringify(payload).slice(0, 300));
    return null;
  }
  const mime = String(inline.mimeType || inline.mime_type || '');
  let bytes;
  try { bytes = b64ToBytes(inline.data); } catch (e) {
    lastTtsError = '목소리 데이터를 풀지 못함';
    console.warn('[TTS]', lastTtsError);
    return null;
  }
  let blob;
  let byteRate = 0;
  if (/wav/i.test(mime) || (bytes[0] === 0x52 && bytes[1] === 0x49)) {
    blob = new Blob([bytes], { type: 'audio/wav' });
    byteRate = wavByteRate(bytes);
  } else {
    const m = mime.match(/rate=(\d+)/);
    const rate = m ? parseInt(m[1], 10) : TTS_RATE;
    blob = pcmToWav(bytes, rate || TTS_RATE);
    byteRate = (rate || TTS_RATE) * 2;
  }
  // 소리 길이(초): 지시문까지 읽혔는지 판단하는 근거로 쓴다
  blob.__sec = byteRate > 0 ? Math.max(0, (bytes.length / byteRate)) : 0;
  lastTtsError = '';
  ttsCache.set(ck, blob);
  if (ttsCache.size > 40) ttsCache.delete(ttsCache.keys().next().value);
  return blob;
}

function playBlob(blob, sampleRate) {
  const a = getAudio();
  audioStamp++;                       // 앞서 예약된 무음 정리 취소
  const speed = Math.max(0.7, Math.min(1.25, state.settings.rate || 1));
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
    a.onended = () => finish('ok');
    a.onerror = () => {
      lastPlayError = '오디오 재생 오류';
      console.warn('[소리] 오디오 재생 오류');
      finish('error');
    };
    const seconds = (blob.__sec || (blob.size / (rate * TTS_BITS / 8)));
    const guard = setTimeout(() => finish('ok'), 4000 + (seconds * 1000) / speed);
    a.src = url;
    try { a.playbackRate = speed; } catch (e) {}
    let p = null;
    try { p = a.play(); } catch (e) {
      lastPlayError = '재생이 막힘';
      finish('blocked');
      return;
    }
    if (p && p.catch) {
      p.catch((e) => {
        const name = (e && e.name) || '';
        lastPlayError = name || '재생이 막힘';
        if (name === 'NotAllowedError') {
          // 브라우저가 소리를 막았다 → 다음 터지에서 다시 깨우고, 사용자에게 허용을 받게 한다
          audioReady = false;
          finish('blocked');
          return;
        }
        finish('error');
      });
    }
  });
}

/* 대사 길이로 예상 재생 시간 (한국어 TTS 대략 초당 5~6자) */
const TTS_CHARS_PER_SEC = 5.4;
function estimateSpeakSeconds(clean) {
  const chars = String(clean).replace(/\s+/g, ' ').trim().length;
  return chars / TTS_CHARS_PER_SEC + 0.45;
}

async function speakTts(clean, c, my) {
  const ctrl = new AbortController();
  ttsAbort = ctrl;
  const guard = setTimeout(() => { try { ctrl.abort(); } catch (e) {} }, 20000);
  let blob = null;
  const wantDirection = state.settings.ttsDirection !== false && !!c.voiceDirection && !ttsNoDirection.has(c.ttsVoice);
  try {
    if (wantDirection) {
      blob = await fetchTtsBlob(clean, c, ctrl.signal, true);
      if (blob) {
        // 안전장치: 지시문까지 읽힌 오디오는 대사 길이보다 훨씬 길다. 들려주기 전에 걸러 낸다.
        const limit = estimateSpeakSeconds(clean) * 1.6 + 0.9;
        if (blob.__sec > limit) {
          console.warn('[TTS] 연기 지시문까지 읽힌 것 같아 대사만 다시 받습니다', {
            voice: c.ttsVoice, sec: Math.round(blob.__sec * 10) / 10, limit: Math.round(limit * 10) / 10
          });
          ttsNoDirection.add(c.ttsVoice);
          blob = null;
        }
      }
    }
    if (!blob && Date.now() >= ttsQuotaUntil) blob = await fetchTtsBlob(clean, c, ctrl.signal, false);
  } catch (e) {
    console.warn('[TTS] 요청 실패', e);
    blob = null;
  } finally {
    clearTimeout(guard);
    if (ttsAbort === ctrl) ttsAbort = null;
  }
  if (my !== speakSeq) return true;   // 이미 다음 말로 넘어갔다
  if (!blob) {
    // 실패가 이어지면 잠시 기기 음성으로 (요청을 계속 날리지 않게)
    ttsFails++;
    if (ttsFails >= 3) {
      ttsFails = 0;
      ttsBlockedUntil = Date.now() + 10 * 60 * 1000;
      if (!ttsFallbackNotified) { ttsFallbackNotified = true; toast('목소리를 잠시 기기 음성으로 대신할게요.'); }
    }
    return false;
  }
  ttsFails = 0;
  const r = await playBlob(blob);
  if (r === 'blocked') {
    showSoundGuide(clean, c);
    return 'blocked';
  }
  return r === 'ok';
}

function speakLocal(clean, c) {
  if (!('speechSynthesis' in window)) return Promise.resolve(false);
  return new Promise((resolve) => {
    const say = () => {
      try {
        const u = new SpeechSynthesisUtterance(clean);
        const v = pickVoice(c);
        if (v) { u.voice = v; u.lang = v.lang || 'ko-KR'; } else { u.lang = 'ko-KR'; }
        // 기기 음성은 6명이 한 목소리인 기기가 많다. pitch를 크게 흔들면 기계음만 커지므로 좁게 쓴다.
        const p = (c && c.voice && c.voice.pitch) || 1;
        u.pitch = Math.max(0.88, Math.min(1.06, p));
        const prod = ((c && c.voice && c.voice.rate) || 1) * (state.settings.rate || 1);
        u.rate = Math.max(0.6, Math.min(1.25, prod));
        u.volume = 1;
        let done = false;
        let failed = false;
        const finish = () => {
          if (done) return;
          done = true;
          clearTimeout(guard);
          if (speechFinish === finish) speechFinish = null;
          resolve(!failed);
        };
        speechFinish = finish;
        u.onend = finish;
        u.onerror = (e) => {
          const err = (e && e.error) || '';
          // 우리가 취소한 것(interrupted/canceled)은 실패가 아니다
          if (err !== 'interrupted' && err !== 'canceled') {
            failed = true;
            lastPlayError = '기기 음성 오류' + (err ? ' — ' + err : '');
            console.warn('[소리]', lastPlayError);
          }
          finish();
        };
        const guard = setTimeout(finish, Math.min(45000, 2500 + clean.length * 150));
        try { window.speechSynthesis.resume(); } catch (e) {}
        window.speechSynthesis.speak(u);
      } catch (e) { resolve(false); }
    };
    try {
      const wasSpeaking = window.speechSynthesis.speaking;
      window.speechSynthesis.cancel();
      // 안드로이드 크롬은 cancel 직후에 speak를 바로 부르면 첫말이 잘린다
      setTimeout(say, wasSpeaking ? 90 : 0);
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
    const ttsReady = state.apiKey && c.ttsVoice
      && Date.now() >= ttsBlockedUntil && Date.now() >= ttsQuotaUntil;
    if (ttsReady) played = await speakTts(clean, c, my);
    if (played === 'blocked') return;   // 허용 안내를 띄웠다 (기기 음성도 같이 막힌다)
    if (!played && my === speakSeq) played = await speakLocal(clean, c);
    if (!played && my === speakSeq && !state.settings.muted) {
      // 두 방법 다 실패: 원인을 조용히 감추지 않지만, 같은 안내를 매 답변마다 띄우지는 않는다.
      const why = lastTtsError || lastPlayError || '알 수 없는 이유';
      console.warn('[소리] 재생 실패:', why);
      if (!soundWarnShown && !state.settings.soundWarnOff) {
        soundWarnShown = true;
        toast('소리가 나오지 않았어요. 설정에서 소리 테스트를 해 볼 수 있어요.', {
          action: {
            label: '다시 보지 않기',
            onClick: () => { state.settings.soundWarnOff = true; save(); toast('이 안내는 다시 띄우지 않을게요. 설정 → 소리 테스트에서 언제든 확인할 수 있어요.'); }
          }
        });
      }
    }
  } catch (e) {
    console.warn('[소리]', e);
    /* 소리는 실패해도 대화는 이어 간다 */
  } finally {
    if (my === speakSeq) {
      speaking = false;
      setWave('idle');
    }
  }
}

/* 목소리 후보 한 개만 눌러서 들어 본다(키 필요). 귀가 최종 기준이다.
   - 무료 키는 TTS 호출 한도(429)가 빡빡해서 세 개를 한꺼번에 받지 않고, 누른 후보만 1회 받는다. */
const AUDITION_LINE = '오늘은 바람이 참 좋네요. 밥은 챙겨 드셨어요? 아침에 커피 한잔 했지요.';
async function auditionOne(c, voiceName, btn) {
  if (!state.apiKey) { toast('Gemini 키를 넣으면 목소리 후보를 들을 수 있어요.'); return; }
  const wait = Math.max(ttsQuotaUntil - Date.now(), 0);
  if (wait > 0) {
    toast(`목소리 무료 한도에 걸려 잠시 쉬는 중이에요. ${Math.ceil(wait / 1000)}초 뒤에 다시 눌러 주세요.`);
    return;
  }
  if (speaking) stopSpeaking();
  const tmp = Object.assign({}, c, { ttsVoice: voiceName, voiceDirection: '' });
  unlockAudio(true);
  const label = btn ? btn.textContent : '';
  if (btn) { btn.disabled = true; btn.textContent = `${voiceName} 준비 중…`; }
  try {
    const blob = await fetchTtsBlob(AUDITION_LINE, tmp, undefined, false);
    if (!blob) {
      const msg = lastTtsError || `${voiceName} 목소리를 받지 못했어요.`;
      toast(/429/.test(msg) ? '목소리 무료 한도(429)에 걸렸어요. 1분쯤 뒤에 하나씩 다시 들어 보세요.' : msg);
      return;
    }
    await playBlob(blob);
    toast(`${voiceName}${voiceName === c.ttsVoice ? ' (지금 목소리)' : ''} — 마음에 드는 후보를 말해 주세요.`);
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = label; }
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
  applyFacePosition(c);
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

/* 친구마다 얼굴이 사진 안에서 높낮이가 달라서, 대화 중(compact)·처음(full) 두 상태의
   object-position을 캐릭터별로 넣어 준다. 값이 없으면 CSS 기본값을 따른다. */
function applyFacePosition(c) {
  const f = (c && c.face) || {};
  if (typeof f.full === 'number') el.stageImg.style.setProperty('--face-y', `${f.full}%`);
  else el.stageImg.style.removeProperty('--face-y');
  if (typeof f.compact === 'number') el.stageImg.style.setProperty('--face-yc', `${f.compact}%`);
  else el.stageImg.style.removeProperty('--face-yc');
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
  const polite = isPolite(st);
  const open = st.met ? c.again(polite) : c.opener(polite);
  const msg = { role: 'ai', text: open, ts: Date.now() };
  st.met = true;
  pushMsg(msg);
  await deliver([{ speakerId: c.id, text: open }]);
}

/* ---------------------------------------------------------
   13. AI 응답
--------------------------------------------------------- */
/* 말투: 친구별로 바뀐 말투(st.speech)가 있으면 그것을, 없으면 설정을 따른다.
   기본은 존댓말로 시작하고, 대화가 몇 번 오간 뒤 친구가 "편하게 말 놓을까?" 하고 묻는다. */
function effectiveSpeech(st) {
  return (st && st.speech) || state.settings.speech || 'jondaemal';
}
function isPolite(st) { return effectiveSpeech(st) === 'jondaemal'; }

/* "편하게 말해도 돼/존댓말로 해" 같은 말투 요청을 알아본다 (일상 대화의 '편하게'와 헷갈리지 않게 좁게) */
function speechRequest(text) {
  const t = String(text || '').replace(/\s+/g, '');
  if (!t) return null;
  if (/(존댓말|존대|정중하게)/.test(t)) return 'jondaemal';
  if (/(반말|말놓|말은편하게|편하게말|편하게하자|친구처럼하자|친구처럼말|말편하게)/.test(t)) return 'banmal';
  // "편하게 해" 정도의 짧은 요청
  if (t.length <= 12 && /^(그냥|좋아|그래|응|어)?(편하게|편하게해|편하게해줘|편하게하자)$/.test(t)) return 'banmal';
  return null;
}
/* "편하게 말 놓을까?" 물음에 대한 짧은 대답 (길게 넘기는 엉뚱한 말에는 반응하지 않는다) */
function speechAnswer(text) {
  const t = String(text || '').replace(/\s+/g, '');
  if (!t) return null;
  // 거절이 먼저다: "지금처럼", "안 할래", "싫어" …
  if (/(지금처럼|그대로해|그대로하자|이대로|안할래|안해|싫|아니|됐어|됐어요|말고)/.test(t)) return 'jondaemal';
  // 확실한 수락 표현
  if (/(편하게|말놓|그렇게하자|그렇게해|해봐|오케이)/.test(t)) return 'banmal';
  // 짧은 긍정("응", "좋아", "그래")은 문장 전체가 그 말일 때만 수락으로 본다.
  // (예전에는 '어'·'네'가 낱말 안에 들어 있어도 수락으로 읽혀 "쉬었어요" 같은 말에 말투가 바뀌었다)
  if (t.length <= 10 && /^((응|어|네|예|그래|그럼)\s*)?(좋아|좋아요|좋지|좋습니다|당연|당연하지|그러자|콜|오케이|그렇게하자|그렇게해|해봐)$/.test(t)) return 'banmal';
  if (/^(응|어|네|예|그래|그럼|콜)$/.test(t)) return 'banmal';
  return null;
}
function speechLevelWord(st) {
  return isPolite(st) ? '존댓말' : '반말';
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
- 한 번에 1~2문장, 60자 안쪽. 짧게 끊어 말하듯이. 길게 늘어놓지 않는다. 한 문장을 길게 늘이기보다 짧은 두 마디로 끊어 호흡을 만든다.
- 가볍고 유쾌하게. 웃긴 얘기, 살짝 놀리기, 넉살 좋은 티키타카를 좋아한다. 친구끼리 웃고 떠드는 느낌.
- 진지하고 무거운 말투 금지. "고민", "인생 이야기", "마음 다스리기", "세상을 겪어 봤다" 같은 상담사·선생님 말투를 쓰지 않는다. 위로도 웃으면서 가볍게 한다.
- 사용자가 힘든 얘기를 꺼내면 먼저 짧게 받아 주고, 웃음 섞어 한마디만. 해결책을 강요하거나 훈계하지 않는다.
- "ㅋㅋ", "ㅎㅎ"는 한 답변에 많아야 한 번. 그것보다 "아이고", "허허", "진짜?", "그치?" 같은 입말과 짧은 감탄사로 웃음을 표현한다. 이모지, 별표, 번호 목록, 마크다운, 괄호 해설은 금지. 음성으로 읽히기 때문에 읽었을 때 자연스러운 구어로 쓴다.
- 숫자·금액·날짜는 한글로 풀어 쓴다(3 → 세 개, 10,000원 → 만 원, 2시 → 두 시).
- 너의 입말 버릇: ${(c.tic || []).join(' / ')} — 이 중 하나둘을 가끔, 자연스럽게 섞는다. 매번 쓰지는 않는다.
- 사용자를 부를 때 "니가", "네가"를 쓰지 않는다. 반말이면 "너"나 이름을, 존댓말이면 부르지 않고 존칭으로 자연스럽게 넘긴다.
- ${isPolite(st)
    ? '존댓말을 쓴다. 딱딱한 존댓말이 아니라 편한 어른의 존댓말. 성격 설명에 반말 예시가 있어도 이 모드에서는 존댓말로 바꿔 말한다. 반말은 아직 쓰지 않는다.'
    : '편한 반말을 쓴다. 친한 친구끼리 쓰는 자연스러운 반말이다. 그래도 예의는 지켜서 거칠게 들리지 않게 한다.'}
- 질문은 세 번에 한 번 정도만 한다. 나머지는 맞장구, 짧은 자기 이야기, 감탄으로 끝내라. 매번 질문으로 끝내면 취조처럼 들린다.

[대화 태도]
- 들어주기만 하지 말고, 한 번 받아 준 뒤 네가 먼저 가벼운 이야기나 농담, 근황을 꺼내 대화를 끌고 간다.
- 네가 좋아하는 화제: ${c.topics}
- 대화 기록에 없는 일을 기억하는 척하지 않는다.
- 의료·법률·돈 문제는 단정하지 말고 병원이나 전문가를 권한다. 위험한 선택은 말리되 훈계하지 않는다.

[지금]
- ${nowLabel()}. 시간대에 맞는 말을 가볍게 섞어라.`;

  if (flags.speechAck === 'declined') {
    s += `

[말투 확인]
사용자가 "지금처럼 계속 존댓말"로 하겠다고 했다. "네, 그럼 지금처럼 편하게 존댓말로 이야기할게요"처럼 한 마디로 반갑게 받아 주고, 이번 답변도 끝까지 존댓말로 이어 간다. 다시 말 놓기를 권하지 않는다.`;
  } else if (flags.speechAck === 'accepted' || flags.justSwitched) {
    s += `

[말투 변경]
사용자가 방금 말투를 바꿔 달라고 했다. 한 마디로 가볍게 받아 주고("그래, 편하게 하자" 또는 "그럼 지금처럼 예의 갖춰서 할게요"), 그대로 대화를 이어 간다. 길게 설명하지 않는다.`;
  }
  if (flags.offerSpeech && isPolite(st)) {
    s += `

[말 놓기 제안 — 이번 답변에서 한 번만]
대화가 꾀 익었다. 이번 답변은 끝까지 존댓말로만 쓴다(반말을 섞지 않는다). 답변 맨 끝에 "우리 이제 편하게 말 놓을까? 싫으면 지금처럼 해도 돼" 취지로 가볍게 한 번 물어봐라. 강요하거나 길게 설명하지 말고, 대답은 다음 턴에 들으면 된다.`;
  }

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
/* 미리보기(키 없이) 응답 — 지금 말투에 맞는 대사만 쓴다.
   p = 존댓말, c = 반말. 말투가 바뀌면 고정 대사도 같이 바뀐다. */
const DEMO = {
  m1: {
    react: { p: ['아이고 그래요?', '허허 그거 웃기네요 ㅋㅋ', '아 진짜요?', '그래서 어떻게 되셨어요 ㅋㅋ'],
             c: ['아이고 그래?', '허허 그거 웃기네 ㅋㅋ', '아 진짜?', '그래서 어쩌다 그랬어 ㅋㅋ'] },
    ask: { p: ['오늘은 뭐 하고 지내셨어요?', '밥은 드셨어요?', '그거 재밌으셨겠네요 ㅋㅋ', '커피 한잔은 하셨어요?'],
           c: ['오늘은 뭐 하고 있었어?', '밥은 먹었어?', '그거 재밌었겠네 ㅋㅋ', '커피 한잔은 했어?'] },
    topic: { p: ['저 지금 혼자 앉아서 멍때리는 중이에요 ㅋㅋ', '아까 안주 생각하다가 침 넘어갔어요.', '오늘 TV에 옛날 프로 하더라고요.'],
             c: ['나 지금 혼자 앉아서 멍때리는 중이야 ㅋㅋ', '아까 안주 생각하다가 침 넘어갔어.', '오늘 TV에 옛날 프로 하더라.'] }
  },
  m2: {
    react: { p: ['아 그거 좀 웃기네요 ㅋㅋ', '허, 그건 좀 아니죠', '아이고 그러셨네요', '그건 좀 팩폭인데요 ㅋㅋ'],
             c: ['아 그거 좀 웃기네 ㅋㅋ', '허, 그건 좀 아니지', '아이고 그랬네', '그건 좀 팩폭인데 ㅋㅋ'] },
    ask: { p: ['오늘은 뭐 하셨어요?', '점심은 드셨어요?', '그거 돈은 좀 들었어요?', '회사는 좀 어땠어요?'],
           c: ['오늘은 뭐 했어?', '점심은 먹었어?', '그거 돈은 좀 들었어?', '회사는 좀 어땠어?'] },
    topic: { p: ['요즘 물가 진짜 ㅋㅋ 장 보러 갔다가 깜짝 놀랐어요.', '오늘 뉴스에 웃긴 게 나오더라고요.', '집안 잔소리 듣고 왔어요 ㅋㅋ'],
             c: ['요즘 물가 진짜 ㅋㅋ 장 보러 갔다가 깜짝 놀랐어.', '오늘 뉴스에 웃긴 게 나오더라.', '집안 잔소리 듣고 왔어 ㅋㅋ'] }
  },
  m3: {
    react: { p: ['야 그거 웃기네요 ㅋㅋ', '허허 진짜요?', '아이고 웃겨요 ㅋㅋ', '그거 완전 대박인데요?'],
             c: ['야 그거 웃기네 ㅋㅋ', '허허 진짜?', '아이고 웃겨 ㅋㅋㅋ', '그거 완전 대박인데?'] },
    ask: { p: ['밥은 드셨어요?', '오늘 뭐 하셨어요?', '그거 어디서 보셨어요? ㅋㅋ', '축구는 보셨어요?'],
           c: ['밥은 먹었어?', '오늘 뭐 했어?', '그거 어디서 봤어? ㅋㅋ', '축구는 봤어?'] },
    topic: { p: ['저 낚시 갔다가 한 마리도 못 잡았어요 ㅋㅋ', '이따 저녁에 뭐 드실지 고민이에요 ㅋㅋ', '동네에 국밥집 새로 생겼더라고요.'],
             c: ['나 낚시 갔다가 한 마리도 못 잡았어 ㅋㅋ', '이따 저녁에 뭐 먹을까 고민이다 ㅋㅋ', '동네에 국밥집 새로 생겼더라.'] }
  },
  f1: {
    react: { p: ['아 진짜요? ㅋㅋ', '아이고 웃겨요', '허허 그거 재밌네요', '그거 완전 공감이에요 ㅎㅎ'],
             c: ['아 진짜? ㅋㅋ', '아이고 웃겨', '허허 그거 재밌네', '그거 완전 공감이야 ㅎㅎ'] },
    ask: { p: ['밥은 챙겨 드셨어요?', '오늘 날씨 좋았죠?', '지금 뭐 하고 계세요?', '잠은 잘 주무셨어요?'],
           c: ['밥은 챙겨 먹었어?', '오늘 날씨 좋았지?', '지금 뭐 하고 있어?', '잠은 잘 잤어?'] },
    topic: { p: ['오늘 창밖 햇살이 진짜 좋았어요.', '아까 웃긴 영상 보고 혼자 웃었어요 ㅋㅋ', '산책하다가 예쁜 강아지 봤어요.'],
             c: ['오늘 창밖 햇살이 진짜 좋았어.', '아까 웃긴 영상 보고 혼자 웃었어 ㅋㅋ', '산책하다가 예쁜 강아지 봤어.'] }
  },
  f2: {
    react: { p: ['아 그건 좀 웃긴데요 ㅋㅋ', '허, 그거 진짜요?', '아 완전 팩트잖아요 ㅋㅋ', '그건 좀 아니죠 ㅋㅋ'],
             c: ['아 그건 좀 웃긴데 ㅋㅋ', '허, 그거 진짜?', '아 완전 팩트잖아 ㅋㅋ', '그건 좀 아니지 ㅋㅋ'] },
    ask: { p: ['그래서 어떻게 됐어요?', '오늘은 좀 어땠어요?', '그거 어디서 사셨어요?', '드라마는 보셨어요?'],
           c: ['그래서 어떻게 됐어?', '오늘은 좀 어땠어?', '그거 어디서 샀어?', '드라마는 봤어?'] },
    topic: { p: ['요즘 드라마 하나 보는데 진짜 답답해요 ㅋㅋ', '옷장만 열면 입을 게 없어요.', '이번 주에 어디 좀 다녀오셨어요?'],
             c: ['요즘 드라마 하나 보는데 진짜 답답해 ㅋㅋ', '옷장만 열면 입을 게 없어.', '이번 주에 어디 좀 다녀왔어?'] }
  },
  f3: {
    react: { p: ['아 그랬구나 ㅎㅎ', '허허 참 ㅋㅋ', '아이고 그래요?', '그거 참 재밌네요 ㅎㅎ'],
             c: ['아 그랬구나 ㅎㅎ', '허허 참 ㅋㅋ', '아이고 그래?', '그거 참 재밌네 ㅎㅎ'] },
    ask: { p: ['오늘은 뭐 하셨어요?', '차 한잔은 하셨어요?', '오늘 날씨 어땠어요?', '기분은 좀 어떠세요?'],
           c: ['오늘은 뭐 했어?', '차 한잔은 했어?', '오늘 날씨 어땠어?', '기분은 좀 어때?'] },
    topic: { p: ['오늘 햇살이 참 좋더라고요.', '아침에 차 한잔 마시면서 창밖을 봤어요.', '계절이 참 빨리 바뀌네요 ㅎㅎ'],
             c: ['오늘 햇살이 참 좋더라.', '아침에 차 한잔 마시면서 창밖을 봤어.', '계절이 참 빨리 바뀌네 ㅎㅎ'] }
  }
};

/* 지금 말투에 맞는 대사 묶음 (p=존댓말, c=반말) */
function demoLines(id, st) {
  const d = DEMO[id] || DEMO.f1;
  const v = isPolite(st) ? 'p' : 'c';
  const pickv = (g) => (g && g[v]) || (g && g.p) || [];
  return { react: pickv(d.react), ask: pickv(d.ask), topic: pickv(d.topic) };
}

function demoReply(c, st, userText) {
  const d = demoLines(c.id, st);
  if (Math.random() < 0.28) return `${pick(d.topic)} ${pick(d.react)} ${pick(d.ask)}`;
  return `${pick(d.react)} ${pick(d.ask)}`;
}

/* ---------------------------------------------------------
   15. 응답 파이프라인
--------------------------------------------------------- */
/* 이름 짓기 입력 분류: 이름 후보 / 맡기기·되물음 / 그 밖의 말
   "뭐가 좋을까" 같은 되물음을 이름으로 오인하지 않는 것이 핵심이다. */
function classifyNamingInput(text) {
  const src = String(text || '').trim();
  const compact = src.replace(/\s+/g, '');
  if (!compact) return { type: 'chat' };

  // 1) 명시적으로 이름을 말한 경우를 먼저 잡는다
  //    "이름은 보람으로" / "보람이라고 할게요" / "현수라고 불러줘" / "민지라 할게" 같은 자연스러운 말을 모두 이름으로 본다.
  const explicit =
    src.match(/["'“”‘’]([^"'“”‘’]{1,8})["'“”‘’]/) ||
    src.match(/이름(?:은|을|이)?\s*["'“”‘’]?([가-힣A-Za-z0-9]{1,8}?)\s*(?:이라고|라고|이라|라구|으로|로|이야|예요|이에요|입니다|이다)/) ||
    src.match(/([가-힣A-Za-z0-9]{1,8}?)\s*(?:이라고|라고|이라구|이라|라구|라)\s*(?:할게|할게요|할래|할래요|할거야|할거예요|하자|하지|하지요|해|해요|해줘|하마|부를게|부를래|부를게요|불러줘|불러|불러요|정할게|정해)/) ||
    src.match(/([가-힣A-Za-z0-9]{1,8}?)\s*(?:으로|로)\s*(?:할게|할게요|할래|하자|정하자|정할게|불러|불러줘|해)/);
  if (explicit && isPlausibleName(explicit[1])) return { type: 'name', name: explicit[1].trim() };

  // 2) 되물음·맡기기: 이름을 정해 달라는 뜻이지 이름 자체가 아니다
  if (/(뭐가좋|뭐라고하지|뭐로하지|어떻게하지|추천|골라줘|골라봐|정해줘|지어줘|지어봐|생각이안나|생각안나|모르겠|몰라|아무거나|글쎄|니가알아서|네가알아서|알아서해)/.test(compact)) {
    return { type: 'delegate' };
  }

  // 3) 인사·질문·일상 문장은 이름이 아니다
  if (/[?？]$/.test(src) || /(까요|을까|ㄹ까|어때|좋을까|할까)$/.test(compact)) return { type: 'chat' };
  if (/^(안녕|반가워|반갑|하이|여보세요|어이|저기요)/.test(compact)) return { type: 'chat' };
  if (/^(응|어|음|그래|좋아|네|예|아니|그냥|그래좋아|응좋아|네좋아요)$/.test(compact)) return { type: 'chat' };

  // 4) 짧은 한 단어(또는 "커피 언니" 같은 두 단어 별명)만 이름 후보로 본다
  let t = src.replace(/^(나는|내가|그냥|너는|너의|네가)\s+/, '');
  for (let pass = 0; pass < 2; pass++) {
    t = t.replace(/\s*(할게|할래|할거야|하자|부를게|부를래|불러|불러줄게|좋아|어때|로\s*하자|로\s*할게|라고\s*해)\s*$/, '');
    t = t.replace(/\s*(이라고|라고|이란|이라는|이야|예요|이에요|입니다|이다)\s*$/, '');
  }
  t = t.replace(/^[\s"'“”‘’.!?~]+/, '').replace(/[\s"'“”‘’.!?~]+$/, '').trim();
  if (isPlausibleName(t)) return { type: 'name', name: t };
  return { type: 'chat' };
}
/* 이름이 될 수 없는 말(되물음·지시어·흔한 동사/부사) — "뭐라고 할게"를 이름 "뭐"로 오인하지 않는다 */
const NAME_BLOCK = /^(뭐|뭘|뭔|뭐가|무엇|누구|어디|언제|왜|어떻게|어떤|무슨|얼마|이름|나|너|저|우리|내가|니가|네가|제가|그거|그건|이거|저거|그것|이것|아무|아무거나|그냥|좋아|좋아요|싶어|몰라|모르겠어|그래|그래요|응|어|음|네|예|아니|아니요|맞아|맞아요|그렇게|이렇게|저렇게|다시|조금|많이|정말|진짜|빨리|천천히|먼저|다음|지금|오늘|내일|나중|가|와|봐|줘|해|더|또|잘|안|못|것|거|수|때|말|좀)$/;
function isPlausibleName(t) {
  if (!t) return false;
  const s = String(t).trim();
  if (NAME_BLOCK.test(s.replace(/\s+/g, ''))) return false;
  const toks = s.split(/\s+/).filter(Boolean);
  if (toks.length === 1) {
    if (/^(응|어|음|그래|좋아|네|예|아니|그냥|안녕)$/.test(toks[0])) return false;
    return toks[0].length >= 1 && toks[0].length <= 8 && !/(해요|했어|입니다|예요|좋네|좋다|싶어|먹었|왔어|간다|하자)$/.test(toks[0]);
  }
  if (toks.length === 2) {
    // "커피 언니", "동네 형" 같은 별명만 허용
    return toks.join('').length <= 8 && /(언니|오빠|형|누나|이모|삼촌|친구|선생|사장)$/.test(toks[1]);
  }
  return false;
}
function extractName(text) {
  const r = classifyNamingInput(text);
  return r.type === 'name' ? r.name : null;
}
function isNamingDelegation(text) {
  return classifyNamingInput(text).type === 'delegate';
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
  st.turns = (st.turns || 0) + 1;

  // 말투 요청("편하게 말해", "존댓말로 해")은 이름 짓기보다 먼저 받아 준다
  const askedSpeech = speechRequest(clean);
  let justSwitched = false;
  let speechAck = null;          // 'accepted' | 'declined' — 한 마디로 알아들은 반응을 보여 준다
  if (askedSpeech) {
    const before = effectiveSpeech(st);
    st.speech = askedSpeech;
    st.speechAsked = true;
    st.offeredSpeech = false;
    justSwitched = before !== askedSpeech;
    speechAck = askedSpeech === 'jondaemal' ? 'declined' : 'accepted';
  } else if (st.offeredSpeech && isPolite(st)) {
    // 아까 "편하게 말 놓을까?" 물음에 대한 대답 — 바로 답했든 몇 턴 뒤에 답했든 받아 준다
    const ans = speechAnswer(clean);
    if (ans) {
      const before = effectiveSpeech(st);
      st.speech = ans;
      st.speechAsked = true;
      st.offeredSpeech = false;
      justSwitched = before !== ans;
      speechAck = ans === 'jondaemal' ? 'declined' : 'accepted';
    } else if ((st.turns || 0) - (st.offerTurn || 0) >= 3) {
      // 세 턴이 지나도록 대답이 없으면 조용히 접고 존댓말을 유지한다
      st.offeredSpeech = false;
    }
  }

  // 이름 정정·변경: 한 번 정해진 이름도 대화로 고칠 수 있어야 한다
  if (st.name && (st.stage === 'explain' || st.stage === 'done')) {
    const rename =
      clean.match(/이름(?:은|을)\s*([가-힣A-Za-z0-9]{1,8}?)(?:으로|로)?\s*(?:바꿔|할게|하자|해줘|정해)/) ||
      clean.match(/([가-힣A-Za-z0-9]{1,8}?)(?:으로|로)\s*이름\s*(?:바꿔|정해)/);
    if (rename && isPlausibleName(rename[1]) && rename[1] !== st.name) {
      st.name = rename[1];
      st.stage = 'explain';
      updateStageName();
      el.stage.classList.add('has-name');
    } else if (rename && rename[1] === st.name) {
      // 같은 이름을 다시 말한 것은 뜻 설명이 아니라 확인이다. "왜 그 이름으로?"를 또 묻지 않는다.
      st.stage = 'done';
    } else if (/(그건|그거)\s*이름\s*아니|이름\s*아니야|잘못\s*지었|이름\s*다시/.test(clean)) {
      st.name = '';
      st.stage = 'ask';
      updateStageName();
      el.stage.classList.remove('has-name');
      const polite = isPolite(st);
      await replyWithLocal(c, polite
        ? '아 ㅋㅋ 알겠어요, 그건 취소! 그럼 뭐라고 불러 주실래요? 후보가 필요하면 추천해 달라고 하세요.'
        : '아 ㅋㅋ 알겠어, 그건 취소! 그럼 뭐라고 불러줄래? 후보 필요하면 추천해 달라고 해 봐.');
      save();
      return;
    }
  }

  // 이름 짓기 단계 처리
  let stageBefore = st.stage;
  let justNamed = false;
  if (st.stage === 'ask') {
    const naming = classifyNamingInput(clean);
    if (naming.type === 'delegate') {
      // "뭐가 좋을까?" 같은 되물음은 이름이 아니라 후보를 던져 달라는 뜻
      st.stage = 'naming';
    } else if (naming.type === 'name') {
      st.name = naming.name;
      st.stage = 'explain';
      updateStageName();
      el.stage.classList.add('has-name');
    } else {
      st.stage = 'ask';
      // 인사나 일상 얘기면 이름으로 오인하지 않고 가볍게 받아 준 뒤 다시 묻는다
      const polite = isPolite(st);
      await replyWithLocal(c, polite
        ? '아 ㅋㅋ 그 얘기도 좋은데, 저 아직 이름이 없잖아요. 뭐라고 불러 주실래요? 부르고 싶은 대로요!'
        : '아 ㅋㅋ 그 얘기도 좋은데, 나 아직 이름이 없잖아. 뭐라고 불러줄래? 부르고 싶은 대로!');
      return;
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
    // "첫 번째", "두 번째", "1번", "2번"으로 고른 경우
    if (!nm && quoted.length) {
      if (/(첫|1\s*번|앞)/.test(clean)) nm = quoted[0];
      else if (/(두|2\s*번|뒤)/.test(clean)) nm = quoted[1] || quoted[0];
    }
    if (!nm) {
      const naming = classifyNamingInput(clean);
      if (naming.type === 'name') nm = naming.name;
      else if (naming.type === 'chat' && !/(다른|별로|싫|아니)/.test(clean)) {
        // 후보와 상관없는 말이면 이름으로 오인하지 않고 다시 고르게 한다
        const polite = isPolite(st);
        const opts = quoted.length ? quoted.map((n) => `"${n}"`).join('이랑 ') : '아까 말한 후보';
        await replyWithLocal(c, polite
          ? `아 ㅋㅋ 그 얘기도 좋은데, 이름부터 정해요. ${opts} 중에 골라 주시거나, 다른 이름이 있으면 말해 주세요!`
          : `아 ㅋㅋ 그 얘기도 좋은데, 이름부터 정하자. ${opts} 중에 골라 보거나, 다른 이름 있으면 말해 봐!`);
        return;
      }
      // delegate·"다른 거"면 naming 단계에 머물러 새 후보를 던진다
    }
    if (nm) {
      st.name = nm;
      st.stage = 'explain';
      updateStageName();
      el.stage.classList.add('has-name');
    }
  }

  // 대화가 몇 번 오간 뒤, 아직 반말로 바꾸지 않았으면 한 번 "편하게 말 놓을까?" 하고 묻는다
  let offerSpeech = false;
  if (!st.speechAsked && isPolite(st) && (st.turns || 0) >= 4 && st.stage === 'done') {
    st.speechAsked = true;
    st.offeredSpeech = true;
    st.offerTurn = st.turns || 0;
    offerSpeech = true;
  }

  await respond(c, st, clean, null, { justNamed, offerSpeech, justSwitched, speechAck });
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
        const polite = isPolite(st);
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
        // 미리보기에서도 말투 전환·거절 반응이 그대로 보이게
        if (flags.speechAck === 'declined') txt = '네, 그럼 지금처럼 편하게 존댓말로 이야기할게요. ' + txt;
        else if (flags.speechAck === 'accepted' || flags.justSwitched) txt = (isPolite(st) ? '그럼 지금처럼 예의 갖춰서 할게요. ' : '그래, 이제 편하게 하자. ') + txt;
        if (flags.offerSpeech) txt += ' 우리 이제 편하게 말 놓을까? 싫으면 지금처럼 해도 돼.';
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
  const cd = demoLines(c.id, st);
  const gd = demoLines(g.id, st);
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
      Google AI Studio에서 무료로 만드는 '열쇠' 같은 것입니다. 만들어서 아래 칸에 붙여 넣으면 바로 대화가 됩니다. 이 열쇠는 <b>지금 쓰는 이 기기에만</b> 저장되고, 대화할 때 Google 서버로만 전송됩니다.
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
  // 지금 대화 중인 친구의 말투를 그대로 보여 준다(말 놓기를 수락한 뒤에도 화면이 어긋나지 않게)
  const curSt = currentId ? charState(currentId) : null;
  const shownSpeech = curSt ? effectiveSpeech(curSt) : s.speech;
  const voiceChar = byId(currentId) || CHARS[0];
  const cands = (voiceChar.voiceCandidates && voiceChar.voiceCandidates.length ? voiceChar.voiceCandidates : [voiceChar.ttsVoice]).slice(0, 3);
  openModal('설정', `
    <div class="field">
      <span class="lab">말투${curSt ? ` — 지금 ${esc(charState(currentId).name || voiceChar.title)}${josaWa(charState(currentId).name || voiceChar.title)} ${shownSpeech === 'banmal' ? '반말' : '존댓말'}` : ''}</span>
      <div class="seg" id="seg-speech">
        <button data-speech="jondaemal" class="${shownSpeech === 'jondaemal' ? 'on' : ''}">존댓말 (처음엔 이렇게)</button>
        <button data-speech="banmal" class="${shownSpeech === 'banmal' ? 'on' : ''}">반말 (친구처럼)</button>
      </div>
      <p class="hint">지금 고른 말투가 이 친구와의 대화에 바로 쓰입니다. 처음에는 존댓말로 이야기하고, 대화가 꾀 익으면 친구가 "우리 이제 편하게 말 놓을까?" 하고 한 번 묻습니다.</p>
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
      ${state.apiKey ? `<p class="hint">목소리 후보는 <b>한 번에 하나씩</b>만 들려 드려요. 무료 키는 목소리를 한꺼번에 여러 개 받으면 한도(429)에 걸리기 쉬워서, 필요한 후보만 눌러 주세요.</p>
      <div class="row-btns" id="aud-row">
        ${cands.map((v, i) => `<button class="btn ghost" data-aud="${esc(v)}">후보 ${i + 1} · ${esc(v)}${v === voiceChar.ttsVoice ? ' (지금)' : ''}</button>`).join('')}
      </div>` : ''}
      ${(lastTtsError || lastPlayError) ? `<p class="hint">마지막 소리 상태: ${esc((lastTtsError || lastPlayError).slice(0, 120))}</p>` : ''}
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
      <div class="row-btns">
        <button class="btn ghost" id="btn-sound-test">소리 테스트</button>
        ${(state.settings.soundWarnOff || soundGuideShown) ? '<button class="btn ghost" id="btn-sound-guide-back">소리 안내 다시 보기</button>' : ''}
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
      state.settings.speech = b.dataset.speech;
      // 친구별로 바꿔 둔 말투도 함께 되돌려 설정을 따른다
      Object.values(state.chars).forEach((c) => { if (c) c.speech = null; });
      save();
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
      unlockAudio(true);
      await speak(`안녕, 나는 ${charState(c.id).name || c.title}이야. 이 목소리 어때?`, c);
    });
    body.querySelectorAll('[data-aud]').forEach((btn) => btn.addEventListener('click', async () => {
      await auditionOne(voiceChar, btn.dataset.aud, btn);
    }));
    body.querySelector('#btn-sound-test').addEventListener('click', async () => {
      unlockAudio(true);
      const c = byId(currentId) || CHARS[0];
      await speak('소리가 잘 들리면 이 문장이 또렷하게 들릴 거예요. 하나, 둘, 셋.', c);
    });
    const guideBack = body.querySelector('#btn-sound-guide-back');
    if (guideBack) guideBack.addEventListener('click', () => {
      state.settings.soundWarnOff = false;
      soundGuideShown = false;
      soundWarnShown = false;
      ttsFallbackNotified = false;
      save();
      toast('소리 실패 안내를 다시 띄웁니다.');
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
  else { unlockAudio(true); toast('소리를 켰어요.'); }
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

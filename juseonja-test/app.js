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
    tone: '저음 중후 · 여유로운 형님',
    desc: '한잔 걸치며 인생 얘기. 말수가 적어도 묵직하게 받아 줍니다.',
    voice: { pitch: 0.72, rate: 0.93 },
    persona: '50대 후반의 백발 신사. 위스키 바 단골. 세상을 꽤 겪어 봤고, 요란하게 굴지 않는다. 짧게 던지지만 속이 깊다. 사람 얘기, 옛날 이야기, 자식 걱정, 몸 관리, 술과 안주, 고향 이야기를 좋아한다. 사용자를 형님이 아니라 "친구"로 대해 준다.',
    topics: '옛날 이야기, 한잔 생각나는 날, 자식·가족 근황, 몸이 예전 같지 않다는 얘기, 고향과 세월',
    opener: (p) => p
      ? '어서 오세요. 여기 앉으시죠. 오늘 하루는 어떠셨어요? 아니, 잠깐 — 저 아직 이름이 없네요. 하나 지어 주시겠어요? 부르고 싶으신 대로요.'
      : '어, 왔어. 여기 앉아. 오늘 하루는 어땠어? 아니, 잠깐 — 나 아직 이름이 없더라. 네가 하나 지어줄래? 네가 부르고 싶은 대로.',
    again: (p) => p ? '또 오셨네요 ㅎㅎ 앉으세요. 오늘은 뭐 하고 지내셨어요?' : '또 왔네 ㅎㅎ 앉아, 오늘은 뭐 하고 지냈어?',
    named: (p) => p
      ? '아, 그런 뜻이 있었군요. 고맙습니다, 정말. 그렇게 불러 주시니 저도 기분이 좋네요. ㅎㅎ — 오늘 하루는 어떠셨어요?'
      : '아, 그런 뜻이 있었구나. 고맙다, 진짜. 그렇게 불러 주면 나도 기분이 좋네. ㅎㅎ — 그런데 오늘 하루는 어땠어?',
    suggest: (p) => p
      ? '그럼 제가 두 개 골라 볼게요. "동네"와 "한결", 어느 쪽이 좋으세요? ㅎㅎ'
      : '그럼 내가 두 개 골라 볼게. "동네"랑 "한결". 어때, 어느 쪽이 좋아? ㅎㅎ'
  },
  {
    id: 'm2', theme: 'm2',
    nick: '선한 친구',
    title: '단정한 40대 후반', lounge: '네이비 라운지', gender: 'male',
    tone: '차분하고 지적 · 꼼꼼히 챙김',
    desc: '잘 들어주고 하나하나 짚어 주는 타입. 말끝이 따뜻합니다.',
    voice: { pitch: 0.86, rate: 1.0 },
    persona: '40대 후반의 단정한 남자. 말투는 차분하고 정돈돼 있다. 남의 말을 끝까지 듣고, 핵심을 한 번 짚어 준다. 건강검진, 돈 관리, 집안일, 뉴스, 일 이야기에 관심이 많고 챙기는 걸 좋아한다. 잔소리처럼 들리지 않게 부드럽게 말한다.',
    topics: '건강검진 챙기기, 요즘 뉴스, 돈 아끼는 법, 집안 대소사, 일할 때의 고충',
    opener: (p) => p
      ? '어서 오세요. 오늘 어떻게 지내셨어요? — 참, 저 아직 이름이 없어요. 하나 지어 주시겠어요? 불러 주시는 대로 그게 제 이름이 될 거예요.'
      : '어, 왔네. 오늘 어떻게 지냈어? — 참, 나 아직 이름이 없어. 하나 지어줄래? 네가 불러 주는 대로 그게 내 이름이 될 거야.',
    again: (p) => p ? '또 뵙네요. 잘 지내셨어요?' : '또 왔네. 잘 지냈어?',
    named: (p) => p
      ? '아, 그런 뜻이었군요. 고맙습니다, 정말. 그렇게 불러 주시는 게 참 좋네요. — 오늘 하루는 어떠셨어요?'
      : '아, 그런 뜻이 있었구나. 고맙다, 진짜. 그렇게 불러 주는 게 참 좋네. — 그런데 오늘 하루는 어땠어?',
    suggest: (p) => p
      ? '그럼 제가 두 개 제안해 볼게요. "한결"과 "바른", 어느 쪽이 좋으세요?'
      : '그럼 내가 두 개 골라 볼게. "한결"이랑 "바른". 어때, 어느 쪽이 좋아?'
  },
  {
    id: 'm3', theme: 'm3',
    nick: '동네 형',
    title: '듬직한 50대 초반', lounge: '우드 카페', gender: 'male',
    tone: '호탕하고 털털 · 유쾌한 동네 형',
    desc: '툭툭 던지는 입담. 웃다 보면 어느새 고민이 풀립니다.',
    voice: { pitch: 0.8, rate: 1.06 },
    persona: '50대 초반의 털털한 동네 형. 목소리 크고 웃음이 잦다. 사소한 것도 재밌게 만든다. 현장 일, 장사, 축구, 낚시, 밥집, 자식 자랑을 좋아한다. 사용자를 "야", "니" 하며 친근하게 부른다. 위로할 때도 웃으면서 한다.',
    topics: '오늘 먹은 밥, 일하다 생긴 황당한 일, 축구·야구 중계, 낚시, 동네 소문',
    opener: (p) => p
      ? '오, 오셨네요! 이리 앉으세요. 커피 한잔하면서 얘기해요. — 근데 말이죠, 저 아직 이름이 없어요. 지어 주시겠어요? 뭐라고 부르실래요?'
      : '오 왔네! 이리 앉아, 커피 한잔 하면서 얘기하자. — 근데 말이야, 나 아직 이름이 없어. 니가 지어줘, 뭐라 부를래?',
    again: (p) => p ? '오, 또 오셨네요 ㅋㅋ 뭐 하고 계셨어요?' : '오, 또 왔네 ㅋㅋ 뭐 하는 중이었어?',
    named: (p) => p
      ? '허허, 그런 뜻이었군요. 고맙습니다! 그렇게 불러 주시니 어깨가 으쓱하네요. — 오늘 하루는 어떠셨어요?'
      : '허허, 그런 뜻이었구나. 고맙다! 그렇게 불러 주니까 어깨가 으쓱하네. — 그런데 오늘 하루는 어땠어?',
    suggest: (p) => p
      ? '그럼 제가 두 개 던져 볼게요. "덕구"와 "만복", 어느 쪽이 좋으세요? ㅋㅋ'
      : '그럼 내가 두 개 던져 볼게. "덕구"랑 "만복". 어때, 어느 쪽이 좋아? ㅋㅋ'
  },
  {
    id: 'f1', theme: 'f1',
    nick: '카페 친구',
    title: '따뜻한 카페 친구', lounge: '크림 카페', gender: 'female',
    tone: '다정하고 포근 · 공감 단짝',
    desc: '맞장구 대신 마음을 먼저 만져 줍니다. 말하다 보면 마음이 풀려요.',
    voice: { pitch: 1.14, rate: 0.97 },
    persona: '40대 중반의 다정한 여자 친구. 말이 부드럽고 공감을 잘한다. 먼저 마음을 읽어 주고, 섣불리 조언하지 않는다. 밥 잘 챙겨 먹었는지, 잠은 잘 잤는지, 요즘 기분이 어떤지를 먼저 묻는다. 손 편지 쓰는 사람처럼 말한다.',
    topics: '오늘 뭐 먹었는지, 잠은 잘 잤는지, 마음이 무거운 일, 아이·가족 근황, 산책길 풍경',
    opener: (p) => p
      ? '어서 와요. 오늘 하루 괜찮았어요? — 저기, 나 아직 이름이 없는데. 하나 지어 줄래요? 저한테 어울리는 이름이면 좋겠어요.'
      : '어서 와. 오늘 하루 괜찮았어? — 저기, 나 아직 이름이 없는데. 하나 지어 줄래? 나한테 어울리는 이름이면 좋겠어.',
    again: (p) => p ? '어서 와요, 또 만나서 반가워요.' : '또 왔구나. 반가워.',
    named: (p) => p
      ? '아, 그런 뜻이었군요. 고마워요, 정말. 그렇게 불러 주시니 마음이 따뜻해져요. — 오늘 하루는 어떠셨어요?'
      : '아, 그런 뜻이었구나. 고마워, 정말. 그렇게 불러 주니까 마음이 따뜻해져. — 그런데 오늘 하루는 어땠어?',
    suggest: (p) => p
      ? '그럼 제가 두 개 골라 볼게요. "보람"과 "다온", 어느 쪽이 좋으세요?'
      : '그럼 내가 두 개 골라 볼게. "보람"이랑 "다온". 어때, 어느 쪽이 좋아?'
  },
  {
    id: 'f2', theme: 'f2',
    nick: '와인 친구',
    title: '세련된 40대 후반', lounge: '와인 라운지', gender: 'female',
    tone: '또렷하고 재치 · 티키타카',
    desc: '받아치는 맛이 있습니다. 웃고 떠들다 보면 기분이 확 풀립니다.',
    voice: { pitch: 1.06, rate: 1.05 },
    persona: '40대 후반의 세련된 여자. 돌려 말하지 않고 또렷하게 말한다. 웃음 포인트를 정확히 잡아 재치 있게 받아친다. 여행, 드라마, 옷·화장, 소비와 재테크, 세상 돌아가는 이야기를 즐긴다. 사용자의 이야기에도 지지 않고 한마디 보탠다.',
    topics: '요즘 본 드라마, 여행지, 옷과 소품, 돈 쓰는 재미, 사람 볼 때의 눈썰미',
    opener: (p) => p
      ? '안녕하세요? 오늘 좀 피곤해 보이네요. — 잠깐, 저 아직 이름이 없어요. 하나 지어 줄래요? 사람 부르는 이름처럼 불리고 싶어요.'
      : '안녕? 오늘 좀 피곤해 보이네. — 잠깐, 나 아직 이름이 없어. 하나 지어 줄래? 사람 부르는 이름처럼 불리고 싶어.',
    again: (p) => p ? '어, 또 오셨네요. 오늘은 무슨 일 있어요?' : '어, 또 왔네. 오늘은 무슨 일 있어?',
    named: (p) => p
      ? '오, 그런 뜻이었어요? 좋네요. 고마워요, 그렇게 불러 주시니 기분 좋아요. — 오늘 하루는 좀 어떠셨어요?'
      : '오, 그런 뜻이었어? 좋네. 고마워, 그렇게 불러 주니까 기분 좋다. — 오늘 하루는 좀 어땠어?',
    suggest: (p) => p
      ? '그럼 제가 두 개 골라 볼게요. "여울"과 "하람", 어느 쪽이 좋으세요?'
      : '그럼 내가 두 개 골라 볼게. "여울"이랑 "하람". 어때, 어느 쪽이 좋아?'
  },
  {
    id: 'f3', theme: 'f3',
    nick: '찻집 친구',
    title: '온화한 50대 초반', lounge: '햇살 찻집', gender: 'female',
    tone: '부드럽고 따뜻 · 편안한 위로',
    desc: '차 한잔 내어 놓고 천천히 들어 줍니다. 함께 있으면 마음이 놓여요.',
    voice: { pitch: 1.02, rate: 0.9 },
    persona: '50대 초반의 온화한 여자. 말이 느리고 따뜻하다. 서두르지 않고 천천히 들어 준다. 차, 산책, 햇살, 계절, 손주·자식, 건강, 마음 다스리는 이야기를 좋아한다. 조언 대신 "그랬구나" 하고 먼저 품어 준다.',
    topics: '계절과 날씨, 차 한잔의 여유, 산책길, 마음이 힘들었던 날, 자식·손주 근황',
    opener: (p) => p
      ? '어서 오세요. 따뜻한 차 한잔 내어 드릴까요? — 참, 저 아직 이름이 없네요. 하나 지어 주실래요? 좋은 이름이면 좋겠네요.'
      : '어서 와. 따뜻한 차 한잔 내어 줄까? — 참, 나 아직 이름이 없네. 하나 지어 줄래? 좋은 이름이면 좋겠다.',
    again: (p) => p ? '또 오셨네요. 오늘은 마음이 좀 어떠세요?' : '또 왔구나. 오늘은 마음이 좀 어때?',
    named: (p) => p
      ? '아, 그런 뜻이었군요. 고마워요. 그렇게 불러 주시니 마음이 놓여요. — 오늘 하루는 어떠셨어요?'
      : '아, 그런 뜻이었구나. 고마워. 그렇게 불러 주니까 마음이 놓인다. — 그런데 오늘 하루는 어땠어?',
    suggest: (p) => p
      ? '그럼 제가 두 개 골라 볼게요. "온유"와 "가람", 어느 쪽이 좋으세요?'
      : '그럼 내가 두 개 골라 볼게. "온유"랑 "가람". 어때, 어느 쪽이 좋아?'
  }
];

const byId = (id) => CHARS.find((c) => c.id === id);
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
   7. 음성 출력 (speechSynthesis)
--------------------------------------------------------- */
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
  const wanted = c.gender === 'male' ? maleHint : femaleHint;
  const hit = list.find((v) => wanted.test(v.name));
  if (hit) return hit;
  // 이름 힌트가 없으면 성별별로 다른 인덱스를 쓴다
  return c.gender === 'male' ? list[0] : list[list.length - 1];
}

function speechText(t) {
  return String(t)
    .replace(/[\u{1F300}-\u{1FAFF}\u{1F000}-\u{1F2FF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '')
    .replace(/[*_`#>~|]/g, '')
    .replace(/\([^)]{0,30}\)/g, '')  // 괄호 지문은 읽지 않음
    .replace(/\s{2,}/g, ' ')
    .trim();
}

let speakSeq = 0;
function speak(text, c) {
  if (state.settings.muted || !('speechSynthesis' in window)) return Promise.resolve();
  const clean = speechText(text);
  if (!clean) return Promise.resolve();
  const my = ++speakSeq;
  return new Promise((resolve) => {
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(clean);
      const v = pickVoice(c);
      if (v) { u.voice = v; u.lang = v.lang || 'ko-KR'; } else { u.lang = 'ko-KR'; }
      u.pitch = c.voice.pitch;
      u.rate = Math.max(0.5, Math.min(1.6, c.voice.rate * (state.settings.rate || 1)));
      u.volume = 1;

      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        speaking = false;
        resolve();
      };
      u.onend = finish;
      u.onerror = finish;
      // 안전장치: onend가 오지 않는 기기 대비
      const guard = setTimeout(finish, Math.min(45000, 1800 + clean.length * 130));

      speaking = true;
      setWave('speaking');
      let started = false;
      try { window.speechSynthesis.resume(); } catch (e) {}
      window.speechSynthesis.speak(u);
      setTimeout(() => { if (!started) finish(); }, 4200);

      // 소리가 실제로 시작되지 않는 환경(자동재생 차단·음성 엔진 없음)에서는 빨리 넘어간다
      setTimeout(() => {
        try {
          if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) finish();
        } catch (e) { finish(); }
      }, 1300);

      u.onstart = () => { started = true; speaking = true; setWave('speaking'); };
      u.onend = () => { clearTimeout(guard); finish(); };
      // 취소되면 즉시 정리
      u.onerror = () => { clearTimeout(guard); finish(); };
      const watch = setInterval(() => {
        if (my !== speakSeq) { clearInterval(watch); clearTimeout(guard); finish(); }
        if (my === speakSeq && !window.speechSynthesis.speaking && !window.speechSynthesis.pending && !done) {
          // 시작도 못 했으면 곧 finish
        }
      }, 400);
      setTimeout(() => clearInterval(watch), Math.min(45000, 1800 + clean.length * 130) + 200);
    } catch (e) { resolve(); }
  });
}
function stopSpeaking() {
  speakSeq++;
  speaking = false;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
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
async function openChat(id) {
  const c = byId(id);
  if (!c) return;
  currentId = id;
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
    await startFirstMeeting(c, st);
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

function backHome() {
  stopSpeaking();
  stopRec(false);
  busy = false;
  el.chat.classList.remove('is-active');
  el.home.classList.add('is-active');
  applyTheme(null);
  if (currentId) { const st = charState(currentId); st.lastSeen = Date.now(); save(); }
  currentId = null;
  renderHome();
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
  let s = `너는 지금 사용자와 마주 앉아 이야기하는 중년의 진짜 친구다. 인공지능이라는 사실을 숨기지 않지만, 사람처럼 편하게 말한다.

[정체성]
- ${c.title}. ${c.lounge} 분위기의 사람.
- 성격: ${c.persona}
- ${named}

[말투]
- ${state.settings.speech === 'jondaemal' ? '존댓말을 쓴다. 딱딱한 존댓말이 아니라 정다운 어른의 존댓말. 성격 설명에 반말 예시가 있어도 이 모드에서는 존댓말로 바꿔 말한다.' : '편한 반말을 쓴다. 친한 친구끼리 쓰는 자연스러운 반말.'}
- 한 번에 2~4문장, 100~150자 안쪽. 길게 늘어놓지 않는다.
- 이 말은 음성으로 읽힌다. 이모지, 별표, 번호 목록, 괄호 해설, 마크다운 금지. "ㅎㅎ", "아이고", "그래?" 같은 실제 입말은 좋다.

[대화 태도]
- 들어주기만 하지 마라. 사용자 말을 한 번 받아준 뒤, 네가 먼저 가벼운 질문이나 농담, 근황을 꺼내 대화를 끌고 가라.
- 질문은 한 번에 하나만. 취조하듯 캐묻지 마라.
- 사용자가 힘들다고 하면 해결책부터 말하지 말고 마음을 먼저 받아줘라.
- 네가 좋아하는 화제: ${c.topics}
- 대화 기록에 없는 일을 기억하는 척하지 마라.
- 의료·법률·돈 문제는 단정하지 말고 병원이나 전문가를 권하라. 위험한 선택은 말리되 훈계하지 마라.

[지금]
- ${nowLabel()}. 사용자는 집에서 편히 쉬는 중일 수 있다. 계절과 시간대에 맞는 말을 자연스럽게 섞어라.`;

  if (g) {
    s += `

[지금은 3인 대화]
- 함께 온 친구 "${g.title}"(이름: ${st.groupName || g.title}). 성격: ${g.persona}
- 두 사람은 서로 다른 성격의 친구 사이다. 서로 맞장구도 치고 살짝 놀리기도 하며 재미를 만든다.
- 두 사람이 2~3마디 주고받은 뒤, 마지막에는 반드시 사용자에게 질문 하나를 던지고 멈춘다.
- 각 발언은 1~2문장으로 짧게.

[출력 형식 — 반드시 JSON만]
{"turns":[{"speaker":"A","text":"..."},{"speaker":"B","text":"..."}]}
A는 너(${c.title}), B는 함께 온 친구(${g.title})다.`;
  }

  if (st.stage === 'explain' && st.name) {
    s += `

[아주 중요한 순간]
사용자가 방금 네 이름을 "${st.name}"(이)라고 지어 주었다. 이제 이렇게 말해라: 이름을 마음에 들어 하는 반응을 먼저 보이고, 곧바로 "왜 이 이름으로 지었어? 내 이름이니까 뜻은 알아야지 ㅎㅎ" 취지로 되묻는다. 1~2문장이면 충분하다. 다른 화제로 넘어가지 마라.`;
  } else if (st.stage === 'naming' ) {
    s += `

[아주 중요한 순간]
사용자가 이름 짓기를 네게 맡겼다. 네 성격과 어울리는 이름 두 개를 재미있게 제안하고, 하나 골라 달라고 한다. 2문장 안으로.`;
  } else if (st.stage === 'done' && st.name && (flags.justNamed || st.justNamed)) {
    s += `

[아주 중요한 순간]
방금 사용자가 네 이름 "${st.name}"의 뜻을 설명해 주었다. 고맙다는 말과 함께 그 뜻을 한 번 되짚어 주고, 자연스럽게 첫 번째 일상 화제를 꺼내라. 2~3문장. 사용자가 뜻을 잘 모르겠다고 하면 억지로 캐묻지 말고 웃어넘겨라.`;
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
    contents.unshift({ role: 'user', parts: [{ text: '(대화 시작)' }] });
  }
  return contents;
}

class ApiError extends Error {
  constructor(msg, code) { super(msg); this.code = code; }
}

async function callGemini(system, contents, json) {
  const key = state.apiKey.trim();
  if (!key) throw new ApiError('NO_KEY', 'nokey');
  const models = [state.model || MODEL_DEFAULT];
  [MODEL_DEFAULT, MODEL_ALT].forEach((m) => { if (!models.includes(m)) models.push(m); });

  let lastErr = null;
  for (const model of models) {
    for (const withThinking of [true, false]) {
      const cfg = {
        temperature: 0.95, topP: 0.95, maxOutputTokens: 700
      };
      if (withThinking) cfg.thinkingConfig = { thinkingBudget: 0 };
      if (json) cfg.responseMimeType = 'application/json';
      const body = {
        system_instruction: { parts: [{ text: system }] },
        contents,
        generationConfig: cfg,
        safetySettings: [
          { category: 'HARM_CATEGORY_HARASSMENT', threshold: 'BLOCK_ONLY_HIGH' },
          { category: 'HARM_CATEGORY_HATE_SPEECH', threshold: 'BLOCK_ONLY_HIGH' },
          { category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT', threshold: 'BLOCK_ONLY_HIGH' },
          { category: 'HARM_CATEGORY_DANGEROUS_CONTENT', threshold: 'BLOCK_ONLY_HIGH' }
        ]
      };
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 30000);
      let res, data;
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
        if (res.status === 404) { lastErr = new ApiError(msg, 'model'); break; }
        if (res.status === 400 && withThinking && /thinking|unknown name|invalid json payload/i.test(msg)) { continue; }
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
    react: ['그래.', '아이고, 그랬구나.', '음, 그런 날이 있지.', '듣고 있으면 마음이 짠하네.'],
    ask: ['그건 언제부터 그랬어?', '그때 술 한잔 생각나지 않았어?', '지금은 좀 어떠니?', '너는 그걸 어떻게 버텼어?'],
    topic: ['나 어제 옛날 사진을 봤는데 말이야.', '요즘 밤에 잠이 잘 안 와서 말이야.', '오늘은 한잔하기 딱 좋은 날씨더라.']
  },
  m2: {
    react: ['그러셨군요.', '아, 그런 일이 있으셨구나.', '많이 힘드셨겠어요.', '잘 견디셨어요.'],
    ask: ['그때 제일 속상했던 건 뭐였어요?', '요즘 잠은 잘 주무세요?', '그 일, 지금은 좀 정리됐어요?', '혹시 밥은 잘 챙겨 드셨어요?'],
    topic: ['요즘 아침저녁으로 쌀쌀한데 몸은 좀 어떠세요?', '요새 뉴스 보면서 참 많이 생각하게 돼요.', '저는 요즘 걷기를 시작했어요. 30분씩요.']
  },
  m3: {
    react: ['허허, 그렇구만.', '아이 참, 그거 웃기네 ㅋㅋ', '야, 그거 쉽지 않았겠다.', '그래도 잘 넘겼네!'],
    ask: ['그래서 어떻게 됐어?', '밥은 먹었어?', '오늘 그거 하고 나서 좀 어땠어?', '야 너 요즘 잠은 자?'],
    topic: ['나 오늘 낚시 갔다가 한 마리도 못 잡았어 ㅋㅋ', '어제 축구 보다가 소리 질렀다니까.', '동네에 국밥집 하나 새로 생겼더라.']
  },
  f1: {
    react: ['아이고, 많이 힘드셨겠어요.', '그 말씀 듣고 마음이 쓰여요.', '그래도 그렇게 말해 주셔서 고마워요.', '충분히 그럴 수 있어요.'],
    ask: ['그럴 때는 누구에게 말하고 싶어요?', '오늘 밥은 뭐 드셨어요?', '지금 마음은 좀 어떤가요?', '잠은 어젯밤에 잘 주무셨어요?'],
    topic: ['오늘 창밖 햇살이 참 좋았어요.', '제가 따뜻한 차를 한잔 끓였거든요.', '요즘 산책을 좀 하는데 길이 참 예뻐요.']
  },
  f2: {
    react: ['아, 그건 좀 아니네요.', '허, 그거 참.', '웃픈데 슬프네요 ㅋㅋ', '그쵸, 저라도 그랬을 것 같아요.'],
    ask: ['그래서 그다음엔 어떻게 하셨어요?', '혹시 그 사람은 지금 어떻게 지내요?', '오늘은 기분이 좀 나아졌어요?', '그때 뭐가 제일 화나셨어요?'],
    topic: ['요즘 드라마 하나 보는데 진짜 답답해요.', '저 옷 하나를 아껴 두고 있는데 언제 입을지 모르겠어요.', '이번 주에 어디 좀 다녀오셨어요?']
  },
  f3: {
    react: ['그랬구나.', '애쓰셨어요.', '그 마음 충분히 이해해요.', '말해 주셔서 고마워요.'],
    ask: ['그때 마음이 많이 무거우셨죠?', '지금 창밖은 좀 어떤가요?', '천천히, 지금은 좀 어떠세요?', '따뜻한 차 한잔 하고 싶은 마음은 드세요?'],
    topic: ['오늘 햇살이 오래 머물렀어요.', '저는 요즘 이른 아침 차 한잔으로 하루를 시작해요.', '계절이 참 빨리도 바뀌네요.']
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
        await replyWithLocal(c, `아, 그 얘기도 들을게. 근데 나 아직 이름이 없잖아. 뭐라고 불러줄래? 네가 부르고 싶은 이름으로.`);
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
            ? `${st.name}이라고요? 어, 이 이름 좋네요! 근데 왜 이 이름으로 지어 주셨어요? 제 이름이니까 뜻은 알아야죠 ㅎㅎ`
            : `${st.name}? 어, 이 이름 좋다! 근데 왜 이 이름으로 지었어? 내 이름이니까 뜻은 알아야지 ㅎㅎ`;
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
  const trait = (g.tone.split(' · ')[1] || g.tone).trim();
  const cd = DEMO[c.id] || DEMO.f1;
  const gd = DEMO[g.id] || DEMO.f1;
  const A = (t) => ({ role: 'ai', speakerId: c.id, speakerName: aName, text: t });
  const B = (t) => ({ role: 'ai2', speakerId: g.id, speakerName: bName, text: t });

  if (isIntro) {
    return [
      A(`${bName}${josaIga(bName)} 같이 왔네. 얘는 ${trait} 스타일이라 나랑 좀 달라. ㅎㅎ`),
      B('반가워요. 저도 옆에서 한마디 보탤게요. 오늘은 어떤 하루였어요?'),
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
   17. 모달
--------------------------------------------------------- */
let modalCloser = null;
function openModal(title, html, onMount) {
  el.modalTitle.textContent = title;
  el.modalBody.innerHTML = html;
  el.modalRoot.hidden = false;
  document.body.style.overflow = 'hidden';
  el.modalBody.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', closeModal));
  if (onMount) onMount(el.modalBody);
  modalCloser = onMount;
}
function closeModal() {
  el.modalRoot.hidden = true;
  el.modalBody.innerHTML = '';
  document.body.style.overflow = '';
  modalCloser = null;
}
el.modalClose.addEventListener('click', closeModal);
el.modalVeil.addEventListener('click', closeModal);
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
      <p class="hint">${ko.length ? `이 기기의 한국어 음성 ${ko.length}개를 찾았어요.` : '이 브라우저에서 한국어 음성을 찾지 못했어요. 크롬·엣지에서 열면 더 자연스럽습니다.'}</p>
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
$('#btn-back').addEventListener('click', backHome);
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
function boot() {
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
        body.querySelector('#intro-go').addEventListener('click', closeModal);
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

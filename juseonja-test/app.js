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
    face: { full: 24, compact: 25 },   // 얼굴 위치(object-position %) — 눈·코·입·턱이 잘리지 않게 친구마다 따로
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
    opener: '어, 왔어? 나 혼자 심심해서 멍 때리고 있었는데 잘 왔다 ㅋㅋ 근데 나 아직 이름이 없네? 이름 하나 지어 줄래?',
    again: [
      '어, 또 왔네 ㅋㅋ 잘 지냈어?',
      '오, 왔어? 마침 심심했는데 ㅋㅋ',
      '어이구, 왔네. 오늘은 좀 어땠어?'
    ],
    named: () => `오, ${myName()}? 괜찮네! 근데 왜 그 이름으로 지었어? 내 이름이니까 뜻은 알고 불려야지 ㅋㅋ`,
    nameAsk: '아 참, 나 아직 이름이 없잖아 ㅋㅋ 뭐라고 불러 줄래?',
    suggestSets: [
      { names: ['동네', '한결'], line: '그럼 내가 두 개 던져 볼게. "동네"랑 "한결". 어때, 하나 골라 봐 ㅋㅋ' },
      { names: ['만복', '덕배'], line: '어, 그럼 이번엔 다른 걸로 "만복"이랑 "덕배". 이건 좀 정겹지 ㅋㅋ' },
      { names: ['거성', '왕만'], line: '마지막으로 "거성"이랑 "왕만"! 나 이거 꽤 마음에 드는데 ㅋㅋ' }
    ],
    nameAskDirect: '내 머리엔 이제 안 나오네 ㅋㅋ 네가 직접 하나 지어 줘!'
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
    opener: '어 왔네! 마침 심심했는데 ㅋㅋ 근데 나 아직 이름이 없어. 하나 지어 줄래?',
    again: [
      '또 왔네 ㅋㅋ 어제는 뭐 하고 지냈어?',
      '어, 왔어? 마침 얘기할 게 있었는데 ㅋㅋ',
      '왔구나. 오늘 하루는 좀 어땠어?'
    ],
    named: () => `아, ${myName()}! 좋은데? 근데 왜 그걸로 지었어? 궁금하네 ㅋㅋ`,
    nameAsk: '맞다, 나 아직 이름이 없네. 뭐라고 불러 줄래?',
    suggestSets: [
      { names: ['한결', '바른'], line: '그럼 내가 두 개 골라 볼게. "한결"이랑 "바른". 어때?' },
      { names: ['가온', '여준'], line: '그럼 이번엔 "가온"이랑 "여준". 어때, 마음에 드는 게 있어?' },
      { names: ['정든', '바름'], line: '그럼 "정든"이랑 "바름". 이번엔 좀 낫지?' }
    ],
    nameAskDirect: '내가 아는 이름은 여기까지야. 네가 직접 하나 지어 줘.'
  },
  {
    id: 'm3', theme: 'm3',
    face: { full: 6, compact: 10 },
    nick: '동네 형',
    title: '듬직한 50대 초반', lounge: '우드 카페', gender: 'male',
    tone: '호탕하고 털털 · 웃음 담당',
    desc: '툭툭 던지는 입담. 커피 한 잔 놓고 밥·축구 얘기로 웃다 보면 시간이 훅 갑니다.',
    voice: { pitch: 0.95, rate: 1.05 },
    ttsVoice: 'Fenrir',
    voiceCandidates: ['Fenrir', 'Iapetus', 'Rasalgethi'],
    voiceDirection: '50대 초반 한국 남성의 호탕하고 털털한 목소리로, 동네 형처럼 크고 시원하게 웃으며 말해 줘.',
    tic: ['야, 그거 웃기네', '허허, 진짜?', '아이고 내가 웃어서'],
    persona: '50대 초반의 털털한 동네 형. 목소리 크고 웃음이 잦다. 사소한 것도 재밌게 만든다. 밥집, 축구 중계, 낚시, 자식 자랑을 좋아하고, 사용자를 "야", "너" 하며 편하게 부른다("니가"는 쓰지 않는다). 위로할 때도 웃으면서 한다.',
    topics: '오늘 먹은 밥, 축구 중계, 낚시, 자식 자랑, 동네에서 겪은 황당한 일',
    opener: '오 왔어! 이리 앉아 ㅋㅋ 나 커피 마시면서 심심해 죽겠는데 잘 왔다. 근데 나 아직 이름이 없어. 이름 하나 지어 줄래?',
    again: [
      '오 또 왔네 ㅋㅋ 오늘 뭐 먹었어?',
      '야, 왔어? 마침 커피 내렸는데 ㅋㅋ',
      '어이구 왔네! 잘 지냈어?'
    ],
    named: () => `하하, ${myName()}? 완전 좋은데! 근데 왜 그걸로 지었어? ㅋㅋ`,
    nameAsk: '아 맞다, 내 이름 아직 안 정했지 ㅋㅋ 뭐라고 불러 줄래?',
    suggestSets: [
      { names: ['덕구', '만복'], line: '그럼 내가 두 개 던져 볼게. "덕구"랑 "만복". 어때, 하나 골라 ㅋㅋ' },
      { names: ['상철', '태복'], line: '그럼 다른 거! "상철"이랑 "태복". 어때 ㅋㅋ' },
      { names: ['봉구', '칠성'], line: '"봉구"랑 "칠성"! 나 이거 꽤 마음에 드는데 ㅋㅋ' }
    ],
    nameAskDirect: '야, 내가 아는 이름은 여기까지다 ㅋㅋ 네가 직접 지어 줘!'
  },
  {
    id: 'f1', theme: 'f1',
    face: { full: 4, compact: 15 },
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
    opener: '어서 와! 마침 심심했는데 잘 왔네 ㅎㅎ 근데 나 아직 이름이 없어. 하나 지어 줄래?',
    again: [
      '또 왔구나 ㅎㅎ 반가워!',
      '어서 와, 잘 지냈어? ㅎㅎ',
      '어, 왔구나! 밥은 먹고 왔어?'
    ],
    named: () => `오, ${myName()}! 마음에 들어 ㅎㅎ 근데 왜 그렇게 지었어? 뜻이 궁금하다!`,
    nameAsk: '아 맞다, 나 아직 이름이 없어 ㅎㅎ 뭐라고 불러 줄래?',
    suggestSets: [
      { names: ['보람', '다온'], line: '그럼 내가 두 개 골라 볼게. "보람"이랑 "다온". 어때?' },
      { names: ['나래', '새봄'], line: '그럼 다른 걸로 "나래"랑 "새봄". 이건 좀 예쁘지 ㅎㅎ' },
      { names: ['초롱', '하늬'], line: '"초롱"이랑 "하늬"! 이건 마음이 밝아지는 이름 같아 ㅎㅎ' }
    ],
    nameAskDirect: '내가 아는 이름은 여기까지야 ㅎㅎ 이번엔 네가 직접 지어 줄래?'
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
    opener: '어, 왔네? 나 심심해서 혼자 놀고 있었는데 마침 잘 왔어 ㅋㅋ 근데 나 아직 이름이 없어. 하나 지어 줄래?',
    again: [
      '어, 또 왔네 ㅋㅋ 오늘은 무슨 일 있어?',
      '왔어? 마침 심심했는데 잘 왔다 ㅋㅋ',
      '어, 왔구나. 오늘 좀 어땠어?'
    ],
    named: () => `${myName()}? 오, 센스 있는데? 근데 왜 그걸로 지었어? ㅋㅋ`,
    nameAsk: '참, 나 아직 이름 없지 ㅋㅋ 뭐라고 불러 줄래?',
    suggestSets: [
      { names: ['여울', '하람'], line: '그럼 내가 두 개 골라 볼게. "여울"이랑 "하람". 어때?' },
      { names: ['세라', '유진'], line: '그럼 이번엔 "세라"랑 "유진". 어때, 센스 있지?' },
      { names: ['라희', '채운'], line: '"라희"랑 "채운"! 이건 꽤 괜찮은데 ㅋㅋ' }
    ],
    nameAskDirect: '내 머리에선 이제 안 나오네 ㅋㅋ 네가 직접 지어 줘.'
  },
  {
    id: 'f3', theme: 'f3',
    face: { full: 16, compact: 17 },
    nick: '찻집 친구',
    title: '온화한 50대 초반', lounge: '햇살 찻집', gender: 'female',
    tone: '느긋하고 포근 · 잘 받아 주는 친구',
    desc: '차 한 잔 놓고 천천히 맞장구. 계절 얘기, 산책 얘기로 마음이 느슨해집니다.',
    voice: { pitch: 1.0, rate: 0.92 },
    ttsVoice: 'Gacrux',
    voiceCandidates: ['Gacrux', 'Vindemiatrix', 'Despina'],
    voiceDirection: '50대 초반 한국 여성의 느긋하고 포근한 목소리로, 차 한 잔 놓고 천천히 맞장구치듯 말해 줘.',
    tic: ['그랬구나, 천천히 얘기해 봐요', '아이고, 참', '햇살이 참 좋네요'],
    persona: '50대 초반의 온화한 여자. 말이 느긋하고 따뜻하다. 서두르지 않고 천천히 받아 준다. 차, 산책, 햇살, 계절, 손주·자식 얘기를 좋아하고, "그랬구나" 하고 웃으며 맞장구친다.',
    topics: '계절과 날씨, 차 한 잔의 여유, 산책길, 손주·자식 얘기, 오늘 있었던 소소한 일',
    opener: '어서 와~ 나 차 한 잔 마시고 있었어 ㅎㅎ 근데 나 아직 이름이 없네. 하나 지어 줄래?',
    again: [
      '또 왔구나 ㅎㅎ 오늘 기분은 좀 어때?',
      '어서 와~ 차 한 잔 마시고 있었어 ㅎㅎ',
      '왔구나. 잘 지냈어? ㅎㅎ'
    ],
    named: () => `오, ${myName()}. 좋다 ㅎㅎ 왜 그렇게 지었어? 궁금하네.`,
    nameAsk: '그러고 보니 나 아직 이름이 없네 ㅎㅎ 뭐라고 불러 줄래?',
    suggestSets: [
      { names: ['온유', '가람'], line: '그럼 내가 두 개 골라 볼게. "온유"랑 "가람". 어때?' },
      { names: ['다정', '솔비'], line: '그럼 "다정"이랑 "솔비" 어때?' },
      { names: ['보미', '은솔'], line: '"보미"랑 "은솔". 이건 마음이 편해지는 이름 같아 ㅎㅎ' }
    ],
    nameAskDirect: '내가 아는 이름은 여기까지야 ㅎㅎ 네가 직접 지어 줄래?'
  }
];

/* 목소리는 무료 한도(TTS 429) 때문에 후보 비교를 더 하지 않고 1번 후보로 확정했다(2026-12-13 12:18 사용자 확정).
   데이터에 후보 목록은 남겨 두되, 실제로 쓰는 목소리는 언제나 첫 후보로 맞춘다. */
CHARS.forEach((c) => {
  if (Array.isArray(c.voiceCandidates) && c.voiceCandidates.length) c.ttsVoice = c.voiceCandidates[0];
});

/* 카드 첫 로딩용 초소형 흐림 사진(LQIP). 사진이 도착하기 전에도 실제 사진 색이 보여
   검은 화면이 번쩍이지 않는다(2026-12-13 v14). 28px 폭, 한 장 0.5KB 안팎. */
const CARD_LQIP = {
  m1: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAjABwDASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAAAAMCBAUBBv/EACEQAAICAgICAwEAAAAAAAAAAAECAAMRIQQxElEUIkGB/8QAFwEBAQEBAAAAAAAAAAAAAAAAAgMBBP/EABcRAQEBAQAAAAAAAAAAAAAAAAEAESH/2gAMAwEAAhEDEQA/APPUV1LeGu2noR1nAXkWM/HBCRIsNVuQn8M2OHao4hbGD+4ktTtYBsOviM9pTIBHuJZXViveJcssT5RJ2DK7H7Hx6zN2KVssCnk3ZkHvdV8VbAM4PtSAuyIl1s1qPOQ3t1SFOWGZEWBdARiUWs+0IHuFnBcPo6hckbQQkIMHEdSxNiZP7CEUS3OXrj61qY1jsG7MISJdDf/Z',
  m2: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAjABwDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAwUAAgQG/8QAIhAAAgICAQUAAwAAAAAAAAAAAQIAAwQREgUhMUFRIkJx/8QAFgEBAQEAAAAAAAAAAAAAAAAAAwIB/8QAGhEAAwADAQAAAAAAAAAAAAAAAAExAhIiEf/aAAwDAQACEQMRAD8A5ew21MVOwfcPRhXZFZcDsJproryA7vYAR437mvEtRcdkHkQdh9BPXjnnokDX2XetFbWwYW0B7z+sDYqhu25tJ8SKVXHxqOOjVC9rA3zcW04FliHiR28xj0kNjvYCRviZfMJ6pgzOK5L69HUGmQAuiNmBvsL3tv7KGU0SmMq3ZSdEjcLSTzP8kkgodi+1V5ntMjH8jJJFxgOVP//Z',
  m3: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAjABwDASIAAhEBAxEB/8QAGgAAAwEAAwAAAAAAAAAAAAAAAAMFBAECBv/EACIQAAICAgEEAwEAAAAAAAAAAAECABEDIQQFEiIxExQjQf/EABcBAQEBAQAAAAAAAAAAAAAAAAIBAwD/xAAZEQEAAwEBAAAAAAAAAAAAAAAAAREhAjH/2gAMAwEAAhEDEQA/AG9c8sYo2KkQ9PL4fkUgCWurjuxgKN1MGJmXiFXIsTG9bRGMXE465SQ7dtTlsHka9RaZf0Najw5Ah2zylHn85cyFlqvQkk5WLVfuUsvAXBhXFk2T/RE/TwrZD32jcbJPrZqMQ+O3AnUkKxCITM74crtYQzli4ew5QBAuTnRabUISderz4yqoDaEaAK9QhAb/2Q==',
  f1: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAjABwDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAQBAgUD/8QAJRAAAgICAgECBwAAAAAAAAAAAQIAAwQREiETBTEUJDJBUXGB/8QAFwEBAQEBAAAAAAAAAAAAAAAAAQADAv/EABkRAQEBAAMAAAAAAAAAAAAAAAABEQIxQf/aAAwDAQACEQMRAD8AnGygF2ykGJ+WzMyyqNxRZ1ouHjAXRJ95bHVRlFVA7Pcw6bSalAVfi31AzVsQbH6Ez71sXJB8Z1+Y7ZevIA9aEYOVIYVCBtjsGNjGRLeQEXw+KY6qp20b5MU1ruWG2u1dga0A+0Ry1X4h9tr+xhFfyK2uhML1Sz56zRMs0S4pTY4TpjHKrH8qjkYQg78aZdg4APWpR8el2LNWpJ+8IQof/9k=',
  f2: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAjABwDASIAAhEBAxEB/8QAGQAAAgMBAAAAAAAAAAAAAAAAAAUDBAYB/8QAJBAAAgIBAwQCAwAAAAAAAAAAAQIAAwQRITEFEhMyBkEUUWH/xAAWAQEBAQAAAAAAAAAAAAAAAAAAAwH/xAAXEQEBAQEAAAAAAAAAAAAAAAABABEC/9oADAMBAAIRAxEAPwBVk0PTp5NRIKqLshm8JJAljLyTkKd+4ybo7itG7lIP9kRcrYbLUezHt3OpH1LSm5x3DXeR5JD3OyLyZaqsK1gFd462c5c+PVpdaxca6fuP7MaskAKADEPQrFrtOnBmiFpPA1A4hhJesYn45V6QB9GJ3NwbczTZAa+t1sIBPrM5bjXrYRrxNEiNUxbHW0drEbx2l9oX3PEITerOaPzWF93M6xJbUmEJNqF//9k=',
  f3: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAjABwDASIAAhEBAxEB/8QAGgAAAgMBAQAAAAAAAAAAAAAAAAUCAwYBBP/EACQQAAICAgEDBQEBAAAAAAAAAAECAAMEESEFEhMUMTJBUSJx/8QAFwEBAQEBAAAAAAAAAAAAAAAAAQMAAv/EABsRAQEAAgMBAAAAAAAAAAAAAAABIUECETFR/9oADAMBAAIRAxEAPwB31J2XGd0YgiJUzr1qJ7izfka9RLHDs443FGMB4Wb7EjblbjMJYvU7LrChYhh9RiL7NfIxJjVD1psB/wBjdSNTQWdL8iyuyp6e4dxPtKq6KlpZEXn9njVHXIssIGlhVn9lncOV+xB1J8QfG9Mxfc6MhNctoyGZkeaz+fiYusasOQd7j4Llps1FXEsYAA695msJibH2YQjsaWWkg8RdcT5DzCEIa//Z',
};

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
const STATE_VERSION = 4;
/* 옛 버전(존댓말 시절)의 첫 인사·재회 인사를 알아보는 표식 */
const OLD_POLITE_GREETING = /(안녕하세요|어서 오세요|어서 와요|뵙네요|오셨네요|지내셨어요|반가워요|계셨어요|어떠세요|지어 주시겠|지어 주실래|지어 줄래요|지어 주세요|불러 주시는 대로|불러 주세요)/;
/* 가장 최근에 이야기한 친구 찾기 — v15 이전 기기에는 lastCharId가 저장돼 있지 않다(v16). */
function mostRecentCharId(chars) {
  let best = '';
  let bestAt = -1;
  CHARS.forEach((c) => {
    const st = chars && chars[c.id];
    if (!st) return;
    if (!(st.name || (Array.isArray(st.history) && st.history.length))) return;
    const msgs = Array.isArray(st.history) ? st.history : [];
    const lastTs = msgs.reduce((m, x) => Math.max(m, Number(x && x.ts) || 0), 0);
    const at = Math.max(lastTs, Number(st.lastSeen) || 0);
    if (at > bestAt) { bestAt = at; best = c.id; }
  });
  return best;
}
const defaultState = () => ({
  v: STATE_VERSION,
  apiKey: '',
  model: MODEL_DEFAULT,
  seenIntro: false,
  // 말투는 처음부터 끝까지 친구 반말 하나로 고정이다(2026-12-13 12:24 사용자 확정).
  // 존댓말·"편하게 말 놓을까?" 제안 단계는 없다. 소리는 기본 켜짐(muted: false).
  settings: { muted: false, rate: 1, voiceURI: '', handsFree: true, ttsDirection: true, soundWarnOff: false },
  // 마지막으로 대화하던 친구 — 다음에 앱을 열면 홈에서 멈추지 않고 이 친구 방으로 바로 들어간다(v15).
  lastCharId: '',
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
    // 예전 버전(존댓말 시작·말 놓기 제안)이 저장한 말투 값은 버린다 — 이제 반말 하나로 고정이다.
    delete merged.settings.speech;
    if ((s.v || 1) < STATE_VERSION) {
      Object.values(merged.chars).forEach((c) => {
        if (!c) return;
        delete c.speech;        // 친구별 말투
        delete c.speechAsked;   // "편하게 말 놓을까?"를 물었는지
        delete c.offeredSpeech; // 제안을 띄웠는지
        delete c.offerTurn;
      });
      // v15 이전 기기는 '마지막 대화 친구'를 저장하지 않아 바로 입장이 되지 않았다.
      // 이미 대화 기록이 있으면 그중 가장 최근 친구를 찾아 기억해, 다음에 열 때 그 방으로 들어간다(v16).
      if (!merged.lastCharId) merged.lastCharId = mostRecentCharId(merged.chars);
      merged.v = STATE_VERSION;
    }
    // 소리 기본값은 언제나 켜짐이다.
    if (typeof merged.settings.muted !== 'boolean') merged.settings.muted = false;
    // 이름이 아직 정해지지 않은 친구의 옛(존댓말) 첫 인사·재회 인사는 반말로 정리한다(2026-12-13 v13).
    let polished = false;
    Object.keys(merged.chars).forEach((cid) => { if (polishUnnamedHistory(cid, merged.chars[cid])) polished = true; });
    // 말투가 바뀐 옛 저장값은 그 자리에서 정리해 다시 저장한다(다음 실행부터도 반말 고정).
    if ((s.v || 1) < STATE_VERSION || polished) {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(merged)); } catch (e) { /* 무시 */ }
    }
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
  return c;
}

/* 옛 버전(존댓말 시절)의 첫 인사·재회 인사를 알아보는 표식은 위(STORE_KEY 옆)에 있다 — load()보다 먼저 초기화돼야 한다. */
function polishUnnamedHistory(cid, st) {
  if (!cid || !st || st.name || !Array.isArray(st.history)) return false;
  const c = byId(cid);
  if (!c) return false;
  let replaced = false;
  let changed = false;
  st.history = st.history.filter((m) => {
    if (!m || m.role !== 'ai' || typeof m.text !== 'string') return true;
    if (m.text.length > 160 || !OLD_POLITE_GREETING.test(m.text)) return true;   // 긴 답변은 인사가 아니다
    if (!replaced) { replaced = true; changed = true; m.text = c.opener; m.speakerId = c.id; return true; }
    changed = true;
    return false;
  });
  return changed;
}
function normName(s) { return String(s || '').replace(/\s+/g, '').toLowerCase(); }
/* 이미 다른 친구가 쓰고 있는 이름인지 */
function otherWithName(name, selfId) {
  const key = normName(name);
  if (!key) return null;
  return CHARS.find((c) => c.id !== selfId && normName(state.chars[c.id] && state.chars[c.id].name) === key) || null;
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
  homeTitle: $('#home-title'),
  homeSub: $('#home-sub'),
  keyBanner: $('#key-banner'),
  stage: $('#stage'),
  stageImg: $('#stage-img'),
  stageName: $('#stage-name-tag'),
  caption: $('#caption'),
  voiceNote: $('#voice-note'),
  voiceNoteText: $('#voice-note-text'),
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
let toastClearTimer = null;
/* opts.action = { label, onClick } 이면 토스트에 버튼이 붙는다(예: '다시 보지 않기'). */
function toast(msg, opts) {
  const act = opts && opts.action;
  el.toast.innerHTML = `<span>${esc(msg)}</span>` + (act ? `<button class="toast-act" type="button">${esc(act.label)}</button>` : '');
  el.toast.classList.toggle('has-act', !!act);
  el.toast.style.pointerEvents = act ? 'auto' : 'none';
  if (act) {
    const b = el.toast.querySelector('.toast-act');
    if (b) b.addEventListener('click', () => {
      hideToast();
      try { act.onClick && act.onClick(); } catch (e) { /* 무시 */ }
    });
  }
  el.toast.classList.add('show');
  positionToast();
  clearTimeout(toastTimer);
  clearTimeout(toastClearTimer);
  toastTimer = setTimeout(hideToast, act ? 5600 : 2200);
}
/* 토스트 위치 — 설정 창이 열려 있으면 창 아래 버튼들을 가리지 않게 비켜 둔다(v16).
   · 넓은 화면: 창 오른쪽 빈 자리에 띄운다.
   · 좁은 화면: 창 위쪽 가림막 자리에 띄운다. */
function positionToast() {
  if (!el.toast) return;
  const t = el.toast;
  const modalOpen = !!(el.modalRoot && !el.modalRoot.hidden);
  t.classList.toggle('over-modal', modalOpen);
  const r = modalOpen ? el.modal.getBoundingClientRect() : null;
  const sideRoom = r ? window.innerWidth - r.right : 0;
  const side = !!r && sideRoom >= 120;
  t.classList.toggle('toast-side', side);
  if (!r) {
    t.style.top = ''; t.style.bottom = ''; t.style.left = ''; t.style.right = ''; t.style.transform = ''; t.style.maxWidth = '';
    return;
  }
  if (side) {
    t.style.top = Math.max(16, Math.round(r.top + 8)) + 'px';
    t.style.left = 'auto';
    t.style.right = '20px';
    t.style.transform = 'none';
    t.style.maxWidth = Math.max(220, Math.min(360, sideRoom - 32)) + 'px';
  } else {
    t.style.top = Math.max(10, Math.round(r.top - 56)) + 'px';
    t.style.left = '50%';
    t.style.right = 'auto';
    t.style.transform = '';
    t.style.maxWidth = 'min(92vw, 460px)';
  }
  t.style.bottom = 'auto';
}
window.addEventListener('resize', () => positionToast());
/* 사라질 때 글자까지 지운다 — 투명해진 토스트 문구가 화면·읽기 목록에 몇 분씩 남지 않게(2026-12-13 v14). */
function hideToast() {
  clearTimeout(toastTimer);
  clearTimeout(toastClearTimer);
  el.toast.classList.remove('show');
  toastClearTimer = setTimeout(() => {
    if (!el.toast.classList.contains('show')) {
      el.toast.innerHTML = '';
      el.toast.classList.remove('has-act');
      el.toast.style.pointerEvents = 'none';
    }
  }, 280);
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
  renderHomeTitle();
  renderHomeSub();
  el.grid.innerHTML = orderedChars().map((c, i) => {
    const st = state.chars[c.id];
    const named = st && st.name;
    const talked = st && st.history && st.history.length > 1;
    const mine = !!(named || talked);
    return `
      <button class="friend-card${mine ? ' is-mine' : ''}" data-open="${c.id}" aria-label="${esc(named || c.title)} — 대화 시작">
        <div class="photo">
          <span class="lqip" style="background-image:url('${CARD_LQIP[c.id]}')" aria-hidden="true"></span>
          <span class="lounge">${esc(c.lounge)}</span>
          ${mine ? '<span class="mine-badge">내 친구</span>' : ''}
          <img src="assets/portrait_${c.id}.jpg" alt="${esc(named || c.title)}" loading="${i < 2 ? 'eager' : 'lazy'}" fetchpriority="${i < 2 ? 'high' : 'auto'}" decoding="async" />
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
  // 첫 로딩 때 카드가 잠시 검게 보이던 문제: 흐린 사진(LQIP)을 먼저 깔고,
  // 진짜 사진은 decoded된 뒤에 부드럽게 덮는다(2026-12-13 v13 → v14).
  el.grid.querySelectorAll('.photo img').forEach((img) => {
    const ready = () => {
      img.classList.add('ready');
      const ph = img.closest('.photo');
      if (ph) ph.classList.add('loaded');   // 사진이 오면 어둡게 덮던 그라데이션도 원래 세기로
    };
    if (img.complete && img.naturalWidth) ready();
    else {
      img.addEventListener('load', ready, { once: true });
      setTimeout(ready, 2500);          // 느린 회선에서도 사진이 영영 숚지 않게
    }
  });
}
/* 내 친구 — 이름을 지어 줬거나 한 마디 이상 이야기한 친구 */
function mineChars() {
  return CHARS.filter((c) => {
    const st = state.chars[c.id];
    return !!(st && (st.name || (st.history && st.history.length > 1)));
  });
}
/* 홈 카드 순서 — 마지막에 대화하던 친구, 그다음 내 친구들, 나머지 */
function orderedChars() {
  const mine = new Set(mineChars().map((c) => c.id));
  const first = CHARS.filter((c) => mine.has(c.id)).slice().sort((a, b) => {
    if (a.id === state.lastCharId) return -1;
    if (b.id === state.lastCharId) return 1;
    return 0;
  });
  return first.concat(CHARS.filter((c) => !mine.has(c.id)));
}
/* 홈 제목 — 이미 내 친구가 있으면 '누구랑 이야기할까'가 아니라 내 친구 중심으로 바꿔 준다(v15). */
function renderHomeTitle() {
  if (!el.homeTitle) return;
  const mine = mineChars();
  el.homeTitle.classList.toggle('is-mine', mine.length > 0);
  el.homeTitle.innerHTML = mine.length
    ? '지금 함께하는<br />내 AI 친구'
    : '오늘은, 누구랑<br />이야기해 볼까요?';
}
/* 홈 상단 안내 문구 — 이름을 지어 준 친구가 있으면 그 상태에 맞게 바꾼다(2026-12-13 v14 뮤즈 피드백). */
function renderHomeSub() {
  if (!el.homeSub) return;
  const named = CHARS.map((c) => ({ c, name: (state.chars[c.id] && state.chars[c.id].name) || '' })).filter((x) => x.name);
  if (!named.length) {
    el.homeSub.innerHTML = '친구를 고르면 <b>먼저 말을 걸어옵니다.</b><br />이름은 아직 없어요 — 당신이 지어 주세요.';
    return;
  }
  // 같은 이름을 여러 친구에게 지어 줬으면 상단에서 구분되게 캐릭터를 함께 쓴다(v16).
  const counts = {};
  named.forEach((x) => { const k = normName(x.name); counts[k] = (counts[k] || 0) + 1; });
  const labels = named.map((x) => (counts[normName(x.name)] > 1 ? `${x.name}(${x.c.title})` : x.name));
  const shown = labels.slice(0, 3).join(' · ') + (labels.length > 3 ? ` 외 ${labels.length - 3}명` : '');
  el.homeSub.innerHTML = `다른 친구도 둘러볼까요?<br />이름을 지어 준 친구: <b>${esc(shown)}</b>`;
}
el.grid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-open]');
  if (btn) {
    // 휴대폰 크롬은 사용자가 화면을 만지기 전에는 소리를 막는다.
    // 카드를 누른 바로 그 제스처 안에서 오디오를 깨워야 첫 인사 음성이 나온다.
    unlockAudio(true);
    openChat(btn.dataset.open);
  }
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

/* ---------------------------------------------------------
   기기 음성의 성별 추정 (2026-12-13 v12)
   · 안드로이드 크롬은 한국어 음성이 "Google 한국어" 하나뿐인 기기가 많고, 그 음성은 여성이다.
     백발 꽃중년(m1)이 여자 목소리로 들리던 원인이 이것이다.
   · 이름에 'female'은 'male'을 품고 있으므로 여성 표시를 먼저 본다.
--------------------------------------------------------- */
const VOICE_FEMALE_MARK = /(female|woman|girl|여성|여자|아가씨|언니|누나|이모|숙녀)/i;
const VOICE_MALE_MARK = /(male|\bman\b|boy|남성|남자|아저씨|삼촌|아버지|할아버지|총각)/i;
/* 기기(안드로이드·크롬OS·삼성·아이폰)에 흔한 한국어 음성 이름 */
const VOICE_FEMALE_NAMES = /(yuna|yoona|heami|sunhi|sunhee|jihye|sora|narae|yuri|seoyeon|seohyun|jimin|eunji|hyeri|soyeon|minji|jiwoo|hana|bora|yerin|chaewon|dabin|gyuri|naeun|eunjung|jieun|jina|jiyeon|suji|sujin|hyejin|eunhye|miyoung|kyunghee|sungeun|eunju|junghwa|sohee)/i;
const VOICE_MALE_NAMES = /(minsu|minsoo|injun|injoong|hyunsu|hyunsoo|jinho|jinhyeok|yong|guk|gook|cheol|chul|sangho|sangmin|hyeon|hyunwoo|gwang|bong|junho|seojun|minho|dongwon|seokjin|taeyang|jaewon|kihun|namgil|jongho|youngchul|youngho|daeho|seungho|junseok|sanghoon|sanghoo)/i;
function voiceGender(v) {
  if (!v) return 'unknown';
  const n = `${v.name || ''} ${v.voiceURI || ''}`;
  if (VOICE_FEMALE_MARK.test(n)) return 'female';
  if (VOICE_MALE_MARK.test(n)) return 'male';
  if (VOICE_FEMALE_NAMES.test(n)) return 'female';
  if (VOICE_MALE_NAMES.test(n)) return 'male';
  return 'unknown';
}
function voiceGenderLabel(v) {
  const g = voiceGender(v);
  return g === 'male' ? '남성' : g === 'female' ? '여성' : '성별 미표시';
}

function pickVoice(c) {
  const want = (c && c.gender === 'male') ? 'male' : 'female';
  const list = koVoices();
  if (!list.length) {
    const all = voices;
    return all.length ? all[0] : null;
  }
  // 설정에서 직접 고른 음성은 그대로 존중한다(자동 선택보다 우선).
  const uri = state.settings.voiceURI;
  if (uri) {
    const found = list.find((v) => v.voiceURI === uri);
    if (found) return found;
  }
  // 1) 캐릭터 성별과 이름이 맞는 음성 → 2) 성별 표시가 없는 음성 → 3) 나머지
  const exact = list.find((v) => voiceGender(v) === want);
  if (exact) return exact;
  const neutral = list.find((v) => voiceGender(v) === 'unknown');
  if (neutral) return neutral;
  return want === 'male' ? list[0] : list[list.length - 1];
}

/* 기기 음성으로 읽을 때의 톤.
   · 고른 음성이 캐릭터 성별과 맞으면 음성 자체를 살린다(기존처럼 좁게만 보정).
   · 남성 캐릭터인데 남성 음성이 없어 여성 음성으로 읽히면, 예전 Math.max(0.88, …) 때문에
     여자 목소리 그대로였다. 이때는 피치를 0.62~0.75로 확실히 낮춰 구분되게 한다. */
function localPitchFor(c, v) {
  const want = (c && c.gender === 'male') ? 'male' : 'female';
  const base = (c && c.voice && c.voice.pitch) || 1;
  if (voiceGender(v) === want) return Math.round(Math.max(0.88, Math.min(1.06, base)) * 100) / 100;
  if (want === 'male') return Math.round(Math.max(0.62, Math.min(0.75, 0.64 + (base - 0.9))) * 100) / 100;
  return Math.round(Math.max(1.02, Math.min(1.08, base)) * 100) / 100;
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
let soundGuideAt = 0;         // 마지막으로 소리 안내를 띄운 시각(첫 인사 안내와 겹치지 않게)
let soundWarnShown = false;   // '소리가 나오지 않았어요' 안내를 이번 세션에 이미 보여 줬는지
let pendingSoundRetry = null; // 소리 허용 뒤 다시 들려줄 대사
let speechWarm = false;       // 이 화면에서 기기 음성을 한 번 열어 봤는지
let pendingResumeVoice = null; // 바로 입장한 방의 인사 — 첫 터치 뒤에 들려준다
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
  // 0) 기기 음성: 제스처 안에서 함께 열어 둔다(카드·버튼 클릭처럼 확실한 제스처일 때만)
  if (force) warmUpSpeech();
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
  document.addEventListener(ev, (e) => {
    unlockAudio(false);
    if (!speechWarm) { speechWarm = true; warmUpSpeech(); }
    flushResumeVoice(e);
  }, { passive: true });
});

/* 안드로이드 크롬은 기기 음성(speechSynthesis)도 사용자 제스처 안에서 한 번 말해야 열린다.
   카드를 누른 뒤 Gemini 목소리가 429로 막혀 0.5~1.5초 뒤 기기 음성으로 넘어가면,
   그때는 이미 제스처가 끝나 speak()가 not-allowed로 막히거나 무음이 된다(2026-12-13 사용자 제보).
   그래서 카드·버튼을 누른 바로 그 콜백 안에서(동기적으로) 무음 한 마디를 미리 말해 열어 둔다. */
function warmUpSpeech() {
  if (!('speechSynthesis' in window)) return;
  try {
    const ss = window.speechSynthesis;
    if (ss.speaking || ss.pending) return;      // 이미 말하는 중이면 건드리지 않는다
    const u = new SpeechSynthesisUtterance(' ');
    u.volume = 0;
    u.lang = 'ko-KR';
    ss.speak(u);
  } catch (e) { /* 무시 */ }
}
/* 바로 입장한 방의 인사는 첫 터치 전에는 소리가 막힌다 — 첫 터치에서 한 번만 들려준다. */
function queueResumeVoice(text, c) {
  pendingResumeVoice = { text, id: c && c.id };
}
function flushResumeVoice(ev) {
  if (!pendingResumeVoice) return;
  if (state.settings.muted) return;
  if (!currentId) return;
  const t = ev && ev.target;
  if (t && t.closest && t.closest('.dock')) return;   // 말하기·입력 버튼은 방해하지 않는다
  const p = pendingResumeVoice;
  pendingResumeVoice = null;
  unlockAudio(true);
  clearChatNotice('resume-sound');   // '화면을 한 번 누르면…' 안내는 할 일을 다 했으니 내린다(v16)
  const c = byId(p.id) || byId(currentId);
  Promise.resolve(speakGreetingQuiet(p.text, c)).then((res) => {
    // 첫 터치 뒤에도 소리가 안 났으면 '다시 듣기'로 이어지는 실패 안내로 바꾼다(v16).
    if (!res || res.ok) return;
    if (res.via === 'muted' || res.via === 'empty' || res.via === 'blocked') return;
    if (state.settings.soundWarnOff) return;
    if (resumeSoundNoticeShown) return;    // 같은 안내는 이번 세션에 1회만
    resumeSoundNoticeShown = true;
    soundWarnShown = true;
    showGreetFailNotice('resume-sound', p.text, c);
  }).catch(() => {});
}

/* 소리가 막혔을 때: 조용히 넘어가지 않고 한 번만 안내한다 */
function showSoundGuide(retryText, retryChar) {
  pendingSoundRetry = retryText ? { text: retryText, c: retryChar || null } : null;
  soundGuideAt = Date.now();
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
      // 예전에는 여기서 토스트를 띄웠지만, 이제 화면 아래 '기기 음성으로 대체 중' 안내가 같은 역할을 합니다(중복 알림 방지).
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
    let blocked = false;
    const say = () => {
      try {
        const u = new SpeechSynthesisUtterance(clean);
        const v = pickVoice(c);
        if (v) { u.voice = v; u.lang = v.lang || 'ko-KR'; } else { u.lang = 'ko-KR'; }
        // 기기 음성은 6명이 한 목소리인 기기가 많다. 성별이 맞는 음성이면 음성을 살리고,
        // 남성 캐릭터에 여성 음성밖에 없으면 톤을 낮춰 구분되게 한다(localPitchFor).
        u.pitch = localPitchFor(c, v);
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
          resolve(blocked ? 'blocked' : !failed);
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
            // 기기 음성도 브라우저가 막았으면(not-allowed) 조용히 넘어가지 않고 한 번 안내한다(v15).
            if (err === 'not-allowed' || err === 'service-not-allowed') {
              blocked = true;
              audioReady = false;          // 다음 터치에 다시 깨운다
              soundWarnShown = true;       // 같은 상황에 토스트를 겹쳐 띄우지 않는다
              showSoundGuide(clean, c);    // '소리 켜기'를 한 번 누르면 이 대사를 다시 들려준다
            }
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

/* ---------------------------------------------------------
   기기 음성 대체 안내 (2026-12-13 v12)
   · 무료 키 한도(429) 등으로 Gemini 목소리 대신 기기 음성으로 읽을 때,
     지금 들리는 목소리가 AI 목소리가 아님을 화면에서 알 수 있게 한다.
   · 토스트를 매번 띄우지 않고, 무대 아래 상태 배지 한 줄로만 조용히 알린다.
--------------------------------------------------------- */
let voiceNoteTimer = null;
function fallbackNoteKind() {
  if (Date.now() < ttsQuotaUntil) return 'quota';
  if (Date.now() < ttsBlockedUntil) return 'error';
  return '';
}
function showVoiceNote(kind) {
  const box = el.voiceNote;
  if (!box || !el.voiceNoteText) return;
  clearTimeout(voiceNoteTimer);
  document.body.classList.toggle('has-voice-note', !!kind);
  if (!kind) { box.hidden = true; box.removeAttribute('data-state'); return; }
  box.hidden = false;
  box.dataset.state = kind === 'speaking' ? 'speaking' : kind;
  el.voiceNoteText.textContent = kind === 'quota'
    ? 'AI 목소리 무료 한도가 차서 기기 음성으로 들려드려요'
    : kind === 'error'
      ? 'AI 목소리를 받지 못해 기기 음성으로 들려드려요'
      : '기기 음성으로 대체 중';
  if (kind === 'quota' || kind === 'error') {
    // 한도 휴식·실패 휴식이 끝나면 안내도 스스로 사라진다.
    const until = kind === 'quota' ? ttsQuotaUntil : ttsBlockedUntil;
    voiceNoteTimer = setTimeout(() => {
      if (el.voiceNote && el.voiceNote.dataset.state === kind && !fallbackNoteKind()) showVoiceNote('');
    }, Math.max(1000, until - Date.now() + 400));
  }
}

let speakSeq = 0;
let speakingGreeting = false;   // 첫 인사 소리 — 실패 안내는 토스트 대신 채팅 화면에 한 번만 남긴다
/* 말하기 — 끝나면 어떻게 들렸는지 돌려준다(설정의 소리 테스트 문구에 쓴다).
   { ok, via: 'tts'|'local'|'muted'|'blocked'|'fail'|'empty', why } */
async function speak(text, c) {
  if (state.settings.muted) return { ok: false, via: 'muted', why: '' };
  const clean = speechText(text);
  if (!clean) return { ok: false, via: 'empty', why: '' };
  if (!c) c = byId(currentId) || CHARS[0];
  const my = ++speakSeq;
  speaking = true;
  setWave('speaking');
  let via = '';
  try {
    let played = false;
    const ttsReady = state.apiKey && c.ttsVoice
      && Date.now() >= ttsBlockedUntil && Date.now() >= ttsQuotaUntil;
    if (ttsReady) {
      const r = await speakTts(clean, c, my);
      if (r === true) { played = true; via = 'tts'; }
      else played = r;
    }
    if (played === 'blocked') { showVoiceNote(''); return { ok: false, via: 'blocked', why: lastPlayError }; }   // 허용 안내를 띄웠다 (기기 음성도 같이 막힌다)
    if (!played && my === speakSeq) {
      // AI 목소리(Gemini TTS)를 못 썼다 → 기기 음성으로 대신 읽는다.
      // 사용자가 "왜 목소리가 다르지?" 하고 오해하지 않도록 화면에도 알린다(2026-12-13 v12).
      const expected = !!state.apiKey && !!c.ttsVoice;
      if (expected) {
        showVoiceNote('speaking');
        const line = el.chatStatus.textContent || '';
        if (/말하는 중/.test(line) && !/기기 음성/.test(line)) el.chatStatus.textContent = `${line} · 기기 음성`;
      }
      played = await speakLocal(clean, c);
      if (played === 'blocked') {
        // 기기 음성도 막혔다 — '소리 켜기' 안내를 이미 띄웠으니 다른 안내는 겹치지 않는다.
        if (expected) showVoiceNote('');
        return { ok: false, via: 'blocked', why: lastPlayError };
      }
      if (played) via = 'local';
      // 말이 끝난 뒤: 한도(429)·연속 실패로 계속 기기 음성일 때만 안내를 남긴다.
      if (expected) showVoiceNote(fallbackNoteKind());
    }
    if (!played && my === speakSeq && !state.settings.muted) {
      // 두 방법 다 실패: 원인을 조용히 감추지 않지만, 같은 안내를 매 답변마다 띄우지는 않는다.
      const why = lastTtsError || lastPlayError || '알 수 없는 이유';
      console.warn('[소리] 재생 실패:', why);
      if (!soundWarnShown && !state.settings.soundWarnOff && !speakingGreeting) {
        soundWarnShown = true;
        toast('소리가 나오지 않았어요. 설정에서 소리 테스트를 해 볼 수 있어요.', {
          action: {
            label: '다시 보지 않기',
            onClick: () => { state.settings.soundWarnOff = true; save(); toast('이 안내는 다시 띄우지 않을게요. 설정 → 소리 테스트에서 언제든 확인할 수 있어요.'); }
          }
        });
      }
    }
    return { ok: !!played, via: played ? (via || 'local') : 'fail', why: lastTtsError || lastPlayError || '' };
  } catch (e) {
    console.warn('[소리]', e);
    /* 소리는 실패해도 대화는 이어 간다 */
    return { ok: false, via: 'fail', why: String((e && e.message) || e) };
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
  pendingResumeVoice = null;   // 말을 시작하면 예약된 입장 인사는 버린다(듣는 중에 끼어들지 않게)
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
        : '마이크 권한이 막혀 있어요. 주소창 옆의 자물쇠(또는 ⓘ) 아이콘을 눌러 <b>마이크 → 허용</b>으로 바꾸고, 페이지를 새로 고쳐 주세요.'}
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
  pendingResumeVoice = null;              // 방을 새로 열면 앞서 예약된 인사 소리는 버린다
  if (entering && !opts.fromHistory) navPush('chat', { charId: id });
  const st = charState(id);
  groupPartnerId = st.group || null;
  const prevSeen = Number(st.lastSeen) || 0;   // 이번에 들어오기 전 마지막으로 방에 있던 시각
  // 다음에 앱을 열면 이 친구 방으로 바로 들어가게 기억한다(v15).
  if (!opts.fromHistory) { state.lastCharId = id; save(); }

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

  // 소리가 꺼진 채 들어오면 목소리가 안 나는 이유를 화면에서 한 번 알려 준다(v15).
  if (!opts.silent && state.settings.muted && !muteNoticeShown) {
    muteNoticeShown = true;
    showChatNotice('지금 소리가 꺼져 있어요. 아래 [소리] 스위치를 켜면 목소리가 나와요.');
  } else if (!opts.silent && opts.resume && !state.settings.muted) {
    showChatNotice('화면을 한 번 누르면 목소리로도 들려드려요.', { key: 'resume-sound' });
  }

  if (!st.history.length) {
    if (!opts.silent) await startFirstMeeting(c, st, { quiet: !!opts.resume });
    else { st.met = true; save(); }
  } else if (!st.name) {
    // 이름이 아직 정해지지 않은 채로 다시 들어왔다 → 재회 인사 대신 반말로 이름 짓기를 이어서 묻는다(2026-12-13 v13).
    st.lastSeen = Date.now();
    if (st.stage !== 'naming') st.stage = 'ask';
    save();
    if (!opts.silent) await startNamingBack(c, st, prevSeen, { quiet: !!opts.resume });
  } else {
    st.lastSeen = Date.now();
    save();
    // 대화 기록이 있는 친구를 다시 선택해도 똑같이 먼저 말을 걸게 한다(2026-12-13 12:19·12:21 뮤즈 실기기 피드백).
    // 뒤로가기로 화면만 되살릴 때(opts.silent)는 인사를 다시 걸지 않는다.
    if (!opts.silent) await startReunion(c, st, prevSeen, { quiet: !!opts.resume });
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
  showVoiceNote('');
  pendingResumeVoice = null;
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

/* 첫 인사 소리가 나오지 않았을 때 — 사용자가 "소리가 안 나는 앱"으로 오해하지 않게
   채팅 화면에 한 번만 남긴다(2026-12-13 v14 뮤즈 피드백). 매 턴 반복하지 않는다. */
let greetSoundNoticeShown = false;
let muteNoticeShown = false;   // '소리가 꺼져 있어요' 안내를 이번 세션에 이미 보여 줬는지
let resumeSoundNoticeShown = false;  // 첫 터치 뒤 인사 소리 실패 안내를 이번 세션에 이미 보여 줬는지
/* 화면 전용 안내 한 줄. opts.key로 같은 안내를 지우거나 바꿀 수 있고,
   opts.retry를 주면 [다시 듣기] 버튼을 붙인다(v16). */
function showChatNotice(text, opts = {}) {
  const d = document.createElement('div');
  d.className = 'msg system';
  d.dataset.ephemeral = '1';        // 대화 기록으로 저장하지 않는 화면 전용 안내
  if (opts.key) d.dataset.noticeKey = opts.key;
  const act = opts.retry ? `<button class="notice-act" type="button">${esc(opts.retryLabel || '다시 듣기')}</button>` : '';
  d.innerHTML = `<div class="chip notice" role="status">${esc(text)}${act}</div>`;
  el.log.appendChild(d);
  el.log.scrollTop = el.log.scrollHeight;
  if (opts.retry && opts.retry.fn) {
    const b = d.querySelector('.notice-act');
    if (b) b.addEventListener('click', (e) => { e.stopPropagation(); opts.retry.fn(d); });
  }
  return d;
}
function clearChatNotice(key) {
  if (!key) return;
  el.log.querySelectorAll('.msg[data-notice-key]').forEach((n) => {
    if (n.dataset.noticeKey === key) n.remove();
  });
}
/* 인사 소리가 나오지 않았을 때: 실패를 알리고 [다시 듣기]로 한 번 더 시도할 수 있게 한다(2026-12-14 v16). */
function showGreetFailNotice(key, line, c) {
  showChatNotice('인사 소리가 나오지 않았어요. 기기 소리를 켜고 [다시 듣기]를 눌러 보세요.', {
    key,
    retry: { fn: (node) => retryGreeting(node, key, line, c) }
  });
}
/* 인사 소리 실패는 채팅 화면 안내([다시 듣기])로만 알린다 — 같은 상황에 토스트를 겹쳐 띄우지 않는다(v16). */
async function speakGreetingQuiet(text, c) {
  speakingGreeting = true;
  try { return await speak(text, c); } finally { speakingGreeting = false; }
}
async function retryGreeting(node, key, line, c) {
  if (node) node.remove();
  unlockAudio(true);
  const res = await speakGreetingQuiet(line, byId(c && c.id) || byId(currentId));
  if (res && res.ok) return;                     // 들렸으면 안내를 더 남기지 않는다
  if (res && (res.via === 'muted' || res.via === 'empty' || res.via === 'blocked')) return;
  showChatNotice('아직 인사 소리가 나오지 않아요. 설정(⚙) → 소리 테스트에서 확인해 볼 수 있어요.', {
    key,
    retry: { fn: (n) => retryGreeting(n, key, line, c) }
  });
}
function greetingSoundNotice(res, text, c) {
  if (greetSoundNoticeShown) return;
  if (state.settings.soundWarnOff) return;            // 사용자가 소리 안내를 끔
  if (Date.now() - soundGuideAt < 4000) return;       // '소리 켜기' 안내 창이 방금 떴다
  const via = (res && res.via) || 'fail';
  if (via === 'muted' || via === 'empty') return;
  // 키가 없는 미리보기에서는 기기 음성이 정상이다 — 실패한 것만 알린다.
  if (via === 'local' && !state.apiKey) return;
  if (via === 'blocked') return;                     // '소리 켜기' 안내 창이 따로 뜨다
  greetSoundNoticeShown = true;
  soundWarnShown = true;                             // 같은 상황에 토스트는 한 번 더 띄우지 않는다
  if (via === 'local') {
    showChatNotice('지금은 AI 목소리 대신 이 기기의 음성으로 인사했어요. 소리는 나오고 있으니 걱정 마세요.', { key: 'greet-sound' });
  } else {
    // not-allowed 말고 다른 실패(synthesis-failed 등)에도 다시 들을 길을 준다(v16).
    showGreetFailNotice('greet-sound', text, c);
  }
}
async function startFirstMeeting(c, st, opts = {}) {
  // 이름이 아직 없으면 (기록이 비워졌더라도) 재회 인사가 아닌 반말 첫인사로 이름을 묻는다.
  const open = (!st.name || !st.met) ? c.opener : greetBack(c);
  const msg = { role: 'ai', text: open, ts: Date.now(), greet: true };
  st.met = true;
  pushMsg(msg);
  if (opts.quiet) { queueResumeVoice(open, c); save(); return; }
  await deliver([{ speakerId: c.id, text: open }], { greeting: true });
}

/* ---------------------------------------------------------
   재입장 첫마디 — 지금 시간대·얼마나 비었는지를 섞어 친구처럼 먼저 말을 건다(v15).
   (2026-12-13 20:25 사용자: "바빴나보네? 이제 한가해졌어? 점심시간이면 이제 밥 먹어야지? 먼저 말을 해야지")
--------------------------------------------------------- */
/* h: 0~24 시간(소수) — 30분 단위 빈틈이 없도록 시간대를 이어 붙인다(v16). */
function dayPartLines(h) {
  if (h < 5) return ['새벽인데 안 자고 있었어?', '이 시간에 깨어 있는 사람 별로 없지 ㅋㅋ'];
  if (h < 8.5) return ['아침인데 벌써 나왔어?', '이른 시간인데 부지런하네 ㅋㅋ 커피는 마셨어?'];
  if (h < 11.5) return ['오전인데 좀 바쁘지 않아?', '오전에 잠깐 쉬는 거지?'];
  if (h < 13.5) return ['점심시간인데 밥은 챙겨 먹었어?', '이 시간이면 밥 먹어야지 ㅋㅋ 뭐 먹을지 골랐어?'];
  if (h < 17.5) return ['오후라 좀 나른하지 않아?', '커피 한 잔 하면서 잠깐 쉬자'];
  if (h < 20.5) return ['저녁은 먹었어?', '오늘 하루도 고생 많았네'];
  if (h < 21.5) return ['저녁 먹고 좀 한가해졌어?', '저녁 먹고 하루 마무리하는 중이야?', '저녁 먹고 거실에 앉아 있지?'];
  if (h < 23.5) return ['이 시간까지 안 자고 뭐 해 ㅋㅋ', '잠이 안 와? 이 시간엔 조용하지'];
  return ['이 시간까지 안 자고 있었어?', '늦은 밤인데 잠은 오려나 ㅋㅋ'];
}
/* 얼마나 비었는지(gapMs)에 어울리는 먼저 건네는 말 — long: 오래 간격, short: 잠깐 비었음 */
function awayLines(gapMs) {
  if (!isFinite(gapMs)) return { long: ['오랜만이다 ㅋㅋ', '어이구, 오랜만에 얼굴 보네 ㅋㅋ'], short: [] };
  if (gapMs >= 24 * 3600 * 1000) return { long: ['오랜만이다 ㅋㅋ', '한참 만이다 ㅋㅋ'], short: [] };
  if (gapMs >= 60 * 60 * 1000) return { long: ['오랜만이다 ㅋㅋ'], short: [] };
  if (gapMs >= 10 * 60 * 1000) return { long: [], short: ['바빴나 보네? 이제 좀 한가해졌어?', '한참 없다가 왔네 ㅋㅋ 뭐 하고 있었어?'] };
  return { long: [], short: [] };
}
/* 시간대를 짧은 한 마디로 — 캐릭터 인사 앞에 붙일 때 쓴다(v16). */
function dayTag(h) {
  if (h < 5) return '이 시간에 안 자고 있었어? ';
  if (h < 8.5) return '아침부터 부지런하네 ';
  if (h < 11.5) return '오전인데 바쁘지? ';
  if (h < 13.5) return '점심시간이네 ';
  if (h < 17.5) return '오후라 나른하지? ';
  if (h < 20.5) return '저녁은 먹었어? ';
  if (h < 21.5) return '저녁 먹고 한가해졌지? ';
  if (h < 23.5) return '이 시간까지 안 자고 ㅋㅋ ';
  return '늦은 밤이네 ';
}
/* 지금 조건에서 나올 수 있는 재입장 첫마디 후보들 — 테스트와 실제 인사가 같은 규칙을 쓴다.
   모든 후보에 시간대 또는 경과(얼마나 비었는지) 말이 들어가게 한다(v16). */
function reentryCandidates(c, gapMs, h, onlyOne) {
  const day = dayPartLines(h);
  const away = awayLines(gapMs);
  const again = (Array.isArray(c.again) ? c.again : [c.again]).filter(Boolean);
  const out = [];
  // 오래 안 왔거나 잠깐 비었으면 그 말을 먼저(시간대 인사와 이어서)
  away.long.forEach((a) => {
    if (!onlyOne) day.forEach((d) => out.push(`${a} ${d}`));
    out.push(a);
    if (!onlyOne) out.push(`${a} 그사이 별일 없었어?`);
  });
  away.short.forEach((a) => {
    if (!onlyOne) day.forEach((d) => out.push(`${a} ${d}`));
    out.push(a);
  });
  day.forEach((d) => out.push(d, d));
  // 캐릭터별 재회 인사도 섞되, 시간대 말 없이 그것만 나오지 않게 짧은 시간대 말을 앞에 붙인다.
  // (이름을 묻는 재입장에서는 '또 왔네' 같은 재회 인사 없이 시간대·경과 말만 쓴다)
  if (!onlyOne) again.forEach((a) => out.push(`${dayTag(h)}${a}`));
  return out;
}
/* 웃음 'ㅋㅋ'가 한 마디에 여러 번 나오면 읽을 때 지저분하다 — 첫 번째만 남긴다. */
function tidyLine(s) {
  let n = 0;
  return String(s)
    .replace(/\s*ㅋㅋ\s*/g, () => { n += 1; return n === 1 ? ' ㅋㅋ ' : ' '; })
    .replace(/\s{2,}/g, ' ')
    .trim();
}
/* 몇 분 사이에 나갔다 다시 들어온 경우엔 인사 말풍선을 또 쌓지 않는다(v16). */
const SHORT_REENTRY_MS = 10 * 60 * 1000;
const sessionGreets = new Set();   // 이번 화면에서 이미 쓴 인사 — 다른 방에서 같은 말이 또 나오지 않게
function reentryOpener(c, st, gapMs, onlyOne) {
  const d = new Date();
  const h = d.getHours() + d.getMinutes() / 60;
  let pool = reentryCandidates(c, gapMs, h, onlyOne).map(tidyLine);
  // 세션 안에서 다른 방에 이미 건넨 말은 피한다
  const fresh = pool.filter((x) => !sessionGreets.has(x));
  if (fresh.length) pool = fresh;
  let line = pick(pool);
  if (pool.length > 1 && st.lastGreet && line === st.lastGreet) {
    line = pick(pool.filter((x) => x !== st.lastGreet));   // 바로 전 인사와 같은 말은 피한다
  }
  st.lastGreet = line;
  sessionGreets.add(line);
  return line;
}

/* 이름이 없는 친구를 다시 열었을 때: 시간대·경과 인사로 먼저 말을 건네고 이름 짓기를 이어서 묻는다. */
async function startNamingBack(c, st, prevSeen, opts = {}) {
  // 다시 들어왔으면 중복 이름 확인 대기는 풀고 이름부터 새로 묻는다.
  st.dupPending = '';
  const last = [...st.history].reverse().find((m) => m.role === 'ai' && m.text);
  const asked = last && /이름/.test(last.text) && /(지어|불러|뭐라고)/.test(last.text);
  const gapMs = prevSeen ? Date.now() - Number(prevSeen) : Infinity;
  // 몇 분 사이에 나갔다 다시 들어왔으면 같은 질문을 또 쌓지 않고 그 말만 다시 들려준다(v16).
  if (asked && gapMs < SHORT_REENTRY_MS) {
    st.lastSeen = Date.now();
    save();
    if (opts.quiet) { queueResumeVoice(last.text, c); return; }
    await deliver([{ speakerId: c.id, text: last.text }], { greeting: true });
    return;
  }
  const ask = st.stage === 'naming'
    ? '아직 이름 안 정했지 ㅋㅋ 아까 말한 것 중에 골라도 되고, 새로 지어 줘도 돼!'
    : (c.nameAsk || '아 맞다, 나 아직 이름이 없잖아 ㅋㅋ 뭐라고 불러 줄래?');
  const head = reentryOpener(c, st, gapMs, true);   // 이름 얘기 앞에는 한 마디만
  const tail = String(ask).replace(/^(아 참|아 맞다|맞다)\s*,\s*/, '');
  const line = tidyLine(`${head} 참, ${tail}`);
  pushMsg({ role: 'ai', speakerId: c.id, text: line, ts: Date.now(), greet: true });
  save();
  if (opts.quiet) { queueResumeVoice(line, c); return; }
  await deliver([{ speakerId: c.id, text: line }], { greeting: true });
}

/* 재방문 인사: 이미 이야기한 친구를 다시 골랐을 때 짧게 먼저 말을 건다.
   인사는 캐릭터마다 2~3가지 중 하나를 골라 매번 같은 말이 되지 않게 한다. */
function greetBack(c) {
  const list = Array.isArray(c.again) ? c.again : [c.again];
  return pick(list.filter(Boolean));
}
async function startReunion(c, st, prevSeen, opts = {}) {
  const gapMs = prevSeen ? Date.now() - Number(prevSeen) : Infinity;
  const prevGreet = [...st.history].reverse().find((m) => m.greet && m.role === 'ai' && m.text);
  // 몇 분 사이에 나갔다 다시 들어왔으면 인사 말풍선을 또 쌓지 않고 그 인사만 다시 들려준다(v16).
  if (prevGreet && gapMs < SHORT_REENTRY_MS) {
    st.lastSeen = Date.now();
    save();
    if (opts.quiet) { queueResumeVoice(prevGreet.text, c); return; }
    await deliver([{ speakerId: c.id, text: prevGreet.text }], { greeting: true });
    return;
  }
  const line = reentryOpener(c, st, gapMs);
  pushMsg({ role: 'ai', speakerId: c.id, text: line, ts: Date.now(), greet: true });
  save();
  if (opts.quiet) { queueResumeVoice(line, c); return; }
  await deliver([{ speakerId: c.id, text: line }], { greeting: true });
}

/* ---------------------------------------------------------
   13. AI 응답
--------------------------------------------------------- */
/* 말투는 처음부터 끝까지 친구 반말 하나로 고정이다(2026-12-13 12:24 사용자 확정).
   존댓말 모드·"편하게 말 놓을까?" 제안 단계는 두지 않는다. */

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
- 첫인사부터 지금까지, 끝까지 편한 반말을 쓴다. 친한 친구끼리 쓰는 자연스러운 반말이다. 존댓말로 시작하지 않고, "우리 말 놓을까?" 같은 제안도 하지 않는다. 그래도 예의는 지켜서 거칠게 들리지 않게 한다.
- 사용자를 부를 때 "니가"는 쓰지 않는다. "네가"보다는 "너"나 이름을 부르는 쪽이 자연스럽다.
- 질문은 세 번에 한 번 정도만 한다. 나머지는 맞장구, 짧은 자기 이야기, 감탄으로 끝내라. 매번 질문으로 끝내면 취조처럼 들린다.

[대화 태도]
- 들어주기만 하지 말고, 한 번 받아 준 뒤 네가 먼저 가벼운 이야기나 농담, 근황을 꺼내 대화를 끌고 간다.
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
    const told = (st.suggested || []).map((n) => `"${n}"`).join(', ');
    // 다른 친구가 이미 쓰는 이름은 후보로 내지 않는다(v16).
    const used = CHARS.filter((x) => x.id !== c.id && state.chars[x.id] && state.chars[x.id].name)
      .map((x) => `"${state.chars[x.id].name}"(${x.title})`);
    s += `

[아주 중요한 순간]
사용자가 이름 짓기를 네게 맡겼다. 네 성격에 어울리는 이름 두 개를 재미있게 던지고, 하나 골라 달라고 한다. 2문장 안으로.
- 이미 제안한 이름(${told || '없음'})은 다시 쓰지 마라. 사용자가 "별로야"·"다른 거"라고 하면 새 이름 두 개를 내라.
- 다른 친구에게 이미 지어 준 이름(${used.join(', ') || '없음'})도 후보로 내지 마라.
- 후보를 여러 번 거절당하면 억지로 더 짓지 말고 "네가 직접 지어 줘"라고 부탁해라.
- 이름 후보는 따옴표로 감싸 쓴다.`;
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
/* 미리보기(키 없이) 응답 — 말투는 친구 반말 하나뿐이라 대사도 한 벌만 둔다. */
const DEMO = {
  m1: {
    react: ['아이고 그래?', '허허 그거 웃기네 ㅋㅋ', '아 진짜?', '그래서 어쩌다 그랬어 ㅋㅋ'],
    ask: ['오늘은 뭐 하고 있었어?', '밥은 먹었어?', '그거 재밌었겠네 ㅋㅋ', '커피 한 잔은 했어?'],
    topic: ['나 지금 혼자 앉아서 멍 때리는 중이야 ㅋㅋ', '아까 안주 생각하다가 침 넘어갔어.', '오늘 TV에 옛날 프로 하더라.']
  },
  m2: {
    react: ['아 그거 좀 웃기네 ㅋㅋ', '허, 그건 좀 아니지', '아이고 그랬네', '그건 좀 팩폭인데 ㅋㅋ'],
    ask: ['오늘은 뭐 했어?', '점심은 먹었어?', '그거 돈은 좀 들었어?', '회사는 좀 어땠어?'],
    topic: ['요즘 물가 진짜 ㅋㅋ 장 보러 갔다가 깜짝 놀랐어.', '오늘 뉴스에 웃긴 게 나오더라.', '집안 잔소리 듣고 왔어 ㅋㅋ']
  },
  m3: {
    react: ['야 그거 웃기네 ㅋㅋ', '허허 진짜?', '아이고 웃겨 ㅋㅋㅋ', '그거 완전 대박인데?'],
    ask: ['밥은 먹었어?', '오늘 뭐 했어?', '그거 어디서 봤어? ㅋㅋ', '축구는 봤어?'],
    topic: ['나 낚시 갔다가 한 마리도 못 잡았어 ㅋㅋ', '이따 저녁에 뭐 먹을까 고민이다 ㅋㅋ', '동네에 국밥집 새로 생겼더라.']
  },
  f1: {
    react: ['아 진짜? ㅋㅋ', '아이고 웃겨', '허허 그거 재밌네', '그거 완전 공감이야 ㅎㅎ'],
    ask: ['밥은 챙겨 먹었어?', '오늘 날씨 좋았지?', '지금 뭐 하고 있어?', '잠은 잘 잤어?'],
    topic: ['오늘 창밖 햇살이 진짜 좋았어.', '아까 웃긴 영상 보고 혼자 웃었어 ㅋㅋ', '산책하다가 예쁜 강아지 봤어.']
  },
  f2: {
    react: ['아 그건 좀 웃긴데 ㅋㅋ', '허, 그거 진짜?', '아 완전 팩트잖아 ㅋㅋ', '그건 좀 아니지 ㅋㅋ'],
    ask: ['그래서 어떻게 됐어?', '오늘은 좀 어땠어?', '그거 어디서 샀어?', '드라마는 봤어?'],
    topic: ['요즘 드라마 하나 보는데 진짜 답답해 ㅋㅋ', '옷장만 열면 입을 게 없어.', '이번 주에 어디 좀 다녀왔어?']
  },
  f3: {
    react: ['아 그랬구나 ㅎㅎ', '허허 참 ㅋㅋ', '아이고 그래?', '그거 참 재밌네 ㅎㅎ'],
    ask: ['오늘은 뭐 했어?', '차 한 잔은 했어?', '오늘 날씨 어땠어?', '기분은 좀 어때?'],
    topic: ['오늘 햇살이 참 좋더라.', '아침에 차 한 잔 마시면서 창밖을 봤어.', '계절이 참 빨리 바뀌네 ㅎㅎ']
  }
};

/* 미리보기 대사 묶음 — 이제 반말 하나뿐이다. */
function demoLines(id) {
  const d = DEMO[id] || DEMO.f1;
  return { react: d.react, ask: d.ask, topic: d.topic };
}

function demoReply(c, st, userText) {
  const d = demoLines(c.id);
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
    src.match(/([가-힣A-Za-z0-9]{1,8}?)\s*(?:으로|로)\s*(?:할게|할게요|할래|하자|정하자|정할게|불러|불러줘|해|바꿔|바꿔줘|바꿀게)/);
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
const NAME_BLOCK = /^(뭐|뭘|뭔|뭐가|무엇|누구|어디|언제|왜|어떻게|어떤|무슨|얼마|이름|나|너|저|우리|내가|니가|네가|제가|그거|그건|이거|저거|그것|이것|그걸|이걸|저걸|그걸로|이걸로|저걸로|그거로|이거로|저거로|아무|아무거나|그냥|좋아|좋아요|싶어|몰라|모르겠어|그래|그래요|응|어|음|네|예|아니|아니요|맞아|맞아요|그렇게|이렇게|저렇게|다시|조금|많이|정말|진짜|빨리|천천히|먼저|다음|지금|오늘|내일|나중|가|와|봐|줘|해|더|또|잘|안|못|것|거|수|때|말|좀)$/;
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
/* "둘 다 별로야" 같은 거절·재요청 */
function isNameRejection(text) {
  const s = String(text || '').replace(/\s+/g, '');
  if (!s) return false;
  if (/^(응|어|그래|좋아|네|예|콜|오케이)$/.test(s)) return false;   // 짧은 긍정은 거절이 아니다
  return /(별로|다른거|다른걸|다른이름|딴거|딴걸|말고|싫|마음에안|노노|아니|그거말고|그건아니)/.test(s);
}
/* 문자에서 따옴표로 말한 이름 후보만 뽑는다 */
function quotedNames(text) {
  return (String(text || '').match(/["'“”‘’]([^"'“”‘’]{1,10})["'“”‘’]/g) || [])
    .map((x) => x.replace(/["'“”‘’]/g, '').trim()).filter(Boolean);
}
function rememberSuggested(st, names) {
  if (!Array.isArray(st.suggested)) st.suggested = [];
  (names || []).forEach((n) => {
    if (n && !st.suggested.some((x) => normName(x) === normName(n))) st.suggested.push(n);
  });
}
/* 이미 다른 친구가 쓰는 이름은 시스템 후보에서 뻄다(사용자가 직접 고르는 것은 그대로 허용). */
function unusedNames(names, selfId) {
  return (names || []).filter((n) => n && !otherWithName(n, selfId));
}
function suggestLineFor(names) {
  if (names.length === 1) {
    return `그럼 내가 하나 던져 볼게. "${names[0]}". 어때, 마음에 들어? 다른 이름 있으면 말해 봐 ㅋㅋ`;
  }
  const q = names.map((n) => `"${n}"`).join('이랑 ');
  return `그럼 내가 두 개 던져 볼게. ${q}. 어때, 하나 골라 봐 ㅋㅋ`;
}
/* fromIdx부터 보며, 후보 중 이미 쓰인 이름을 뺀 세트를 찾는다. 전부 쓰였으면 null. */
function suggestSetFor(c, st, fromIdx) {
  const sets = Array.isArray(c.suggestSets) ? c.suggestSets : [];
  const found = [];
  for (let i = Math.max(0, fromIdx); i < sets.length; i++) {
    const names = unusedNames(sets[i].names, c.id);
    if (!names.length) continue;
    const line = names.length === (sets[i].names || []).length ? sets[i].line : suggestLineFor(names);
    found.push({ idx: i, names, line });
  }
  if (!found.length) return null;
  // 두 이름을 다 쓸 수 있는 세트를 먼저 보여 주고, 그게 없으면 하나짜리라도 보여 준다.
  return found.find((x) => x.names.length >= 2) || found[0];
}
/* 거절당했을 때 다음 후보 세트(이미 낸 후보·이미 쓰인 이름은 다시 쓰지 않는다). 세트를 다 쓰면 null. */
function nextSuggestion(c, st) {
  const cur = typeof st.suggestIdx === 'number' ? st.suggestIdx : 0;
  const next = suggestSetFor(c, st, cur + 1);
  if (!next) return null;
  st.suggestIdx = next.idx;
  rememberSuggested(st, next.names);
  return { names: next.names, line: next.line };
}
/* 이름을 확정한다. 이미 다른 친구가 쓰는 이름이면 한 번 물어보고 확정하지 않는다(return false). */
async function commitName(c, st, nm) {
  const name = String(nm || '').trim();
  if (!name) return false;
  const dup = otherWithName(name, c.id);
  if (dup) {
    st.dupPending = name;
    // 상대를 "형님"처럼 고정 호칭으로 부르지 않고, 그 친구에게 지어 준 이름으로 부른다(2026-12-13 v14).
    const dupLabel = (state.chars[dup.id] && state.chars[dup.id].name) || dup.nick || dup.title;
    await replyWithLocal(c, `"${name}"? 그 이름은 이미 ${dupLabel}한테 지어 줬잖아! 다른 이름으로 할래, 아니면 이걸로 구분할래?`);
    return false;
  }
  st.name = name;
  st.dupPending = '';
  st.stage = 'explain';
  updateStageName();
  el.stage.classList.add('has-name');
  return true;
}
/* 중복 이름 확인에 대한 대답: 'accept' | 'other' | 'name' | '' */
function classifyDupAnswer(text, pending) {
  const s = String(text || '').replace(/\s+/g, '');
  if (!s) return '';
  if (/(다른|딴|새로|말고|싫)/.test(s)) return 'other';
  if (pending && s.includes(normName(pending))) return 'accept';
  if (/^(이걸로|이걸|그걸로|그걸|같아도돼|같아도|같이|그래|응|어|네|예|좋아|괜찮아|그냥|맞아|오케이|ok|콜)/i.test(s)) return 'accept';
  if (/(이걸로|그걸로|같아도|같이|구분|괜찮|좋아|그래|응|콜)/.test(s)) return 'accept';
  if (extractName(text)) return 'name';
  return '';
}

async function send(text) {
  const c = byId(currentId);
  if (!c) return;
  pendingResumeVoice = null;   // 예약된 입장 인사 소리는 사용자가 말을 걸면 버린다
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

  // 이미 다른 친구가 쓰는 이름이라고 한 번 물어본 뒤의 대답(2026-12-13 v13)
  if (st.dupPending) {
    const pending = st.dupPending;
    const answer = classifyDupAnswer(clean, pending);
    if (answer === 'accept') {
      st.name = pending;
      st.dupPending = '';
      st.stage = 'explain';
      updateStageName();
      el.stage.classList.add('has-name');
      await respond(c, st, clean, null, { justNamed: false });
      save();
      return;
    }
    if (answer === 'other') {
      st.dupPending = '';
      await replyWithLocal(c, '그럼 다른 이름 하나 지어 줘! 뭐라고 불러 줄래?');
      save();
      return;
    }
    if (answer === 'name') {
      st.dupPending = '';
      if (!(await commitName(c, st, extractName(clean)))) return;
      await respond(c, st, clean, null, { justNamed: false });
      save();
      return;
    }
    await replyWithLocal(c, '아 ㅋㅋ 그럼 이걸로 할래, 다른 이름으로 할래?');
    save();
    return;
  }

  // 이름 정정·변경: 한 번 정해진 이름도 대화로 고칠 수 있어야 한다
  if (st.name && (st.stage === 'explain' || st.stage === 'done')) {
    // "이름은 나래로 바꿔줘" 뿐 아니라 "아니야, 나래로 바꿔줘"처럼 '이름'이라는 말 없이
    // 바로 바꿔 달라는 정정도 알아듣는다(2026-12-14 v16).
    const rename =
      clean.match(/이름(?:은|을)\s*([가-힣A-Za-z0-9]{1,8}?)(?:으로|로)?\s*(?:바꿔|할게|하자|해줘|정해)/) ||
      clean.match(/([가-힣A-Za-z0-9]{1,8}?)(?:으로|로)\s*이름\s*(?:바꿔|정해)/) ||
      clean.match(/^(?:아니|아니야|아니라|아니고|아니면|그게\s*아니|정정|다시)[,.!\s]*([가-힣A-Za-z0-9]{1,8}?)(?:으로|로)\s*(?:바꿔|바꾸|바꿀|고쳐|할게|해줘|정해)/) ||
      (clean.replace(/\s+/g, '').length <= 14
        ? clean.match(/([가-힣A-Za-z0-9]{1,8}?)(?:으로|로)\s*(?:바꿔\s*줘|바꿔줘|바꿔|바꾸자|바꿀래|바꿀게)/)
        : null);
    if (rename && isPlausibleName(rename[1]) && rename[1] !== st.name) {
      // 다른 친구가 이미 쓰는 이름이면 한 번 확인한다(2026-12-13 v13)
      if (!(await commitName(c, st, rename[1]))) return;
    } else if (rename && rename[1] === st.name) {
      // 같은 이름을 다시 말한 것은 뜻 설명이 아니라 확인이다. "왜 그 이름으로?"를 또 묻지 않는다.
      st.stage = 'done';
    } else if (/(그건|그거)\s*이름\s*아니|이름\s*아니야|잘못\s*지었|이름\s*다시/.test(clean)) {
      st.name = '';
      st.stage = 'ask';
      updateStageName();
      el.stage.classList.remove('has-name');
      await replyWithLocal(c, '아 ㅋㅋ 알겠어, 그건 취소! 그럼 뭐라고 불러 줄래? 후보 필요하면 추천해 달라고 해 봐.');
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
      if (typeof st.suggestIdx !== 'number') st.suggestIdx = 0;
    } else if (naming.type === 'name') {
      if (!(await commitName(c, st, naming.name))) return;
    } else {
      st.stage = 'ask';
      // 인사나 일상 얘기면 이름으로 오인하지 않고 가볍게 받아 준 뒤 다시 묻는다
      await replyWithLocal(c, '아 ㅋㅋ 그 얘기도 좋은데, 나 아직 이름이 없잖아. 뭐라고 불러 줄래? 부르고 싶은 대로!');
      return;
    }
  } else if (st.stage === 'explain') {
    st.stage = 'done';
    justNamed = true;
  } else if (st.stage === 'naming') {
    // 제안한 이름 중 고르거나 새 이름
    const lastAi = [...st.history].reverse().find((m) => m.role !== 'user' && m.role !== 'system');
    const quoted = quotedNames(lastAi?.text);
    rememberSuggested(st, quoted);
    let nm = quoted.find((n) => clean.includes(n)) || null;
    const reject = isNameRejection(clean);
    // "첫 번째", "두 번째", "1번", "2번"으로 고른 경우 ("둘 다 별로야" 같은 거절은 여기서 제외)
    if (!nm && quoted.length && !reject) {
      if (/(첫|1\s*번|앞)/.test(clean)) nm = quoted[0];
      else if (/(두|2\s*번|뒤)/.test(clean)) nm = quoted[1] || quoted[0];
    }
    if (!nm) {
      const naming = classifyNamingInput(clean);
      if (naming.type === 'name') nm = naming.name;
      else if (reject || naming.type === 'delegate') {
        // 거절·재요청: 같은 후보를 다시 내지 않고 다음 후보 세트로 넘어간다(2026-12-13 v13).
        const next = nextSuggestion(c, st);
        if (next) { await replyWithLocal(c, next.line); save(); return; }
        await replyWithLocal(c, c.nameAskDirect || '내가 아는 이름은 여기까지야. 네가 직접 하나 지어 줘!');
        save();
        return;
      } else if (naming.type === 'chat') {
        // 후보와 상관없는 말이면 이름으로 오인하지 않고 다시 고르게 한다
        const opts = quoted.length ? quoted.map((n) => `"${n}"`).join('이랑 ') : '아까 말한 후보';
        await replyWithLocal(c, `아 ㅋㅋ 그 얘기도 좋은데, 이름부터 정하자. ${opts} 중에 골라 보거나, 다른 이름 있으면 말해 봐!`);
        return;
      }
    }
    if (nm) {
      if (!(await commitName(c, st, nm))) return;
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
      // 이름 후보 단계에서는 모델이 낸 후보도 기억해, 다음 거절 때 같은 이름을 반복하지 않게 한다.
      if (st.stage === 'naming') turns.forEach((t) => rememberSuggested(st, quotedNames(t.text)));
    } else {
      // 미리보기 모드
      await sleep(600 + Math.random() * 500);
      if (g) {
        turns = demoGroup(c, g, st, userText, !!hidden);
      } else {
        let txt;
        if (st.stage === 'explain' && st.name) {
          txt = `오, ${st.name}? 괜찮네! 근데 왜 그 이름으로 지었어? 내 이름이니까 뜻은 알고 불려야지 ㅋㅋ`;
        } else if (st.stage === 'naming') {
          // 거절당하면 다음 후보 세트로 넘어간다(미리보기 고정 응답).
          // 이미 다른 친구에게 지어 준 이름은 빼고 보여 준다(v16).
          const idx = typeof st.suggestIdx === 'number' ? st.suggestIdx : 0;
          const set = suggestSetFor(c, st, idx);
          if (set) { st.suggestIdx = set.idx; rememberSuggested(st, set.names); txt = set.line; }
          else txt = c.nameAskDirect || '내가 아는 이름은 여기까지야. 네가 직접 하나 지어 줘!';
        } else if (flags.justNamed) {
          txt = c.named();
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
  const cd = demoLines(c.id);
  const gd = demoLines(g.id);
  const A = (t) => ({ role: 'ai', speakerId: c.id, speakerName: aName, text: t });
  const B = (t) => ({ role: 'ai2', speakerId: g.id, speakerName: bName, text: t });

  if (isIntro) {
    return [
      A(`${bName}${josaIga(bName)} 같이 왔어. 얘도 말 붙여 봐 ㅋㅋ`),
      B('반가워! 나도 한마디 보탤게. 오늘은 어떤 하루였어?'),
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
async function deliver(turns, opts = {}) {
  let first = true;
  for (const t of turns) {
    const speaker = byId(t.speakerId) || byId(currentId);
    el.chatStatus.textContent = `${state.settings.muted ? '' : speakLabel(speaker)}`;
    speakingGreeting = !!(first && opts.greeting);
    const r = await speak(t.text, speaker);
    speakingGreeting = false;
    // 채팅방에 들어와 처음 건넨 인사의 소리가 실패했으면 1회만 알려 준다(v14).
    if (first && opts.greeting) greetingSoundNotice(r, t.text, speaker);
    first = false;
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
  // 설정처럼 긴 창은 항상 첫 줄부터 보이게 한다 — 이전에 내렸던 스크롤 위치가 남지 않게(2026-12-13 v14).
  el.modalBody.scrollTop = 0;
  el.modalRoot.hidden = false;
  document.body.style.overflow = 'hidden';
  el.modalBody.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', () => closeModal()));
  if (onMount) onMount(el.modalBody);
  requestAnimationFrame(() => { el.modalBody.scrollTop = 0; el.modal.scrollTop = 0; });
  modalCloser = onMount;
  if (wasClosed) navPush('modal');
  positionToast();
}
function closeModal(fromPop) {
  if (el.modalRoot.hidden) return;
  el.modalRoot.hidden = true;
  el.modalBody.innerHTML = '';
  document.body.style.overflow = '';
  modalCloser = null;
  // 화면에서 닫았으면 쌓아 둔 모달 히스토리도 함께 정리
  if (!fromPop && history.state && history.state.view === 'modal') navBack();
  positionToast();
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
      Google AI Studio에서 무료로 만들 수 있는 '열쇠' 같은 것입니다. 만들어서 아래 칸에 붙여 넣으면 바로 대화가 됩니다. 이 열쇠는 <b>지금 쓰는 이 기기에만</b> 저장되고, 대화할 때 Google 서버로만 전송됩니다.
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

/* 설정 화면: 이 기기의 한국어 음성으로 남자·여자 캐릭터가 어떻게 읽히는지 짧게 보여 준다. */
function deviceVoiceHint() {
  const ko = koVoices();
  if (!ko.length) return '';
  const mv = pickVoice(byId('m1'));
  const fv = pickVoice(byId('f1'));
  const nm = (v) => (v ? `${esc(v.name)} (${voiceGenderLabel(v)})` : '없음');
  let s = `<p class="hint">이 기기 음성 — 남자 캐릭터 ${nm(mv)} · 여자 캐릭터 ${nm(fv)}</p>`;
  if (!mv || voiceGender(mv) !== 'male') {
    s += `<p class="hint">남성 한국어 음성이 없어서 남자 친구 셋은 낮은 톤(피치 0.64~0.70)으로 읽습니다. 키를 넣으면 Gemini 남자 목소리로 읽습니다.</p>`;
  }
  return s;
}

/* 소리 테스트 결과 문구 — 버튼 아래에 남겨, 미리보기·무음·한도 상태에서도 동작 여부를 바로 보게 한다(2026-12-13 v13). */
function setTestResult(id, text, state) {
  const n = document.getElementById(id);
  if (!n) return;
  n.textContent = text;
  if (state) n.dataset.state = state; else n.removeAttribute('data-state');
}
/* 기기 음성 오류 코드(synthesis-failed 등)를 40~60대도 알아듣기 쉬운 한국어로 바꿔 준다(2026-12-14 v16). */
function koreanSoundError(why) {
  const raw = String(why || '').trim();
  if (!raw) return '소리가 나지 않았어요. 설정에서 소리 테스트를 다시 해 보세요.';
  if (/[가-힣]/.test(raw)) return raw;          // 이미 한국어 안내면 그대로
  const k = raw.toLowerCase();
  if (/(not-?allowed|notallowed|service-not-allowed|play-blocked)/.test(k)) return '브라우저가 소리를 막았어요. 화면을 한 번 누르거나 설정에서 소리 테스트를 다시 해 보세요.';
  if (/synthesis-failed/.test(k)) return '이 기기 음성이 이 문장을 읽지 못했어요. 잠시 뒤 다시 해 보세요.';
  if (/synthesis-unavailable/.test(k)) return '이 기기에서 읽어 줄 음성을 찾지 못했어요. 설정에서 다른 기기 음성을 골라 보세요.';
  if (/language-not-supported/.test(k)) return '이 기기에서 한국어 음성을 지원하지 않아요.';
  if (/audio-busy/.test(k)) return '다른 앱이 소리를 쓰고 있어요. 통화나 음악을 끄고 다시 해 보세요.';
  if (/audio-hardware/.test(k)) return '소리 장치를 열지 못했어요. 이어폰·스피커 연결을 확인해 주세요.';
  if (/network/.test(k)) return '인터넷 연결이 불안정해 목소리를 받지 못했어요.';
  if (/invalid-argument/.test(k)) return '목소리 설정에 문제가 있어 읽지 못했어요.';
  if (/(interrupted|canceled|cancelled)/.test(k)) return '읽는 중에 다른 소리가 끼어들어 멈췄어요.';
  if (/aborted/.test(k)) return '읽기가 취소됐어요. 다시 해 보세요.';
  if (/^[a-z0-9\-_. ]+$/i.test(raw)) return '소리가 나지 않았어요. 설정에서 소리 테스트를 다시 해 보세요.';
  return raw;
}
function soundTestMessage(res) {
  const r = res || {};
  if (r.via === 'muted') return '소리가 꺼져 있어요. 아래 소리 스위치를 켜고 다시 해 보세요.';
  if (r.via === 'blocked') return '브라우저가 소리를 막았어요. 안내에서 "소리 켜기"를 눌러 주세요.';
  if (r.via === 'tts') return 'AI 목소리로 재생했어요.';
  if (r.via === 'local') {
    const quota = !!state.apiKey && Date.now() < ttsQuotaUntil;
    return '기기 음성으로 테스트했어요.' + (quota ? ' AI 목소리 무료 한도 중이라 잠시 이렇게 들려요.' : '');
  }
  const why = koreanSoundError(String((r && r.why) || '').replace(/\s+/g, ' ').slice(0, 120));
  return '오류: ' + (why || '소리가 나지 않았어요');
}
async function runVoiceTest(kind, btn) {
  const c = byId(currentId) || CHARS[0];
  const id = kind === 'preview' ? 'voice-preview-result' : 'sound-test-result';
  const line = kind === 'preview'
    ? `안녕, 나는 ${charState(c.id).name || c.title}이야. 이 목소리 어때?`
    : '소리가 잘 들리면 이 문장이 또렷하게 들릴 거예요. 하나, 둘, 셋.';
  setTestResult(id, '재생 중…', 'busy');
  if (btn) btn.disabled = true;
  unlockAudio(true);
  let res = null;
  try { res = await speak(line, c); } catch (e) { res = { ok: false, via: 'fail', why: String(e) }; }
  setTestResult(id, soundTestMessage(res), (res && res.via) || 'fail');
  if (btn) btn.disabled = false;
  const last = document.getElementById('last-sound-state');
  if (last) {
    const why = (res && res.why) || lastTtsError || lastPlayError;
    if (why) { last.hidden = false; last.textContent = '마지막 소리 상태: ' + koreanSoundError(why).slice(0, 120); }
  }
}

function openSettings() {
  const s = state.settings;
  const ko = koVoices();
  const chat = currentId ? byId(currentId) : null;
  const chatName = chat ? (state.chars[chat.id] && state.chars[chat.id].name) || chat.title : '';
  const voiceChar = chat || CHARS[0];
  const lastSound = lastTtsError || lastPlayError;
  // 지우기 전에 무엇이 지워지는지 숫자로 보여 준다(2026-12-13 v14).
  const chatClear = {
    title: chatName || '이 친구',
    hasName: !!(chat && state.chars[chat.id] && state.chars[chat.id].name),
    msgs: chat ? ((state.chars[chat.id] && state.chars[chat.id].history) || []).length : 0
  };
  const allClear = (() => {
    const names = [];
    let msgs = 0;
    CHARS.forEach((c) => {
      const st = state.chars[c.id];
      if (!st) return;
      if (st.name) names.push(st.name);
      msgs += (st.history || []).length;
    });
    const namePart = names.length
      ? `지어 준 이름 <b>${names.length}개</b>(${esc(names.join(' · '))})와 `
      : '지어 준 이름과 ';
    const keyPart = state.apiKey ? ', 저장된 Gemini 키' : '';
    return {
      names, msgs,
      text: `${namePart}대화 <b>${msgs}개</b>, 목소리·말 속도 같은 설정${keyPart}, 마지막으로 대화하던 친구 기억까지 이 기기에서 지워집니다.`
    };
  })();
  openModal('설정', `
    <div class="field">
      <span class="lab">말투</span>
      <div class="key-status"><span class="dot ok"></span><span>친구 반말 — 처음부터 끝까지</span></div>
      <p class="hint">첫인사부터 편한 반말로 이야기합니다. 존댓말이나 "말 놓을까?" 단계는 없습니다.</p>
    </div>

    <div class="field">
      <span class="lab">목소리 — 확정</span>
      <div class="key-status"><span class="dot ok"></span><span>${esc(voiceChar.ttsVoice)} · ${esc(voiceChar.title)}</span></div>
      <div class="row-btns">
        <button class="btn ghost" id="btn-test-voice">확정 목소리 미리 듣기</button>
      </div>
      <p class="hint test-result" id="voice-preview-result" role="status"></p>
      <p class="hint">모든 친구의 목소리는 1번 후보로 확정했습니다. 무료 키 한도(429)를 아끼려고 후보 비교 청취는 두지 않아요.</p>
      <select id="sel-voice" aria-label="대신 읽을 때 쓸 기기 음성">
        <option value="">기기 음성 — 남자/여자 성격에 맞게 자동</option>
        ${ko.map((v) => `<option value="${esc(v.voiceURI)}" ${s.voiceURI === v.voiceURI ? 'selected' : ''}>${esc(v.name)} · ${voiceGenderLabel(v)} (${esc(v.lang)})</option>`).join('')}
      </select>
      ${deviceVoiceHint()}
      <p class="hint">${state.apiKey ? '키가 있으면 Gemini 실제 목소리로 읽습니다. 위 선택은 목소리를 못 받을 때 대신 읽는 기기 음성입니다.' : (ko.length ? `키를 넣으면 Gemini 실제 목소리로 읽습니다. 지금은 이 기기의 한국어 음성 ${ko.length}개 중에서 골라 읽습니다.` : '이 브라우저에서 한국어 음성을 찾지 못했어요. 키를 넣으면 Gemini 실제 목소리로 읽습니다.')}</p>
      <p class="hint" id="last-sound-state"${lastSound ? '' : ' hidden'}>마지막 소리 상태: ${esc(koreanSoundError(lastSound).slice(0, 120))}</p>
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
      <p class="hint test-result" id="sound-test-result" role="status"></p>
    </div>

    <div class="field">
      <span class="lab">대화 기록</span>
      <p class="hint" style="margin-top:0">기록은 이 브라우저에만 저장됩니다.</p>
      <div class="row-btns" id="clear-btns">
        ${chat ? `<button class="btn danger" id="btn-clear-chat" aria-expanded="false" aria-controls="confirm-clear-chat">${esc(chatName)}${josaWa(chatName)}의 대화 지우기</button>` : ''}
        <button class="btn danger" id="btn-clear-all" aria-expanded="false" aria-controls="confirm-clear-all">전체 초기화</button>
      </div>
      ${chat ? '' : '<p class="hint">친구 한 명과의 대화만 지우려면 그 친구와의 대화방에서 설정(⚙)을 열어 주세요.</p>'}
      ${chat ? `
      <div class="confirm-box" id="confirm-clear-chat" role="alertdialog" aria-labelledby="confirm-clear-chat-title" hidden>
        <b id="confirm-clear-chat-title">${esc(chatClear.title)}${josaWa(chatClear.title)}의 대화를 지울까요?</b>
        <p>${chatClear.hasName ? `<b>${esc(chatClear.title)}</b>에게 지어 준 이름과 ` : ''}지금까지의 대화 <b>${chatClear.msgs}개</b>가 지워집니다. 다음에 열면 처음처럼 이름을 묻습니다.</p>
        <p class="warn-line">되돌릴 수 없어요.</p>
        <div class="row-btns">
          <button class="btn ghost" type="button" data-cancel="chat" data-focus>취소</button>
          <button class="btn solid-danger" type="button" data-confirm="chat">네, 지울게요</button>
        </div>
      </div>` : ''}
      <div class="confirm-box" id="confirm-clear-all" role="alertdialog" aria-labelledby="confirm-clear-all-title" hidden>
        <b id="confirm-clear-all-title">정말 모두 지울까요?</b>
        <p>${allClear.text}</p>
        <p class="warn-line">되돌릴 수 없어요. 처음 상태로 돌아갑니다.</p>
        <div class="row-btns">
          <button class="btn ghost" type="button" data-cancel="all" data-focus>취소</button>
          <button class="btn solid-danger" type="button" data-confirm="all">네, 모두 지울게요</button>
        </div>
      </div>
    </div>

    <p class="fine">내 AI친구 주선자 · 테스트 빌드. 음성 인식은 크롬(안드로이드/PC)에서 가장 잘 됩니다.</p>
  `, (body) => {
    body.querySelectorAll('#seg-rate button').forEach((b) => b.addEventListener('click', () => {
      state.settings.rate = parseFloat(b.dataset.rate); save();
      body.querySelectorAll('#seg-rate button').forEach((x) => x.classList.toggle('on', x === b));
    }));
    body.querySelector('#sel-voice').addEventListener('change', (e) => {
      state.settings.voiceURI = e.target.value; save();
    });
    body.querySelector('#btn-test-voice').addEventListener('click', (ev) => {
      runVoiceTest('preview', ev.currentTarget);
    });
    body.querySelector('#btn-sound-test').addEventListener('click', (ev) => {
      runVoiceTest('sound', ev.currentTarget);
    });
    const guideBack = body.querySelector('#btn-sound-guide-back');
    if (guideBack) guideBack.addEventListener('click', () => {
      state.settings.soundWarnOff = false;
      soundGuideShown = false;
      soundWarnShown = false;
      save();
      toast('소리 실패 안내를 다시 띄웁니다.');
    });
    body.querySelector('#btn-key-open').addEventListener('click', () => { closeModal(); setTimeout(() => openKeyModal(false), 120); });

    /* 지우기 2단계 확인 — 위험한 버튼을 누르면 바로 지우지 않고,
       무엇이 지워지는지 보여 주는 확인 칸을 연다(2026-12-13 v14 뮤즈 피드백). */
    const clearBtns = body.querySelector('#clear-btns');
    const confirmChat = body.querySelector('#confirm-clear-chat');
    const confirmAll = body.querySelector('#confirm-clear-all');
    let confirmTrigger = null;
    /* 프로그램으로 초점을 옮기면 :focus-visible이 안 잡히는 브라우저가 있다.
       눈에 띄는 테두리를 잠시 직접 붙여, 취소한 뒤 어느 버튼으로 돌아왔는지 보이게 한다(v16). */
    function markFocus(target) {
      if (!target) return;
      target.classList.add('focus-ring');
      clearTimeout(target.__ringTimer);
      target.__ringTimer = setTimeout(() => target.classList.remove('focus-ring'), 2000);
    }
    function showConfirm(box, btn) {
      [confirmChat, confirmAll].forEach((b) => { if (b && b !== box) b.hidden = true; });
      if (!box) return;
      confirmTrigger = btn || null;
      box.hidden = false;
      if (btn) btn.setAttribute('aria-expanded', 'true');
      if (clearBtns) clearBtns.style.display = 'none';
      try { box.scrollIntoView({ block: 'nearest' }); } catch (e) { /* 무시 */ }
      const focusBtn = box.querySelector('[data-focus]');
      if (focusBtn) { try { focusBtn.focus({ preventScroll: true }); } catch (e) { /* 무시 */ } markFocus(focusBtn); }
    }
    function hideConfirm() {
      [confirmChat, confirmAll].forEach((b) => { if (b) b.hidden = true; });
      body.querySelectorAll('#clear-btns [aria-expanded]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      if (clearBtns) clearBtns.style.display = '';
      const back = confirmTrigger || body.querySelector('#btn-clear-all');
      confirmTrigger = null;
      if (back) { try { back.focus({ preventScroll: true }); } catch (e) { /* 무시 */ } markFocus(back); }
    }
    const clearChatBtn = body.querySelector('#btn-clear-chat');
    if (clearChatBtn) clearChatBtn.addEventListener('click', () => showConfirm(confirmChat, clearChatBtn));
    const clearAllBtn = body.querySelector('#btn-clear-all');
    if (clearAllBtn) clearAllBtn.addEventListener('click', () => showConfirm(confirmAll, clearAllBtn));
    body.querySelectorAll('[data-cancel]').forEach((b) => b.addEventListener('click', hideConfirm));
    if (confirmChat) confirmChat.querySelector('[data-confirm="chat"]').addEventListener('click', () => {
      if (!currentId) { toast('먼저 친구를 골라 주세요.'); return; }
      const st = charState(currentId);
      st.history = []; st.name = ''; st.stage = 'ask'; st.group = null; st.groupName = null; st.justNamed = false;
      st.dupPending = ''; st.suggestIdx = 0; st.suggested = [];
      st.met = false;
      groupPartnerId = null;
      save(); closeModal();
      el.log.innerHTML = '';
      el.stage.classList.remove('compact', 'has-name');
      openChat(currentId);
      toast('이 친구와의 대화를 지웠어요.');
    });
    if (confirmAll) confirmAll.querySelector('[data-confirm="all"]').addEventListener('click', () => {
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
  else { unlockAudio(true); flushResumeVoice(); toast('소리를 켰어요.'); }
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
  } else {
    // 마지막으로 대화하던 친구가 있으면 홈에서 멈추지 않고 그 방으로 바로 들어간다(v15).
    setTimeout(resumeLastChat, 60);
  }
}

/* 마지막으로 대화하던 친구 방으로 바로 입장 — 홈은 앱 안의 < 버튼·뒤로가기로 언제든 볼 수 있다. */
function resumeLastChat() {
  const id = state.lastCharId;
  if (!id || !byId(id) || currentId) return false;
  const st = state.chars[id];
  if (!st || !(st.name || (st.history && st.history.length))) return false;
  openChat(id, { resume: true });
  return true;
}

boot();

/* 화면 복귀 시 음성 목록 갱신 */
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) { loadVoices(); }
});

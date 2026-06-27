/* ============================================================
   주요 설정값 모음 - 여기만 수정하면 됨!
   ============================================================ */
const CONFIG = {

  /* ---- 퀴즈 데이터 ---- */
  QUIZ: [
    { question: "당신은 누구입니까?",           answer: "조유빈", placeholder: "이름을 입력해봐",    type: "text" },
    { question: "당신의 남자친구는 누구입니까?", answer: "김성현", placeholder: "남자친구 이름은?",   type: "text" },
    { question: "오늘은 무슨 날인가요? (___일)", answer: "200",    placeholder: "숫자만 입력해봐",    type: "text" }
  ],

  /* ---- 타임라인 데이터 ----
     날짜/코멘트 수정: 이 배열만 편집
     season: 'winter' | 'spring' | 'summer' (계절 인디케이터/분위기용)
     사진: images/photo_001.jpg ~ photo_005.jpg 파일 추가하면 자동 표시  */
  TIMELINE: [
    { date: "2025.11.29", day: "D-13",    label: "첫 데이트",               comment: "처음으로 데이트 한 날!",                   photo: "timeline/2025_11_29.jpg",  season: "winter", special: false },
    { date: "2025.12.05", day: "D-7",    label: "자기 처음으로 활짝 웃은 날", comment: "자기 꼬시는데 이 그림도 한 몫 했지..?",    photo: "timeline/2025_12_05.jpg",  season: "winter", special: false },
    { date: "2025.12.12", day: "Day 1",  label: "연애 시작",                comment: "우리가 처음 시작한 날 💕",                  photo: "", emoji: "💗",              season: "winter", special: true  },
    { date: "2025.12.20", day: "Day 9",  label: "사귀고 첫 정식 데이트",     comment: "사귀고 일본가서 미아내 ㅜㅜ",               photo: "timeline/2025_12_20.jpg",  season: "winter", special: false },
    { date: "2025.12.23", day: "Day 12", label: "따뜻해",                   comment: "보기만 해도 따뜻해 지는 사진",               photo: "timeline/2025_12_23.jpg",  season: "winter", special: false },
    { date: "2025.12.25", day: "Day 14", label: "크리스마스!",              comment: "오똔데 내 선물 케잌",                       photo: "timeline/2025_12_25.jpg",  season: "winter", special: false },
    { date: "2025.12.29", day: "Day 18", label: "크리스마스 마켓 구경",      comment: "넘 잼있었다 내년에 또 가장~",                photo: "timeline/2025_12_29.jpg",  season: "winter", special: false },
    { date: "2026.01.01", day: "Day 21", label: "26년 첫 날",               comment: "이번 년도 잘 부탁해~",                      photo: "timeline/2026_01_01.jpg",  season: "winter", special: false },
    { date: "2026.01.07", day: "Day 27", label: "157cm",                   comment: "자기 키 넘징..? ㅎㅎ",                     photo: "timeline/2026_01_07.jpg",  season: "winter", special: false },
    { date: "2026.01.10", day: "Day 30", label: "처음으로 자기 운 날",       comment: "영화보면 잘 안운다매~~",                    photo: "timeline/2026_01_10.jpg",  season: "winter", special: false },
    { date: "2026.01.11", day: "Day 31", label: "이쁘다1",                  comment: "브라우니 먹기 + 자기 엄청 삐진날 (환불...)", photo: "timeline/2026_01_11.jpg",  season: "winter", special: false },
    { date: "2026.01.16", day: "Day 36", label: "유빈이 세례식",             comment: "매우매우 축하해!",                          photo: "timeline/2026_01_16.jpg",  season: "winter", special: false },
    { date: "2026.01.17", day: "Day 37", label: "만화카페",                 comment: "우리 껌딱지...",                            photo: "timeline/2026_01_17.jpg",  season: "winter", special: false },
    { date: "2026.01.20", day: "Day 40", label: "안경 시상식",              comment: "안경도 잘어울려 이뻐",                       photo: "timeline/2026_01_20.jpg",  season: "winter", special: false },
    { date: "2026.01.24", day: "Day 44", label: "유빈이 첫 수련회",          comment: "앞으로 계속 쭉 오장",                       photo: "timeline/2026_01_24.jpg",  season: "winter", special: false },
    { date: "2026.01.27", day: "Day 47", label: "두쫀쿠...",                comment: "두쫀쿠 먹으러 아픈데 오는거 맞아...?",        photo: "timeline/2026_01_27.jpg",  season: "winter", special: false },
    { date: "2026.01.28", day: "Day 48", label: "이쁘다2",                  comment: "진짜 이뻐",                                photo: "timeline/2026_01_28.jpg",  season: "winter", special: false },
    { date: "2026.01.31", day: "Day 51", label: "카메라 쓰윽...",            comment: "카메라 키면 몰래 오는거 알아",                photo: "timeline/2026_01_31.jpg",  season: "winter", special: false },
    { date: "2026.02.02", day: "Day 53", label: "찜질방!",                  comment: "땀 뻘뻘... 잼있었어 또 가자!",               photo: "timeline/2026_02_02.jpg",  season: "winter", special: false },
    { date: "2026.02.07", day: "Day 58", label: "볼빵빵",                   comment: "귀여웡",                                   photo: "timeline/2026_02_07.jpg",  season: "winter", special: false },
    { date: "2026.02.10", day: "Day 61", label: "장기자랑",                 comment: "애교쟁이 무대 잘봤서",                       photo: "timeline/2026_02_10.jpg",  season: "winter", special: false },
    { date: "2026.02.18", day: "Day 69", label: "찌릿",                     comment: "찌릿!",                                    photo: "timeline/2026_02_18.jpg",  season: "winter", special: false },
    { date: "2026.02.21", day: "Day 72", label: "석촌호수",                 comment: "날씨 풀리면 석촌호수 걸으러 또 가자",          photo: "timeline/2026_02_21.jpg",  season: "winter", special: false },
    { date: "2026.02.23", day: "Day 74", label: "반지💍",                   comment: "우리의 첫 반지야",                          photo: "timeline/2026_02_23.jpg",  season: "winter", special: true  },
    { date: "2026.02.28", day: "Day 79", label: "잠깐 쉬러 올공",            comment: "날씨 빨리 시원해지면 올공 또 놀러가야징",       photo: "timeline/2026_02_28.jpg",  season: "winter", special: false },
    { date: "2026.03.02", day: "Day 81", label: "개강 전 파티룸!",           comment: "종강 했으니까 우리 또 마니 놀러 다니자",        photo: "timeline/2026_03_02.jpg",  season: "spring", special: false },
    { date: "2026.03.03", day: "Day 82", label: "이쁘다3",                  comment: "아이 이뻐!",                               photo: "timeline/2026_03_03.jpg",  season: "spring", special: false },
    { date: "2026.03.06", day: "Day 85", label: "함박웃음",                 comment: "눈웃음 이쁘당",                             photo: "timeline/2026_03_06.jpg",  season: "spring", special: false },
    { date: "2026.03.09", day: "Day 88", label: "토끼램프",                 comment: "토끼 램프 잘 쓰구 있징..?",                  photo: "timeline/2026_03_09.jpg",  season: "spring", special: false },
    { date: "2026.03.10", day: "Day 89", label: "애기",                     comment: "애기야",                                   photo: "timeline/2026_03_10.jpg",  season: "spring", special: false },
    { date: "2026.03.15", day: "Day 94", label: "볼빵빵",                   comment: "자기두 사랑니 뺐서?? ㅎㅎ",                  photo: "timeline/2026_03_15.jpg",  season: "spring", special: false },
    { date: "2026.03.16", day: "Day 95", label: "내꺼야",                   comment: "자기 내꺼야... 명심해...",                   photo: "timeline/2026_03_16.jpg",  season: "spring", special: false },
    { date: "2026.03.17", day: "Day 96", label: "망둥어",                   comment: "볼 말랑이야",                              photo: "timeline/2026_03_17.jpg",  season: "spring", special: false },
    { date: "2026.03.21", day: "Day 100", label: "100일!",                  comment: "100일 축하해!!!",                          photo: "timeline/2026_03_21.jpg",  season: "spring", special: true  },
    { date: "2026.03.25", day: "Day 104", label: "찍찍이 등장",              comment: "내 최애옷 찍찍이...",                       photo: "timeline/2026_03_25.jpg",  season: "spring", special: false },
    { date: "2026.03.26", day: "Day 105", label: "이쁘다4",                 comment: "너무 이쁜 내 최애 사진",                     photo: "timeline/2026_03_26.jpg",  season: "spring", special: false },
    { date: "2026.03.31", day: "Day 110", label: "위풍당당",                comment: "위풍당당! (쪼꼬매)",                        photo: "timeline/2026_03_31.jpg",  season: "spring", special: false },
    { date: "2026.04.03", day: "Day 113", label: "꽃구경",                  comment: "누가 꽃이야!",                             photo: "timeline/2026_04_03.jpg",  season: "spring", special: false },
    { date: "2026.04.04", day: "Day 114", label: "동글동글",                comment: "코도 동그래... 귀여워...",                   photo: "timeline/2026_04_04.jpg",  season: "spring", special: false },
    { date: "2026.04.05", day: "Day 115", label: "밤 꽃구경",               comment: "담엔 비오기 전에가자 진짜 이뻐",              photo: "timeline/2026_04_05.jpg",  season: "spring", special: false },
    { date: "2026.04.07", day: "Day 117", label: "가방 수여식",              comment: "내 가방 잘 쓰구 있지? 이쁘지?",              photo: "timeline/2026_04_07.jpg",  season: "spring", special: false },
    { date: "2026.04.15", day: "Day 125", label: "장거리 커플",              comment: "앞으로 2주 이상 떨어지지마...",               photo: "timeline/2026_04_15.jpg",  season: "spring", special: false },
    { date: "2026.04.22", day: "Day 132", label: "춤 자랑",                 comment: "아이 이뻐 너무 이쁘고 귀여워!!",              photo: "timeline/2026_04_22.jpg",  season: "spring", special: false },
    { date: "2026.04.26", day: "Day 136", label: "또 삐짐...",               comment: "왜 볼 삐죽이야...",                         photo: "timeline/2026_04_26.jpg",  season: "spring", special: false },
    { date: "2026.05.02", day: "Day 142", label: "먹보",                    comment: "안빼먹어 먹어 천천히 먹어 ㅋㅋ",              photo: "timeline/2026_05_02.jpg",  season: "spring", special: false },
    { date: "2026.05.03", day: "Day 143", label: "이쁘다5",                 comment: "생얼도 더 이뻐!!",                          photo: "timeline/2026_05_03.jpg",  season: "spring", special: false },
    { date: "2026.05.05", day: "Day 145", label: "일생일대의 고민",          comment: "내 최애 귀여운 사진...",                     photo: "timeline/2026_05_05.jpg",  season: "spring", special: false },
    { date: "2026.05.09", day: "Day 149", label: "말랑이",                  comment: "말랑이야 나야... 선택해...",                 photo: "timeline/2026_05_09.jpg",  season: "spring", special: false },
    { date: "2026.05.10", day: "Day 150", label: "또삐짐...",               comment: "또 삐졌어...",                             photo: "timeline/2026_05_10.jpg",  season: "spring", special: false },
    { date: "2026.05.12", day: "Day 152", label: "다 내꺼야",               comment: "자기 다 먹어... 다 사줄게...",               photo: "timeline/2026_05_12.jpg",  season: "spring", special: false },
    { date: "2026.05.14", day: "Day 154", label: "누가 고양이야!",           comment: "누가 돼지야!",                             photo: "timeline/2026_05_14.jpg",  season: "spring", special: false },
    { date: "2026.05.22", day: "Day 162", label: "시험기간..",               comment: "바빴다... 나만..?",                        photo: "timeline/2026_05_22.jpg",  season: "spring", special: false },
    { date: "2026.05.25", day: "Day 165", label: "커플티",                  comment: "우리 첫 커플티.. 고마웡...",                 photo: "timeline/2026_05_25.jpg",  season: "spring", special: false },
    { date: "2026.05.26", day: "Day 166", label: "히히",                    comment: "커플사진...",                              photo: "timeline/2026_05_26.jpg",  season: "spring", special: false },
    { date: "2026.05.27", day: "Day 167", label: "축제!",                   comment: "축제 잼있었지!! 담에 또 와줘",               photo: "timeline/2026_05_27.jpg",  season: "spring", special: false },
    { date: "2026.05.29", day: "Day 169", label: "BOSS",                   comment: "아줌마...",                                photo: "timeline/2026_05_29.jpg",  season: "spring", special: false },
    { date: "2026.06.03", day: "Day 174", label: "압로에 가봐요",            comment: "이때 진짜 귀엽고 이뻤는데...",               photo: "timeline/2026_06_03.jpg",  season: "summer", special: false },
    { date: "2026.06.05", day: "Day 176", label: "졸려 ㅜㅜ",               comment: "만두도 먹구 졸리구... 귀여워",               photo: "timeline/2026_06_05.jpg",  season: "summer", special: false },
    { date: "2026.06.06", day: "Day 177", label: "크앙",                    comment: "입 짱 커",                                 photo: "timeline/2026_06_06.jpg",  season: "summer", special: false },
    { date: "2026.06.14", day: "Day 185", label: "화해의 날",               comment: "우리 싸우고 기념으로 찍은 사진 ㅋㅋ...",       photo: "timeline/2026_06_14.jpg",  season: "summer", special: false },
    { date: "2026.06.18", day: "Day 189", label: "주모~",                   comment: "얼굴 동글동글 귀엽당...",                    photo: "timeline/2026_06_18.jpg",  season: "summer", special: false },
    { date: "2026.06.21", day: "Day 192", label: "다 내꺼야...",             comment: "자기 많이 먹어...",                         photo: "timeline/2026_06_21.jpg",  season: "summer", special: false },
    { date: "2026.06.24", day: "Day 195", label: "뭐여!",                   comment: "언능와... 보고싶어",                        photo: "timeline/2026_06_24.jpg",  season: "summer", special: false },
    { date: "2026.06.29", day: "Day 200", label: "오늘",                    comment: "200일이나 함께했어 🎉",                      photo: "timeline/2026_06_29.jpg",  season: "summer", special: true  },
  ],

  /* ---- 계절 정보 (인디케이터 표시) ---- */
  SEASONS: {
    winter: { emoji: "❄️", name: "겨울" },
    spring: { emoji: "🌸", name: "봄" },
    summer: { emoji: "☀️", name: "여름" }
  },

  /* ---- 최애 사진 모음 데이터 ----
     photo:   사진 경로 (love_reasons/photo_N.jpg)
     caption: 사진 아래 짧은 캡션
     사진 파일 위치: love_reasons/photo_1.jpg ~ photo_5.jpg  */
  REASONS: [
    { photo: "love_reasons/1.jpg", caption: "전설의 시작" },
    { photo: "love_reasons/2.jpg", caption: "화장 이뻐" },
    { photo: "love_reasons/3.jpg", caption: "흐음~~" },
    { photo: "love_reasons/4.jpg", caption: "찍!" },
    { photo: "love_reasons/5.jpg", caption: "졸령..." },
    { photo: "love_reasons/6.jpg", caption: "똥머리 너무 이쁘당" },
    { photo: "love_reasons/7.jpg", caption: "흡!" },
    { photo: "love_reasons/8.jpg", caption: "애교쟁이" },
    { photo: "love_reasons/9.jpg", caption: "으르렁..." },
  ],

  /* ---- 편지 내용 - 나중에 여기만 교체 ---- */
  LETTER_CONTENT:
`유빈아,

[ 여기에 편지 내용이 들어갈 예정입니다 ]

사랑해 🩷`,

  /* ---- 계절 배경 사진 ----
     이 이름 그대로 images/ 폴더에 저장하면 자동 적용됨.
     사진이 없으면 아래 BG_FALLBACK 그라디언트가 대신 표시됨.  */
  BACKGROUNDS: {
    winter: "images/bg-winter.jpg",
    spring: "images/bg-spring.jpg",
    summer: "images/bg-summer.jpg"
  },
  /* ---- 사진 없을 때 폴백 그라디언트 ---- */
  BG_FALLBACK: {
    winter: "linear-gradient(160deg, #1a1a3e 0%, #2d3561 55%, #3c4a72 100%)",
    spring: "linear-gradient(160deg, #d98fc0 0%, #efb6d2 50%, #cdaee0 100%)",
    summer: "linear-gradient(160deg, #ff7a6b 0%, #ff9bb0 50%, #ffb3c8 100%)"
  },

  /* ---- 오로라 블롭 설정 ---- */
  BLOBS: [
    /* 큰 배경 오로라 오브 */
    { w: 680, h: 520, l: "52%",  t: "-18%", color: "#ffb3c6", dur: 24, delay: 0,  op: 0.19 },
    { w: 560, h: 640, l: "-14%", t: "28%",  color: "#cdb4db", dur: 30, delay: 4,  op: 0.17 },
    { w: 520, h: 450, l: "28%",  t: "62%",  color: "#ff8fab", dur: 20, delay: 8,  op: 0.15 },
    { w: 420, h: 480, l: "72%",  t: "52%",  color: "#b9a0e8", dur: 26, delay: 2,  op: 0.14 },
    /* 밝은 포컬 포인트 오브 */
    { w: 300, h: 280, l: "44%",  t: "26%",  color: "#ff6b9d", dur: 16, delay: 7,  op: 0.21 },
    { w: 220, h: 240, l: "16%",  t: "8%",   color: "#f4a8d0", dur: 21, delay: 13, op: 0.18 },
    { w: 180, h: 200, l: "74%",  t: "14%",  color: "#e0b4f5", dur: 17, delay: 6,  op: 0.16 }
  ]
};


/* ============================================================
   상태
   ============================================================ */
let currentQuizIndex = 0;
let isTransitioning   = false; // 퀴즈 전환 중 중복 입력 방지
let dotLitThresholds  = [];    // 각 다이아몬드의 선 점등 임계값(0~1)
let photoPopupOpen    = false; // 라이트박스 열려 있으면 자동스크롤 중단


/* ============================================================
   블롭 배경 초기화
   ============================================================ */
function initBlobs() {
  ['stage-intro', 'stage-quiz'].forEach(id => {
    const container = document.getElementById(id);
    if (!container) return;
    CONFIG.BLOBS.forEach(cfg => {
      const blob = document.createElement('div');
      blob.className = 'blob';
      const blurPx = Math.round(50 + cfg.w * 0.08); // 크기에 비례한 블러
      blob.style.cssText = `
        width:${cfg.w}px; height:${cfg.h}px;
        left:${cfg.l}; top:${cfg.t};
        background: radial-gradient(ellipse at 38% 38%, ${cfg.color}ee, ${cfg.color}88 40%, ${cfg.color}18 72%, transparent);
        filter: blur(${blurPx}px);
        --dur:${cfg.dur}s; --op:${cfg.op};
        animation-delay:${cfg.delay}s, ${cfg.delay}s;
        --x1:${rand(14,28)}px; --y1:-${rand(10,22)}px;
        --x2:-${rand(12,24)}px; --y2:${rand(18,32)}px;
        --x3:${rand(8,20)}px; --y3:-${rand(14,26)}px;
      `;
      container.prepend(blob);
    });
  });
}

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

initBlobs();


/* ============================================================
   1단계: 인트로
   ============================================================ */
document.getElementById('btn-start').addEventListener('click', () => {
  const intro = document.getElementById('stage-intro');
  intro.classList.add('fade-out');
  setTimeout(() => {
    intro.style.display = 'none';
    showQuiz();
  }, 700);
});


/* ============================================================
   2단계: 퀴즈
   ============================================================ */
function showQuiz() {
  const quizEl = document.getElementById('stage-quiz');
  quizEl.style.display = 'flex';
  currentQuizIndex = 0;
  isTransitioning = false;
  loadQuestion(0);
}

function loadQuestion(index) {
  const q = CONFIG.QUIZ[index];
  const input = document.getElementById('quiz-input');

  document.getElementById('quiz-question').textContent = q.question;
  document.getElementById('quiz-step').textContent = `${index + 1} / ${CONFIG.QUIZ.length}`;
  input.type = q.type;
  input.placeholder = q.placeholder;
  input.value = '';

  document.getElementById('quiz-error').classList.remove('show');

  document.querySelectorAll('.progress-dot').forEach((dot, i) => {
    dot.classList.remove('active', 'done');
    if (i < index)  dot.classList.add('done');
    if (i === index) dot.classList.add('active');
  });

  setTimeout(() => input.focus(), 60);
}

function checkAnswer() {
  if (isTransitioning) return;

  const input       = document.getElementById('quiz-input');
  const userAns     = input.value.replace(/\s/g, '').toLowerCase();
  const correctAns  = CONFIG.QUIZ[currentQuizIndex].answer.replace(/\s/g, '').toLowerCase();

  if (!userAns) return;

  if (userAns === correctAns) {
    onCorrectAnswer();
  } else {
    onWrongAnswer();
  }
}

function onCorrectAnswer() {
  isTransitioning = true;
  spawnParticles();

  setTimeout(() => {
    const card = document.getElementById('quiz-card');

    if (currentQuizIndex < CONFIG.QUIZ.length - 1) {
      resetCardTilt(); // slide 전 틸트 초기화
      card.classList.add('slide-out');

      setTimeout(() => {
        card.classList.remove('slide-out');
        void card.offsetWidth; // ← 강제 리플로우: slide-out forwards 잔상 제거 (버그 수정)
        currentQuizIndex++;
        loadQuestion(currentQuizIndex);
        card.classList.add('slide-in');
        setTimeout(() => {
          card.classList.remove('slide-in');
          isTransitioning = false;
        }, 300);
      }, 280);
    } else {
      triggerCurtain();
    }
  }, 800);
}

function onWrongAnswer() {
  const card  = document.getElementById('quiz-card');
  const input = document.getElementById('quiz-input');

  resetCardTilt(); // 틸트 초기화 후 shake 적용
  card.classList.remove('shake');
  void card.offsetWidth;
  card.classList.add('shake');

  document.getElementById('quiz-error').classList.add('show');
  input.value = '';
  setTimeout(() => card.classList.remove('shake'), 600);
}

document.getElementById('btn-confirm').addEventListener('click', checkAnswer);
document.getElementById('quiz-input').addEventListener('keydown', e => {
  if (e.key === 'Enter') checkAnswer();
});


/* ============================================================
   파티클 (정답 시)
   ============================================================ */
function spawnParticles() {
  const container = document.getElementById('particle-container');
  const symbols   = ['💕','⭐','✨','💗','🌸','💖','🌟','💝','🎀'];
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;

  for (let i = 0; i < 24; i++) {
    const el      = document.createElement('span');
    el.className  = 'particle';
    const tx      = (Math.random() - 0.5) * 380;
    const ty      = -(Math.random() * 300 + 60);
    const rot     = (Math.random() - 0.5) * 580;
    const size    = Math.random() * 18 + 13;
    const delay   = Math.random() * 0.22;

    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.cssText = `
      left:${cx}px; top:${cy}px;
      font-size:${size}px;
      --tx:${tx}px; --ty:${ty}px; --rot:${rot}deg;
      animation: particleFly 0.95s ease-out ${delay}s forwards;
    `;
    container.appendChild(el);
    setTimeout(() => el.remove(), 1300 + delay * 1000);
  }
}


/* ============================================================
   3단계: 커튼
   ============================================================ */
function triggerCurtain() {
  document.getElementById('stage-quiz').style.display = 'none';
  const curtain = document.getElementById('stage-curtain');
  curtain.style.display = 'block';

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      document.querySelector('.curtain-left').classList.add('open');
      document.querySelector('.curtain-right').classList.add('open');
    });
  });

  setTimeout(() => {
    curtain.style.display = 'none';
    showTimeline();
  }, 1750);
}


/* ============================================================
   4단계: 타임라인
   ============================================================ */
function showTimeline() {
  document.body.classList.add('scrollable');
  document.getElementById('timeline-bg').style.display    = 'block';
  document.getElementById('stage-timeline').style.display = 'block';

  loadSeasonBackgrounds();
  buildTimeline();
  buildNav();
  buildReasons();

  // IntersectionObserver로 카드 등장 (즉시 등록)
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
    { threshold: 0.18 }
  );
  document.querySelectorAll('.timeline-item').forEach(item => observer.observe(item));

  // 레이아웃이 완전히 확정된 뒤 물결 선 생성 후 초기 진행도 적용
  // (이미지 404/레이아웃이 늦게 잡힐 수 있어 타이머 기반 재시도 — rAF는 비활성 탭에서 지연될 수 있음)
  function tryBuildLine(attempt) {
    if (!document.getElementById('timeline-wave')) buildWavyLine();
    updateTimelineLine();
    updateParallax();
    updateActiveNav();
    // 선이 안 만들어졌으면 재시도 (최대 8회 × 200ms)
    if (!document.getElementById('timeline-wave') && attempt < 8) {
      setTimeout(() => tryBuildLine(attempt + 1), 200);
    }
  }
  setTimeout(() => tryBuildLine(0), 300);

  // 인트로/계절/네비 등장
  setTimeout(() => {
    document.querySelector('.timeline-intro')?.classList.add('show');
    document.getElementById('season-indicator')?.classList.add('show');
    document.getElementById('timeline-nav')?.classList.add('show');
  }, 200);

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  window.scrollTo({ top: 0, behavior: 'instant' });
  updateBackground(0);

  // 자동 스크롤 설정
  // reverseScrolling: 인트로 역방향 스크롤 중 true
  let autoScrollPaused = true; // 역스크롤이 끝날 때까지 아래 방향 정지
  let reverseScrolling = false;
  let autoScrollTimer  = null;
  function pauseAutoScroll() {
    reverseScrolling = false; // 사용자 개입 시 역스크롤도 중단
    autoScrollPaused = true;
    clearTimeout(autoScrollTimer);
    autoScrollTimer = setTimeout(() => { autoScrollPaused = false; }, 2500);
  }
  window.addEventListener('wheel',     pauseAutoScroll, { passive: true });
  window.addEventListener('touchmove', pauseAutoScroll, { passive: true });
  window.addEventListener('keydown', e => {
    if ([' ','ArrowUp','ArrowDown','PageUp','PageDown','Home','End'].includes(e.key)) pauseAutoScroll();
  });

  // 레이아웃 확정 후: Day 200(맨 아래)으로 순간이동 → 빠르게 위로 역스크롤 → 자동스크롤 시작
  // rAF 2번으로 레이아웃이 완전히 잡힌 직후에 이동 (500ms 대기로 상단이 보이던 문제 해결)
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) { autoScrollPaused = false; return; }

    window.scrollTo({ top: maxScroll, behavior: 'instant' });
    reverseScrolling = true;

    (function reverseScrollTick() {
      if (!reverseScrolling) return;
      if (photoPopupOpen) { requestAnimationFrame(reverseScrollTick); return; }
      if (window.scrollY > 0) {
        // 상단 가까울수록 속도를 줄여 부드럽게 감속 (easing)
        const easedSpeed = Math.max(2, Math.round(80 * Math.pow(Math.min(window.scrollY / 1200, 1), 1.4)));
        window.scrollTo({ top: Math.max(0, window.scrollY - easedSpeed), behavior: 'instant' });
        updateTimelineLine();
        updateActiveNav();
        requestAnimationFrame(reverseScrollTick);
      } else {
        reverseScrolling = false;
        window.scrollTo({ top: 0, behavior: 'instant' });
        updateTimelineLine();
        // 상단 도착 후 잠깐 멈추고 자동 스크롤 시작
        setTimeout(() => { autoScrollPaused = false; }, 600);
      }
    })();
  }));

  // 자동스크롤은 '사랑하는 이유' 섹션 직전까지만
  const reasonsSection = document.getElementById('reasons-section');
  (function autoScrollTick() {
    if (!autoScrollPaused && !photoPopupOpen) {
      const stopY = reasonsSection
        ? reasonsSection.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.15
        : document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY < stopY) {
        window.scrollTo({ top: Math.min(stopY, window.scrollY + 4), behavior: 'instant' });
        updateTimelineLine();
        updateActiveNav();
      }
    }
    requestAnimationFrame(autoScrollTick);
  })();
}

function buildTimeline() {
  const wrapper = document.querySelector('.timeline-wrapper');

  CONFIG.TIMELINE.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = `timeline-item${item.special ? ' special' : ''}`;
    div.dataset.index = i;

    const hasEmoji = !!item.emoji;
    div.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="card-media${hasEmoji ? ' card-emoji-only' : ''}">
          <span class="media-emoji">${item.emoji || '📷'}</span>
          ${!hasEmoji ? `<img src="${item.photo}" alt="${item.day}" onerror="this.style.display='none'">` : ''}
        </div>
        <div class="card-body">
          <span class="timeline-day">${item.day}</span>
          <div class="timeline-date">${item.date}</div>
          ${item.label ? `<div class="timeline-label">${item.label}</div>` : ''}
          <p class="timeline-comment">${item.comment}</p>
        </div>
      </div>
    `;
    // 사진이 있는 카드 클릭 → 라이트박스
    if (!hasEmoji && item.photo) {
      const card = div.querySelector('.timeline-card');
      card.style.cursor = 'pointer';
      card.addEventListener('click', () => {
        const img = card.querySelector('img');
        if (!img || img.style.display === 'none') return; // 이미지 로드 실패 시 무시
        const lb    = document.getElementById('lightbox');
        const lbImg = document.getElementById('lightbox-img');
        const lbCap = document.getElementById('lightbox-caption');
        lbImg.src         = item.photo;
        lbCap.textContent = item.label ? `${item.day} · ${item.label}` : item.day;
        lb.classList.add('open');
        photoPopupOpen = true;
      });
    }

    wrapper.appendChild(div);
  });
}

/* ---- 최애 사진 모음 (폴라로이드 갤러리) 생성 ---- */
function buildReasons() {
  const list = document.getElementById('reasons-list');
  if (!list || !CONFIG.REASONS.length) return;

  // 카드마다 살짝 다른 기울기 (자연스러운 사진첩 느낌)
  const rotations = [-3.2, 2.1, -1.5, 3.8, -2.7];

  CONFIG.REASONS.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = 'gallery-item';
    div.style.setProperty('--rot', `${rotations[i % rotations.length]}deg`);
    div.style.setProperty('--delay', `${i * 0.12}s`);

    div.innerHTML = `
      <div class="polaroid" data-photo="${item.photo}" data-caption="${item.caption || ''}">
        <div class="polaroid-photo">
          ${item.photo ? `<img src="${item.photo}" alt="사진 ${i + 1}" onerror="this.style.display='none'">` : ''}
        </div>
        <p class="polaroid-caption">${item.caption || ''}</p>
      </div>
    `;
    list.appendChild(div);
  });

  // 폴라로이드 클릭 → 라이트박스
  list.querySelectorAll('.polaroid').forEach(card => {
    card.addEventListener('click', () => {
      const lb     = document.getElementById('lightbox');
      const lbImg  = document.getElementById('lightbox-img');
      const lbCap  = document.getElementById('lightbox-caption');
      lbImg.src    = card.dataset.photo;
      lbCap.textContent = card.dataset.caption;
      lb.classList.add('open');
    });
  });

  // 스크롤 등장 애니메이션
  const observer = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    }),
    { threshold: 0.15 }
  );
  list.querySelectorAll('.gallery-item').forEach(el => observer.observe(el));
}

/* ---- 라이트박스 닫기 ---- */
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  photoPopupOpen = false;
}
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('lightbox-backdrop').addEventListener('click', closeLightbox);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
});

/* ---- 우측 날짜 네비게이터 생성 ---- */
function buildNav() {
  const nav = document.getElementById('timeline-nav');
  if (!nav) return;
  nav.innerHTML = '';

  CONFIG.TIMELINE.forEach((item, i) => {
    const btn = document.createElement('button');
    btn.className = `nav-item${item.special ? ' special-nav' : ''}`;
    btn.dataset.index = i;
    btn.innerHTML = `<span class="nav-label">${item.day}</span><span class="nav-dot"></span>`;
    btn.addEventListener('click', () => {
      const target = document.querySelector(`.timeline-item[data-index="${i}"]`);
      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.35;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
    nav.appendChild(btn);
  });
}

/* ---- SVG 물결 선 생성 ---- */
function buildWavyLine() {
  const wrapper  = document.querySelector('.timeline-wrapper');
  const dots     = Array.from(document.querySelectorAll('.timeline-dot'));
  if (!dots.length) return;

  const isMobile = window.innerWidth <= 640;
  const wH       = wrapper.offsetHeight;
  const wW       = wrapper.offsetWidth;
  const centerX  = isMobile ? 22 : wW / 2;
  const amp      = isMobile ? 10 : 26; // 다이아몬드가 중심선 좌우로 흔들리는 폭(px)

  const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;

  // 각 dot을 곡선 위에 얹는다: 좌우로 살짝 오프셋(--dx)을 주고,
  // 그 (x,y) 점들을 부드러운 스플라인으로 이으면 선이 다이아몬드를 매끄럽게 관통한다.
  const dotPts = dots.map((d, i) => {
    const rect = d.getBoundingClientRect();
    const y    = rect.top + window.scrollY - wrapperTop + rect.height / 2; // 회전 마름모도 AABB 중심=실제 중심
    const dx   = (i % 2 === 0) ? -amp : amp; // 좌우 교번
    d.style.setProperty('--dx', dx + 'px');  // CSS 다이아몬드도 같은 위치로 이동
    return { x: centerX + dx, y };
  });

  // 첫 점 위 / 마지막 점 아래로 중앙 정렬된 lead-in/out 점을 둬서 시작·끝을 부드럽게
  const first = dotPts[0], last = dotPts[dotPts.length - 1];
  const pts = [
    { x: centerX, y: first.y - 48 },
    ...dotPts,
    { x: centerX, y: last.y + 48 }
  ];

  // Catmull-Rom 스플라인 → cubic bezier 변환 (모든 점을 부드럽게 통과, 접선 연속 → 꺾임 없음)
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || pts[i + 1];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  // SVG 생성
  const NS  = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.classList.add('timeline-svg');
  svg.setAttribute('width', wW);
  svg.setAttribute('height', wH);
  svg.setAttribute('viewBox', `0 0 ${wW} ${wH}`);

  // 은은한 글로우 필터 (얇은 선이 살짝 빛나도록)
  const defs = document.createElementNS(NS, 'defs');
  defs.innerHTML = `
    <filter id="waveGlow" x="-60%" y="-3%" width="220%" height="106%">
      <feGaussianBlur in="SourceGraphic" stdDeviation="2" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  `;
  svg.appendChild(defs);

  // 아주 옅은 후광 (깊이감) — 가는 선
  const glowPath = document.createElementNS(NS, 'path');
  glowPath.setAttribute('d', d);
  glowPath.setAttribute('fill', 'none');
  glowPath.setAttribute('stroke', 'rgba(255,255,255,0.12)');
  glowPath.setAttribute('stroke-width', '4');
  glowPath.setAttribute('stroke-linecap', 'round');
  svg.appendChild(glowPath);

  // 메인 선 — 가느다란 흰 선
  const pathEl = document.createElementNS(NS, 'path');
  pathEl.setAttribute('d', d);
  pathEl.setAttribute('fill', 'none');
  pathEl.setAttribute('stroke', 'rgba(255,255,255,0.72)');
  pathEl.setAttribute('stroke-width', '1.8');
  pathEl.setAttribute('stroke-linecap', 'round');
  pathEl.setAttribute('filter', 'url(#waveGlow)');
  pathEl.id = 'timeline-wave';
  svg.appendChild(pathEl);

  // DOM에 삽입 후 getTotalLength
  wrapper.insertBefore(svg, wrapper.firstChild);

  try {
    const len = pathEl.getTotalLength();
    pathEl.style.strokeDasharray  = len;
    pathEl.style.strokeDashoffset = len;
    glowPath.style.strokeDasharray  = len;
    glowPath.style.strokeDashoffset = len;
    wrapper.dataset.waveLen = len;

    // Y위치 → path 실제 길이 룩업 테이블 (300샘플)
    // 물결선은 좌우 이동이 있어 path-length와 Y가 비선형 → 이 테이블로 정확히 매핑
    const SAMPLES = 300;
    const waveLookup = [];
    for (let s = 0; s <= SAMPLES; s++) {
      const l  = (s / SAMPLES) * len;
      const pt = pathEl.getPointAtLength(l);
      waveLookup.push({ y: pt.y, len: l });
    }
    wrapper._waveLookup = waveLookup;

    // 각 다이아몬드가 선 위 어느 지점에 있는지 → progress(=scrolled/wH)와 같은 단위(높이 비율)로 비교
    dotLitThresholds = dotPts.map(pt => pt.y / wH);

    // Day 200 이후 미래로 이어지는 꼬리 선 (그라디언트로 흐릿하게 사라짐)
    const tailY0 = last.y + 48;  // 현재 path 끝점 (lead-out)
    const tailY1 = last.y + 420; // 꼬리 끝 (흐릿하게 소멸)

    const tailFadeGrad = document.createElementNS(NS, 'linearGradient');
    tailFadeGrad.id = 'tailFade';
    tailFadeGrad.setAttribute('x1', '0'); tailFadeGrad.setAttribute('x2', '0');
    tailFadeGrad.setAttribute('y1', tailY0.toFixed(0));
    tailFadeGrad.setAttribute('y2', tailY1.toFixed(0));
    tailFadeGrad.setAttribute('gradientUnits', 'userSpaceOnUse');
    tailFadeGrad.innerHTML = `
      <stop offset="0%"   stop-color="rgba(255,255,255,0.65)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0)"/>`;
    defs.appendChild(tailFadeGrad);

    const tailGlowGrad = document.createElementNS(NS, 'linearGradient');
    tailGlowGrad.id = 'tailGlowFade';
    tailGlowGrad.setAttribute('x1', '0'); tailGlowGrad.setAttribute('x2', '0');
    tailGlowGrad.setAttribute('y1', tailY0.toFixed(0));
    tailGlowGrad.setAttribute('y2', tailY1.toFixed(0));
    tailGlowGrad.setAttribute('gradientUnits', 'userSpaceOnUse');
    tailGlowGrad.innerHTML = `
      <stop offset="0%"   stop-color="rgba(255,255,255,0.10)"/>
      <stop offset="100%" stop-color="rgba(255,255,255,0)"/>`;
    defs.appendChild(tailGlowGrad);

    const tailD = `M ${centerX.toFixed(1)} ${tailY0.toFixed(1)} L ${centerX.toFixed(1)} ${tailY1.toFixed(1)}`;

    const tailLen = tailY1 - tailY0; // 420px

    const tailGlow = document.createElementNS(NS, 'path');
    tailGlow.setAttribute('d', tailD);
    tailGlow.setAttribute('fill', 'none');
    tailGlow.setAttribute('stroke', 'url(#tailGlowFade)');
    tailGlow.setAttribute('stroke-width', '4');
    tailGlow.setAttribute('stroke-linecap', 'round');
    tailGlow.id = 'timeline-tail-glow';
    tailGlow.style.strokeDasharray  = tailLen;
    tailGlow.style.strokeDashoffset = tailLen; // 처음엔 완전히 숨김
    svg.appendChild(tailGlow);

    const tailLine = document.createElementNS(NS, 'path');
    tailLine.setAttribute('d', tailD);
    tailLine.setAttribute('fill', 'none');
    tailLine.setAttribute('stroke', 'url(#tailFade)');
    tailLine.setAttribute('stroke-width', '1.8');
    tailLine.setAttribute('stroke-linecap', 'round');
    tailLine.id = 'timeline-tail';
    tailLine.style.strokeDasharray  = tailLen;
    tailLine.style.strokeDashoffset = tailLen; // 처음엔 완전히 숨김
    svg.appendChild(tailLine);

    // updateTimelineLine에서 참조할 수 있도록 wrapper에 저장
    wrapper._tailY0  = tailY0;
    wrapper._tailLen = tailLen;

    svg.style.overflow = 'visible'; // wrapper 밖으로도 꼬리가 보이도록
  } catch (_) {
    const approx = wH * 1.25;
    pathEl.style.strokeDasharray  = approx;
    pathEl.style.strokeDashoffset = approx;
    glowPath.style.strokeDasharray  = approx;
    glowPath.style.strokeDashoffset = approx;
    wrapper.dataset.waveLen = approx;
    // 폴백: y 위치로 임계값 근사
    const y0 = pts[0].y, y1 = pts[pts.length - 1].y;
    dotLitThresholds = dotPts.map(pt => (pt.y - y0) / (y1 - y0));
  }

  // CSS 직선 숨기기
  const cssLine = document.querySelector('.timeline-line');
  if (cssLine) cssLine.style.opacity = '0';
}


/* ---- 스크롤 이벤트 (rAF 스로틀) ---- */
let scrollTicking = false;
function onScroll() {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    const scrollY  = window.scrollY;
    const docH     = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docH > 0 ? Math.min(Math.max(scrollY / docH, 0), 1) : 0;

    updateBackground(progress);
    updateTimelineLine();
    updateParallax();
    updateActiveNav();
    updateGalleryBg();
    scrollTicking = false;
  });
}

/* 리사이즈 시 물결 선 재계산 */
let resizeTimer = null;
function onResize() {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    document.querySelector('.timeline-svg')?.remove();
    if (document.querySelector('.timeline-wrapper')) {
      buildWavyLine();
      updateTimelineLine();
    }
  }, 200);
}

/* 계절 배경 사진 로드 (없으면 폴백 그라디언트) */
function loadSeasonBackgrounds() {
  ['winter', 'spring', 'summer'].forEach(season => {
    const el = document.getElementById('bg-' + season);
    if (!el) return;
    const src = CONFIG.BACKGROUNDS[season];
    const img = new Image();
    img.onload  = () => { el.style.backgroundImage = `url("${src}")`; };
    img.onerror = () => { el.style.backgroundImage = CONFIG.BG_FALLBACK[season]; el.dataset.fallback = '1'; };
    img.src = src;
  });
}

/* 0~1 구간 선형 램프 (a→b 사이를 0→1로) */
function ramp(p, a, b) {
  return Math.min(Math.max((p - a) / (b - a), 0), 1);
}

/* 배경 계절 크로스페이드 (스크롤 진행도 기반) */
function updateBackground(progress) {
  // winter(맨 아래, 항상 1) ← spring ← summer 순으로 위에 덮으며 페이드인
  const spring = ramp(progress, 0.26, 0.5);
  const summer = ramp(progress, 0.6, 0.84);
  const springEl = document.getElementById('bg-spring');
  const summerEl = document.getElementById('bg-summer');
  if (springEl) springEl.style.opacity = spring;
  if (summerEl) summerEl.style.opacity = summer;
}

/* ---- 이미지 패럴랙스 ---- */
function updateParallax() {
  const vh = window.innerHeight;
  document.querySelectorAll('.timeline-item').forEach(item => {
    const img = item.querySelector('.card-media img');
    if (!img) return;
    const rect = item.getBoundingClientRect();
    if (rect.bottom < -100 || rect.top > vh + 100) return; // 화면 밖 스킵
    // 요소 중심이 뷰포트 중심에서 떨어진 정도 (-1 ~ 1)
    const center = rect.top + rect.height / 2;
    const rel    = (center - vh / 2) / (vh / 2);
    img.style.setProperty('--py', `${(rel * 16).toFixed(1)}px`);
  });
}

/* ---- 활성 날짜(네비/계절) 추적 ---- */
let activeIndex = -1;
function updateActiveNav() {
  const items = document.querySelectorAll('.timeline-item');
  if (!items.length) return;

  const target = window.innerHeight * 0.42; // 이 지점에 가장 가까운 항목이 활성
  let best = 0, bestDist = Infinity;
  items.forEach((item, i) => {
    const rect = item.getBoundingClientRect();
    const dist = Math.abs(rect.top + 40 - target);
    if (dist < bestDist) { bestDist = dist; best = i; }
  });

  if (best === activeIndex) return;
  activeIndex = best;

  const nav = document.getElementById('timeline-nav');
  document.querySelectorAll('.nav-item').forEach((n, i) =>
    n.classList.toggle('active', i === best)
  );
  // active 항목이 nav 중앙에 오도록 nav 자체를 스크롤
  if (nav) {
    const activeBtn = nav.children[best];
    if (activeBtn) {
      nav.scrollTop = activeBtn.offsetTop - nav.clientHeight / 2 + activeBtn.offsetHeight / 2;
    }
  }
  items.forEach((item, i) => item.classList.toggle('active-dot', i === best));
  updateSeason(CONFIG.TIMELINE[best].season);
}

/* ---- 갤러리 섹션 배경 & 계절 인디케이터 ---- */
function updateGalleryBg() {
  const section = document.getElementById('reasons-section');
  const bgEl    = document.getElementById('bg-gallery');
  const indicator = document.getElementById('season-indicator');
  if (!section || !bgEl) return;

  const rect = section.getBoundingClientRect();
  // 섹션 상단이 화면 하단 20% 안에 들어오면 갤러리 배경 활성화
  const inGallery = rect.top < window.innerHeight * 0.8 && rect.bottom > 0;

  bgEl.classList.toggle('active', inGallery);
  if (indicator) indicator.classList.toggle('hidden-for-gallery', inGallery);
}

/* ---- 계절 인디케이터 업데이트 ---- */
let currentSeason = null;
function updateSeason(season) {
  if (season === currentSeason) return;
  currentSeason = season;

  const info     = CONFIG.SEASONS[season];
  if (!info) return;
  const indicator = document.getElementById('season-indicator');
  document.getElementById('season-emoji').textContent = info.emoji;
  document.getElementById('season-name').textContent  = info.name;

  // 팝 애니메이션 재실행
  indicator.classList.remove('pop');
  void indicator.offsetWidth;
  indicator.classList.add('pop');
}

/* SVG 물결 선 진행도 업데이트 */
function updateTimelineLine() {
  const wrapper = document.querySelector('.timeline-wrapper');
  if (!wrapper) return;

  const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
  const wrapperH   = wrapper.offsetHeight;
  const scrolled   = window.scrollY - wrapperTop + window.innerHeight * 0.5;
  const progress   = Math.min(Math.max(scrolled / wrapperH, 0), 1);

  const wavePath  = document.getElementById('timeline-wave');
  const waveLen   = parseFloat(wrapper.dataset.waveLen || 0);
  const glowPaths = document.querySelector('.timeline-svg path:first-of-type');

  if (wavePath && waveLen) {
    let offset;
    const lookup = wrapper._waveLookup;
    if (lookup) {
      // 현재 Y위치(뷰포트 중앙)에 해당하는 실제 path 길이를 룩업 테이블로 정확히 계산
      const targetY = scrolled; // wrapper 기준 Y 좌표
      let pathLen = 0;
      if (targetY <= lookup[0].y) {
        pathLen = 0;
      } else if (targetY >= lookup[lookup.length - 1].y) {
        pathLen = waveLen;
      } else {
        for (let i = 0; i < lookup.length - 1; i++) {
          if (lookup[i].y <= targetY && targetY <= lookup[i + 1].y) {
            const dY = lookup[i + 1].y - lookup[i].y;
            const t  = dY > 0 ? (targetY - lookup[i].y) / dY : 0;
            pathLen  = lookup[i].len + t * (lookup[i + 1].len - lookup[i].len);
            break;
          }
        }
      }
      offset = Math.max(0, waveLen - pathLen);
    } else {
      offset = waveLen * (1 - progress); // 룩업 테이블 없을 때 폴백
    }
    wavePath.style.strokeDashoffset = offset;
    if (glowPaths && glowPaths !== wavePath) glowPaths.style.strokeDashoffset = offset;
  } else {
    const fill = document.getElementById('timeline-fill');
    if (fill) fill.style.height = `${progress * 100}%`;
  }

  // 선의 끝이 각 다이아몬드에 도달하면 별처럼 점등 (지나치기 전엔 어둑하게 대기)
  if (dotLitThresholds.length) {
    const items = document.querySelectorAll('.timeline-item');
    items.forEach((item, i) => {
      const th = dotLitThresholds[i];
      if (th == null) return;
      item.classList.toggle('lit', progress >= th - 0.003);
    });
  }

  // 꼬리 선: Day 200 이후 scrolled가 tailY0을 지나면 그리기 시작
  const tailLine = document.getElementById('timeline-tail');
  const tailGlow = document.getElementById('timeline-tail-glow');
  if (tailLine && wrapper._tailY0 != null) {
    const tailScrolled = scrolled - wrapper._tailY0;
    const tailProgress = Math.min(Math.max(tailScrolled / wrapper._tailLen, 0), 1);
    const tailOffset   = wrapper._tailLen * (1 - tailProgress);
    tailLine.style.strokeDashoffset = tailOffset;
    if (tailGlow) tailGlow.style.strokeDashoffset = tailOffset;
  }
}

document.getElementById('heart-end').addEventListener('click', showLetter);


/* ============================================================
   5단계: 편지
   ============================================================ */
let letterDismissable = false; // 편지를 다 읽기 전엔 바깥 클릭으로 닫히지 않음

function showLetter() {
  const el = document.getElementById('stage-letter');
  el.style.display = 'flex';
  el.style.opacity = '0';
  requestAnimationFrame(() => {
    el.style.transition = 'opacity 0.5s ease';
    el.style.opacity    = '1';
  });
  startTypewriter();
}

// 편지지(카드) 바깥 화면을 누르면 타임라인으로 복귀
document.getElementById('stage-letter').addEventListener('click', (e) => {
  if (!letterDismissable) return;
  if (e.target.closest('.letter-card')) return; // 카드 안쪽 클릭은 무시
  closeLetter();
});

function closeLetter() {
  const el = document.getElementById('stage-letter');
  el.style.transition = 'opacity 0.5s ease';
  el.style.opacity    = '0';
  document.getElementById('letter-hint')?.classList.remove('show');
  setTimeout(() => {
    el.style.display = 'none';
    // 타임라인 끝 하트로 부드럽게 이동
    document.getElementById('heart-end')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 500);
}

function startTypewriter() {
  const textEl = document.getElementById('letter-text');
  const text   = CONFIG.LETTER_CONTENT;
  let index    = 0;
  textEl.textContent = '';

  const interval = setInterval(() => {
    textEl.textContent += text[index];
    index++;
    if (index >= text.length) {
      clearInterval(interval);
      textEl.classList.add('done');
      setTimeout(() => {
        document.getElementById('letter-closing').classList.add('show');
        launchConfetti();
      }, 600);
      setTimeout(() => {
        letterDismissable = true;
        document.getElementById('letter-hint')?.classList.add('show');
      }, 1800);
    }
  }, 48);
}

function launchConfetti() {
  if (typeof confetti === 'undefined') return;
  const colors = ['#ff6b9d','#ff8cc8','#ffd700','#ff6b6b','#ffb3c6','#cdb4db'];
  const end    = Date.now() + 3500;

  (function frame() {
    confetti({ particleCount: 4, angle: 60,  spread: 58, origin: { x: 0, y: 0.65 }, colors });
    confetti({ particleCount: 4, angle: 120, spread: 58, origin: { x: 1, y: 0.65 }, colors });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}


/* ============================================================
   퀴즈 카드 3D 틸트 효과 (마우스 추적)
   ============================================================ */
function resetCardTilt() {
  const card = document.getElementById('quiz-card');
  if (!card) return;
  card.style.transform = '';
  card.style.setProperty('--mx', '50%');
  card.style.setProperty('--my', '30%');
}

function initQuizCard3D() {
  const stage = document.getElementById('stage-quiz');
  // 터치 기기는 hover 없으므로 제외
  if (!stage || !window.matchMedia('(hover: hover)').matches) return;

  stage.addEventListener('mousemove', e => {
    if (isTransitioning) return;
    const card = document.getElementById('quiz-card');
    if (!card || card.classList.contains('shake')) return;

    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    // -1 ~ 1 범위로 정규화
    const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (rect.width  / 2)));
    const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / (rect.height / 2)));
    const maxTilt = 9;

    card.style.transform =
      `perspective(900px) rotateY(${(dx * maxTilt).toFixed(2)}deg) rotateX(${(-dy * maxTilt).toFixed(2)}deg) scale3d(1.012,1.012,1.012)`;

    // 스페큘러 하이라이트 위치
    const mx = ((e.clientX - rect.left) / rect.width  * 100).toFixed(1);
    const my = ((e.clientY - rect.top)  / rect.height * 100).toFixed(1);
    card.style.setProperty('--mx', mx + '%');
    card.style.setProperty('--my', my + '%');
  });

  stage.addEventListener('mouseleave', resetCardTilt);
}

initQuizCard3D();

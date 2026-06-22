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
    { date: "2024.12.12", day: "Day 1",   label: "연애 시작", comment: "우리가 처음 시작한 날 💕",       photo: "images/photo_001.jpg", season: "winter", special: false },
    { date: "2025.01.??", day: "Day ??",  label: "",          comment: "겨울의 따뜻한 기억 ❄️",          photo: "images/photo_002.jpg", season: "winter", special: false },
    { date: "2025.02.??", day: "Day ??",  label: "",          comment: "함께한 겨울 끝자락 🌨",           photo: "images/photo_003.jpg", season: "winter", special: false },
    { date: "2025.03.??", day: "Day ??",  label: "",          comment: "봄이 왔어, 우리에게도 🌸",       photo: "images/photo_004.jpg", season: "spring", special: false },
    { date: "2025.06.29", day: "Day 200", label: "오늘",      comment: "200일이나 함께했어 🎉",           photo: "images/photo_005.jpg", season: "summer", special: true  }
  ],

  /* ---- 계절 정보 (인디케이터 표시) ---- */
  SEASONS: {
    winter: { emoji: "❄️", name: "겨울" },
    spring: { emoji: "🌸", name: "봄" },
    summer: { emoji: "☀️", name: "여름" }
  },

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

  /* ---- 블롭 배경 설정 ---- */
  BLOBS: [
    { w: 420, h: 380, l: "65%",  t: "-12%", color: "#ffb3c6", dur: 18, delay: 0,  op: 0.26 },
    { w: 310, h: 340, l: "-8%",  t: "55%",  color: "#ffc8dd", dur: 22, delay: 4,  op: 0.20 },
    { w: 230, h: 210, l: "42%",  t: "68%",  color: "#cdb4db", dur: 14, delay: 8,  op: 0.18 },
    { w: 270, h: 290, l: "12%",  t: "-8%",  color: "#ffafcc", dur: 20, delay: 11, op: 0.16 }
  ]
};


/* ============================================================
   상태
   ============================================================ */
let currentQuizIndex = 0;
let isTransitioning   = false; // 퀴즈 전환 중 중복 입력 방지
let dotLitThresholds  = [];    // 각 다이아몬드의 선 점등 임계값(0~1)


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
      blob.style.cssText = `
        width:${cfg.w}px; height:${cfg.h}px;
        left:${cfg.l}; top:${cfg.t};
        background: radial-gradient(circle at 38% 38%, ${cfg.color}cc, ${cfg.color}33);
        --dur:${cfg.dur}s; --op:${cfg.op};
        animation-delay:${cfg.delay}s, ${cfg.delay}s;
        --x1:${rand(10,24)}px; --y1:-${rand(10,18)}px;
        --x2:-${rand(12,20)}px; --y2:${rand(18,28)}px;
        --x3:${rand(8,18)}px; --y3:-${rand(14,22)}px;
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
  window.scrollTo({ top: 0, behavior: 'smooth' });
  updateBackground(0);
}

function buildTimeline() {
  const wrapper = document.querySelector('.timeline-wrapper');

  CONFIG.TIMELINE.forEach((item, i) => {
    const div = document.createElement('div');
    div.className = `timeline-item${item.special ? ' special' : ''}`;
    div.dataset.index = i;

    div.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <div class="card-media">
          <span class="media-emoji">📷</span>
          <img src="${item.photo}" alt="${item.day}"
               onerror="this.style.display='none'">
        </div>
        <div class="card-body">
          <span class="timeline-day">${item.day}</span>
          <div class="timeline-date">${item.date}</div>
          ${item.label ? `<div class="timeline-label">${item.label}</div>` : ''}
          <p class="timeline-comment">${item.comment}</p>
        </div>
      </div>
    `;
    wrapper.appendChild(div);
  });
}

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

    // 각 다이아몬드가 선 위 어느 지점(길이 비율)에 있는지 → 선이 거기 닿으면 점등
    dotLitThresholds = dotPts.map(pt => {
      let bestL = 0, bestD = Infinity;
      const steps = 160;
      for (let s = 0; s <= steps; s++) {
        const L = len * s / steps;
        const P = pathEl.getPointAtLength(L);
        const dd = Math.abs(P.y - pt.y) + Math.abs(P.x - pt.x) * 0.2;
        if (dd < bestD) { bestD = dd; bestL = L; }
      }
      return bestL / len;
    });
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

  document.querySelectorAll('.nav-item').forEach((n, i) =>
    n.classList.toggle('active', i === best)
  );
  items.forEach((item, i) => item.classList.toggle('active-dot', i === best));
  updateSeason(CONFIG.TIMELINE[best].season);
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
  const scrolled   = window.scrollY - wrapperTop + window.innerHeight * 0.65;
  const progress   = Math.min(Math.max(scrolled / wrapperH, 0), 1);

  const wavePath  = document.getElementById('timeline-wave');
  const waveLen   = parseFloat(wrapper.dataset.waveLen || 0);
  const glowPaths = document.querySelector('.timeline-svg path:first-of-type');

  if (wavePath && waveLen) {
    const offset = waveLen * (1 - progress);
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

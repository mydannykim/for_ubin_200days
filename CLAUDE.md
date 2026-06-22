# 여자친구 200일 기념 웹사이트

## 프로젝트 목적
조유빈에게 주는 200일 기념 선물 웹사이트. GitHub Pages 배포 예정.

## 파일 구조
```
200/
├── index.html       # 메인 HTML (단일 파일로 모든 단계 포함)
├── style.css        # 전체 스타일
├── script.js        # 전체 인터랙션 로직
├── images/          # 사진 폴더
│   ├── bg-winter.jpg  → 타임라인 겨울 배경 (현재 임시 그라디언트 placeholder)
│   ├── bg-spring.jpg  → 타임라인 봄 배경   (현재 임시 placeholder)
│   ├── bg-summer.jpg  → 타임라인 여름 배경 (현재 임시 placeholder)
│   ├── photo_001.jpg  → Day 1 카드 사진 (2024.12.12)
│   ├── photo_002.jpg  → Day ?? (2025.01)
│   ├── photo_003.jpg  → Day ?? (2025.02)
│   ├── photo_004.jpg  → Day ?? (2025.03)
│   └── photo_005.jpg  → Day 200 (2025.06.29) - 특별 강조
├── CLAUDE.md        # 이 파일
└── README.md        # 원본 기획 문서
```

> ⚠️ `bg-winter/spring/summer.jpg`는 지금 파이썬으로 만든 **임시 그라디언트 placeholder**.
> 실제 계절 사진을 같은 파일명으로 덮어쓰면 자동 적용됨. 파일이 없으면 `CONFIG.BG_FALLBACK` 그라디언트로 폴백.

## 핵심 수정 포인트 (나중에 여기만 수정)

### script.js 상단 CONFIG 객체
- `CONFIG.QUIZ` - 퀴즈 문제/정답 변경 시
- `CONFIG.TIMELINE` - 날짜, 코멘트, 카드 사진 경로 추가/수정 시
- `CONFIG.BACKGROUNDS` - 계절 배경 사진 경로 (winter/spring/summer)
- `CONFIG.BG_FALLBACK` - 배경 사진 없을 때 폴백 그라디언트
- `CONFIG.LETTER_CONTENT` - 편지 내용 교체 시

### 카드 사진 추가 방법
1. `images/` 폴더에 사진 파일 추가
2. `CONFIG.TIMELINE[n].photo` 경로가 이미 `images/photo_00n.jpg`로 설정됨
3. 파일명만 맞추면 자동으로 표시됨 (없으면 📷 placeholder)

### 계절 배경 사진 교체 방법
1. `images/bg-winter.jpg`, `bg-spring.jpg`, `bg-summer.jpg` 를 실제 사진으로 덮어쓰기
2. 스크롤에 따라 winter→spring→summer 가 opacity 크로스페이드됨
3. 사진이 없으면 `CONFIG.BG_FALLBACK` 그라디언트가 대신 표시됨

### 타임라인 날짜 추가 방법
`script.js`의 `CONFIG.TIMELINE` 배열에서:
```js
{ date: "2025.01.??", day: "Day ??", label: "추억 이름", comment: "툴팁 텍스트", photo: "images/photo_002.jpg", special: false }
```
→ `date`, `day`, `label`, `comment` 수정 후 저장

## 주요 날짜 (확정)
- Day 1: 2024.12.12 (연애 시작)
- Day 200: 2025.06.29 (200일 기념일) ← README의 06.20은 계산 오류, 06.29가 정확

## 전체 플로우
1단계 인트로 → 2단계 퀴즈(3문제) → 3단계 커튼 오픈 → 4단계 타임라인(스크롤) → 5단계 편지

## 퀴즈 정답
- Q1: 조유빈
- Q2: 김성현
- Q3: 200

## 기술 스택
- 순수 HTML + CSS + JS (라이브러리 없음)
- canvas-confetti CDN (편지 완료 후 컨페티 효과)
- 모바일 반응형 (미디어쿼리 640px 기준)

## GitHub Pages 배포
- 모든 경로 상대경로 사용
- `gh-pages` 브랜치 또는 `main` 브랜치 루트로 배포 가능
- 배포 후 URL: `https://[username].github.io/[repo-name]/`

## 기술 구현 메모

### 버그 이력
- **퀴즈 2번 미표시 버그**: CSS `animation-fill-mode: forwards`로 인해 slide-out 후 카드가 opacity:0 상태로 고정됨. 해결: `void card.offsetWidth` 강제 리플로우 삽입.

### 타임라인 물결 선 (SVG)
- `buildWavyLine()` 함수: 각 `.timeline-dot` 의 실제 y 좌표를 읽어 SVG 경로 생성
- 모든 dot이 center x에 위치 → 파형이 중심을 기준으로 좌우 진동 (sine wave 효과)
- 스크롤에 따라 `stroke-dashoffset` 감소 → 위→아래로 그려지는 효과
- 모바일: x=16px 기준, amplitude=12px / 데스크탑: x=50% 기준, amplitude=46px
- ⚠️ 생성 타이밍: 레이아웃 확정 후 `setTimeout(120ms)+rAF` 안에서 호출해야 dot 좌표가 정확. 생성 직후 `updateTimelineLine()` 호출로 초기 진행도 렌더 필요 (안 하면 dashoffset이 최대값=선 안 보임)
- 리사이즈 시 `onResize()`가 기존 SVG 제거 후 재생성

### 유기적 디자인 (v2)
- 블롭 배경: 인트로/퀴즈 섹션에 JS로 동적 생성, `filter: blur(72px)`
- 카드: glassmorphism (`backdrop-filter: blur`, 반투명 배경)
- 색상: pink + peach + lavender 조합으로 단색 느낌 탈피

### 시네마틱 타임라인 (v4 — Giant Magellan 레퍼런스 퀄리티)
세로 스크롤 + 교차 카드 + 계절 배경 사진(크로스페이드).
- **계절 배경 사진** (`#timeline-bg` 안 `.bg-season` 3장 + `.bg-overlay`): 스크롤 진행도로 opacity 크로스페이드. winter(맨 아래, 항상 1) ← spring ← summer 순으로 위에 덮음. `updateBackground()`가 `ramp()`로 opacity 계산. 위에 은은한 어두운 오버레이로 흰 텍스트 가독성 확보. (그리드는 v4에서 제거)
- **시네마틱 등장**: 카드가 `translateY+translateX+scale+blur` → 0 으로 등장 (expo-out 0.95s). IntersectionObserver(threshold 0.18)가 `.visible` 토글
- **이미지 패럴랙스**: `updateParallax()`가 각 카드 이미지의 `--py`(±16px)를 뷰포트 중심 기준으로 갱신. 이미지는 118% 높이로 오버사이즈
- **얇은 흰색 물결 선** (`buildWavyLine`): stroke-width 1.8 흰색(0.72) + 옅은 후광(0.12) + 은은한 글로우 필터.
  - ⚠️ 꺾임 방지: 점을 모두 centerX에 두고 구간마다 좌우로 휘게 하면 점에서 접선이 안 맞아 **꺾임**이 생김. 그래서 각 dot에 좌우 오프셋(`--dx`, 데스크탑 ±26 / 모바일 ±10)을 주어 곡선 위에 얹고, 그 점들을 **Catmull‑Rom 스플라인 → cubic bezier**로 이어 접선 연속(C1)을 보장 → 다이아몬드를 매끄럽게 관통. dot의 CSS `--dx`와 SVG 점 x좌표(centerX+dx)를 동일하게 맞춤
  - 첫 점 위 -48 / 마지막 점 아래 +48 에 centerX 정렬 lead-in/out 점을 둬 시작·끝을 부드럽게
- **마름모 발광 점** (`.timeline-dot`): 흰색 사각형 `translateX(calc(-50% + var(--dx))) rotate(45deg)`. 활성 항목(`.active-dot`)은 더 밝게, Day 200은 골드 마름모. (회전 마름모의 중심 y는 `getBoundingClientRect().top + rect.height/2` 로 정확히 계산)
- **선 도달 시 별처럼 점등** (`.lit`): 점은 기본적으로 어둑하게 대기(scale 0.62, opacity 0.65, 후광 숨김). 선의 끝(draw progress)이 각 점에 닿으면 `.timeline-item`에 `.lit` 토글 → `dotIgnite`(스케일 팝+밝기 플래시) + `::after` `starFlash`(4방향 별빛 한 번) + `::before` 후광 pulse 점등.
  - `buildWavyLine`에서 각 점의 선상 길이 비율을 `getPointAtLength` 스캔으로 구해 `dotLitThresholds`에 저장(폴백: y 비율). `updateTimelineLine`에서 `progress >= threshold` 면 `.lit` 부여. 위로 스크롤하면 선이 되감기며 점도 다시 대기 → 재도달 시 다시 반짝
- **계절 인디케이터** (`#season-indicator`): 좌상단 고정. 활성 항목의 `season` 값으로 ❄️겨울/🌸봄/☀️여름 표시, 변경 시 pop 애니메이션
- **날짜 네비게이터** (`#timeline-nav`): 우측 고정. 클릭 시 해당 항목으로 스크롤, 활성 항목 하이라이트. 모바일은 라벨 숨기고 점만
- **활성 추적** (`updateActiveNav`): 뷰포트 42% 지점에 가장 가까운 항목을 active로 → 네비+계절+마름모 동기화
- 스크롤 핸들러는 `requestAnimationFrame` 스로틀(`scrollTicking`)로 성능 최적화
- 카드 데이터: `data-index`로 항목↔네비 매핑. 코멘트는 카드 본문에 항상 노출

## 남은 작업
- [ ] 타임라인 2~4번 날짜/코멘트 입력 (사용자가 나중에 알려줄 예정)
- [ ] images/ 폴더에 사진 5장 추가
- [ ] LETTER_CONTENT 편지 내용 작성
- [ ] GitHub 배포

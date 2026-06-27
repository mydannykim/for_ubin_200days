# 조유빈에게 주는 200일 기념 웹사이트

조유빈에게 주는 200일 기념 선물 웹사이트. GitHub Pages 배포 예정.

---

## 전체 플로우

```
인트로 → 퀴즈(3문제) → 커튼 오픈 → 타임라인(스크롤) → 사랑하는 이유 → 편지
```

---

## 현재 진행 상태

### ✅ 완료
- **인트로·퀴즈·커튼** — 오로라 배경, 3D 카드 틸트, specular highlight, 커튼 오픈 애니메이션
- **타임라인** — 64개 항목 (D-13 ~ Day 200) 전부 입력 + 사진 연결 완료
  - SVG 물결선 + 마름모 점 (Y↔path-length 룩업 테이블로 선형 오차 제거)
  - 커튼 후 Day 200 즉시 이동 → easing 역스크롤 → 상단 → 자동스크롤 (4px/frame)
  - 자동스크롤: 이유 섹션 직전 정지, 사진 팝업 열리면 중단
  - Day 200 이후 꼬리 선 (gradient로 흐릿하게 소멸, 스크롤 연동)
  - 특별 항목(Day 1·74·100·200) 황금 아우라 펄스 애니메이션
  - 계절별 배경 크로스페이드 (winter → spring → summer)
  - nav 점 88vh 내 active 항목 중앙 추적
  - 카드 클릭 → 라이트박스 사진 팝업 (Day 1 제외 63개)
  - 노트북 화면 대응 (1040px / 1200px+ 와이드 레이아웃)

### 🔲 남은 작업
- [ ] `love_reasons/REASONS.md` — 이유 5개 작성 후 **"이유 섹션 업데이트해줘"**
- [ ] `love_reasons/photo_1.jpg ~ photo_5.jpg` — 사진 추가 (선택)
- [ ] `letter.txt` — 편지 작성 후 **"편지 업데이트해줘"**
- [ ] `images/bg-winter.jpg` / `bg-spring.jpg` / `bg-summer.jpg` — 계절 배경 사진 교체 (선택, 없으면 그라디언트)
- [ ] GitHub Pages 배포

---

## 콘텐츠 작성 방법

### 사랑하는 이유
1. `love_reasons/REASONS.md` 작성
2. 사진(선택) → `love_reasons/photo_1.jpg ~ photo_5.jpg`
3. Claude에게 **"이유 섹션 업데이트해줘"**

```
1. 웃을 때 눈이 없어지는 게 너무 귀여워서
2. 항상 내 얘기를 잘 들어줘서
...
```

### 편지
1. `letter.txt` 작성 (줄바꿈 그대로 반영)
2. Claude에게 **"편지 업데이트해줘"**
3. 글자 깨지면 내용 Claude에게 직접 붙여넣기

### 타임라인 항목 추가 시
1. `timeline/TIMELINE.md` 에 블록 추가 (형식은 기존 항목 참고)
2. 사진 → `timeline/YYYY_MM_DD.jpg` (폴더 없이 직접 저장)
3. Claude에게 **"타임라인 업데이트해줘"**

### 계절 배경 사진 교체 (선택)
`images/bg-winter.jpg`, `bg-spring.jpg`, `bg-summer.jpg` 를 실제 사진으로 덮어쓰면 자동 적용.

---

## 폴더 구조

```
200/
├── index.html
├── style.css
├── script.js               # 모든 콘텐츠 데이터는 상단 CONFIG 객체에
├── images/
│   ├── bg-winter.jpg       # 계절 배경 (없으면 그라디언트 폴백)
│   ├── bg-spring.jpg
│   └── bg-summer.jpg
│
│   ※ 아래는 .gitignore — GitHub에 올라가지 않음
│
├── timeline/               🔒 개인 파일
│   ├── TIMELINE.md         # 타임라인 데이터 (64개 항목 완성)
│   └── YYYY_MM_DD.jpg      # 사진 (폴더 없이 직접)
├── love_reasons/           🔒 개인 파일
│   ├── REASONS.md          # 이유 텍스트 (미작성)
│   └── photo_1~5.jpg       # 선택
└── letter.txt              🔒 개인 파일 (미작성)
```

---

## 주요 날짜
- Day 1: 2025.12.12 · Day 74: 2026.02.23 (반지) · Day 100: 2026.03.21 · Day 200: 2026.06.29

## 퀴즈 정답
- Q1: 조유빈 · Q2: 김성현 · Q3: 200

---

## 기술 스택
- 순수 HTML + CSS + JS (외부 라이브러리 없음)
- `canvas-confetti` CDN (편지 완료 후 효과)
- 모바일 반응형 (640px 기준) / 노트북 와이드 (1040px·1200px+)
- BGM 없음

## GitHub Pages 배포
- 모든 경로 상대경로 사용
- `main` 브랜치 루트로 배포
- 배포 URL: `https://[username].github.io/[repo-name]/`
- ⚠️ `timeline/`, `love_reasons/`, `letter.txt` 는 gitignore → 사진/편지는 배포본에 미포함 (의도적)

---

## 기술 구현 노트

| 단계 | 설명 |
|------|------|
| 인트로 | 오로라 메쉬 그라디언트(7개 블롭) + shimmer 제목 + shine 버튼 |
| 퀴즈 | 3문제 순차 표시, 카드 3D 틸트(마우스 추적), specular highlight |
| 커튼 | 좌우 패널 열림 1.2s |
| 타임라인 | SVG 물결선 + 마름모 발광 점 + 계절 크로스페이드 + 패럴랙스 + 자동스크롤 |
| 사랑하는 이유 | 좌우 교번 카드, 스크롤 등장 (fade+slide) |
| 편지 | 타이핑 효과 + confetti |

### 타임라인 핵심
- 선 끝점 = `innerHeight * 0.5` (화면 정중앙)
- 다이아몬드 점등 임계값 = `dotY / wrapperH` (progress 단위 일치)
- SVG 선 = `wrapper._waveLookup` 300샘플 룩업 → Y→path 보간 (오차 누적 방지)
- 특별 항목: `goldAuraPulse` 애니메이션 (2.8s, box-shadow 레이어 확장)
- 자동스크롤: 4px/frame, `#reasons-section` 직전 정지, `photoPopupOpen` 시 중단
- 역스크롤: `speed = 80*(scrollY/1200)^1.4` easing, 상단 0.6초 대기 후 전환
- 꼬리: `#timeline-tail` / `_tailY0` / `_tailLen` → `updateTimelineLine()` 에서 연동
- 스크롤 API: `window.scrollTo({ behavior:'instant' })` 고정 (`scrollBy` 사용 금지)

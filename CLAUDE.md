# Claude 작업 지침

## 콘텐츠 업데이트 명령어
| 사용자 명령 | Claude 동작 |
|------------|------------|
| "타임라인 업데이트해줘" | `timeline/TIMELINE.md` 읽기 → `script.js` `CONFIG.TIMELINE` 반영 |
| "이유 섹션 업데이트해줘" | `love_reasons/REASONS.md` 읽기 → `script.js` `CONFIG.REASONS` 반영 (각 항목 `caption` 필드로 매핑) |
| "편지 업데이트해줘" | `letter.txt` 읽기 → `script.js` `CONFIG.LETTER_CONTENT` 반영 |

편지 글자 깨지면 사용자가 내용 직접 붙여넣음 → 그대로 `CONFIG.LETTER_CONTENT`에 삽입.

## 수정 위치
- 콘텐츠 데이터: `script.js` 상단 `CONFIG` 객체
- 스타일: `style.css`
- 구조: `index.html`

## 제약사항
- **BGM 없음** (확정, 제안 금지)
- `timeline/`, `love_reasons/`, `letter.txt` → `.gitignore` 처리된 개인 파일, Git 커밋 금지

## 파일 경로 규칙
- 타임라인 사진: `timeline/YYYY_MM_DD.jpg` (폴더 없이 직접 저장)
- 이유 섹션 사진: `love_reasons/photo_N.jpg` (1~5)
- 계절 배경: `images/bg-winter.jpg` / `bg-spring.jpg` / `bg-summer.jpg`

## 핵심 날짜
- Day 1: 2025.12.12 · Day 200: 2026.06.29

## 기술 주의사항
- 퀴즈 카드 shake 애니메이션 전 반드시 `resetCardTilt()` 호출 (inline transform 충돌)
- 타임라인 SVG 물결선은 레이아웃 확정 후 생성 (`setTimeout 300ms` + `tryBuildLine`)
- 물결선 꺾임 방지: 각 dot에 `--dx` (±26px) 오프셋 적용, Catmull-Rom → cubic bezier 변환
- `html { scroll-behavior: smooth }` 때문에 `window.scrollBy` 안 먹힘 → 반드시 `window.scrollTo({ top: x, behavior: 'instant' })` 사용
- 자동스크롤 루프에서 scroll 이벤트가 항상 발사되지 않음 → `updateTimelineLine()` / `updateActiveNav()` 루프 내 직접 호출
- SVG 선 그리기: `strokeDashoffset`에 단순 `waveLen*(1-progress)` 쓰면 Y 오차 누적 → `wrapper._waveLookup`(300샘플) 룩업 테이블로 Y→path 길이 보간
- 사진 팝업 열릴 때 `photoPopupOpen = true` → autoScrollTick·reverseScrollTick 모두 중단, `closeLightbox()`에서 `false` 해제

## 타임라인 주요 구현
- **인트로 역스크롤**: 커튼 후 `rAF×2` → Day 200 즉시 점프 → 역스크롤(`speed = 80*(scrollY/1200)^1.4` easing) → 상단 0.6초 대기 → 자동스크롤
- **자동스크롤**: 4px/frame, `#reasons-section` 직전 15%vh 앞에서 정지
- **꼬리 선**: Day 200 도트 아래 `#timeline-tail` / `#timeline-tail-glow` (별도 path, dashoffset 애니메이션 + `tailFade` gradient)
  - `wrapper._tailY0` / `wrapper._tailLen` 에 저장 → `updateTimelineLine()` 에서 tailScrolled 기반 offset 계산
- **nav 점**: `max-height:88vh; overflow-y:scroll; scrollbar-width:none` + active 항목 `nav.scrollTop` 중앙 추적
- **라이트박스**: 타임라인 카드(사진 있는 63개) 클릭 → 기존 `#lightbox` 재사용, 캡션 = `Day · 제목`

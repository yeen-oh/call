---
id: recall
name: 리콜
country: KR
category: personal-assistant
homepage: null
logo: null
verified: "2026-07-16"
omd: "0.1"
ds:
  name: 리콜 디자인시스템
  url: "https://www.figma.com/design/qByfvO6hvYbzwvZ2429Xa0"
  type: internal
  description: 색상/타이포/spacing/radius/shadow Figma 변수·스타일(파운데이션)까지 구축됨. 컴포넌트는 이 문서가 첫 정의.
verification_v2:
  schema: 2
  checked: "2026-07-16"
  note: 라이브 서비스가 없는 사전 기획 단계 — Toss/Karrot처럼 웹을 스크래핑한 게 아니라, 로컬 HTML 목업·확정 스크린 이미지·기획 문서를 근거로 삼음.
  surfaces:
    - { id: html-mockups, kind: prototype, note: "mockup_full.html 외 9개 CSS 프로토타입, /Users/yeeun/Desktop/call/*.html" }
    - { id: ui-screens, kind: hi-fi-mock, note: "ui/ 폴더 20개 확정 화면 이미지" }
    - { id: planning-docs, kind: spec, note: "기획안_최종.md, 화면설계_IA_플로우.md, 디자인시스템_파운데이션.md" }
  claims:
    "tokens.colors.*": &foundation { surface_id: html-mockups, method: css-custom-property-grep, captured: "2026-07-16" }
    "tokens.colors.bg": &bg_fix { surface_id: html-mockups, method: "home_final.html + home_summary_compare.html 실제 .phone 배경값, 2026-07-16 재검증" }
    "tokens.colors.border": &border_fix { surface_id: html-mockups, method: "10개 목업 전체의 --line 값, 2026-07-16 재검증(기존 문서값 정정)" }
    "tokens.typography.*": &type_locked { surface_id: planning-docs, method: "2026-07-14 keshi 확정, KRDS/Material 3/토스·당근 벤치마크" }
    "tokens.components.*": &ui_screens { surface_id: ui-screens, method: "20개 확정 화면 스크린샷 직접 관찰, 2026-07-16" }
  conflicts:
    - { field: "color/bg", note: "mockup_full.html 등 대부분 파일은 --bg(#EEF0F4)를 폰 목업 바깥 데모 캔버스에만 쓰고 화면 안에서는 흰 배경(#fff)을 씀. 반면 가장 최근 두 파일(home_final/home_summary_compare)은 화면 배경 자체를 #F6F7FA로 씀. 후자를 채택 — 최신 파일 우선." }
tokens:
  source: reconciled
  extracted: "2026-07-16"
  colors:
    primary: "#4F46E5"
    primary-gradient-end: "#7C5CE6"
    primary-soft: "#EEF0FF"
    on-primary: "#FFFFFF"
    bg: "#F6F7F9"
    surface: "#FFFFFF"
    border: "#EAECF0"
    text-primary: "#16181D"
    text-secondary: "#6B7280"
    text-faint: "#9AA1AC"
    success: "#15A34A"
    success-bg: "#E7F6EC"
    warning: "#E08600"
    warning-bg: "#FDF3E2"
    danger: "#DC2626"
    danger-bg: "#FCEBEB"
  typography:
    family: { intended: "Pretendard", figma-fallback: "Noto Sans KR (Pretendard 팀 라이브러리 미탑재, 2026-07-15 확인)" }
    headline: { size: 26, weight: 700, lineHeight: "130%" }
    title1: { size: 21, weight: 700, lineHeight: "135%" }
    title2: { size: 17, weight: 600, lineHeight: "140%", figma-note: "Noto Sans KR엔 SemiBold 없어 Bold(700)로 대체" }
    title3: { size: 15, weight: 600, lineHeight: "140%", figma-note: "Title2와 동일 대체" }
    body1: { size: 15, weight: 400, lineHeight: "150%" }
    body2: { size: 13, weight: 400, lineHeight: "150%" }
    caption: { size: 12, weight: 500, lineHeight: "140%" }
  spacing: { 4: 4, 8: 8, 12: 12, 16: 16, 20: 20, 24: 24, 32: 32 }
  rounded: { sm: 8, md: 12, lg: 16, xl: 20, full: 999 }
  components_harvested: true
  components:
    tab-bar: { type: navigation, states: "active(primary)/inactive(text-faint)", use: "오늘·캘린더·사람·정리함 4탭 고정, 상단 1px border" }
    hero-card: { type: card, bg: "linear-gradient(135deg,#4F46E5,#7C5CE6)", radius: "20px", shadow: "0 12px 28px rgba(79,70,229,.30)", use: "가장 중요한 다가오는 약속 1건 전용, 화면당 1개만" }
    card-neutral: { type: card, bg: surface, border: border, radius: "15px", padding: "13px", use: "리스트 컨테이너(오늘 일정, 택배 등)" }
    card-tinted: { type: card, bg: primary-soft, radius: "~14px", use: "상세 화면 안에서 주목시킬 요약(사람 상세의 다가오는 약속)" }
    button-primary: { type: button, bg: primary, fg: "#fff", radius: "9~13px", weight: 700, use: "화면당 1개, 가장 중요한 다음 행동" }
    button-secondary: { type: button, bg: primary-soft, fg: primary, radius: "동일 shape", use: "primary와 짝을 이루는 보조 행동(취소/나중에/기록 보기)" }
    chip-status: { type: chip, bg: warning-bg, radius: "13px", use: "'챙길 것' 가로 스크롤 칩, 아이콘+라벨" }
    badge-trust: { type: badge, variants: "pill(success-bg, '신뢰') / plain-text(text-faint, '추정')", use: "관계 신뢰도·정보 확실성 표시 — 확정 정보만 배지, 추정 정보는 배지 없이 텍스트로만" }
    segmented-control: { type: tabs, states: "active(fill primary) / inactive(surface)", use: "정리함 전체·일정·택배 필터" }
    inset-box: { type: container, bg: bg, radius: "10px", use: "카드/시트 안에 중첩되는 인용문·근거 박스(문자 원문, 판단 근거)" }
    toggle-switch: { type: switch, states: "on(primary fill)/off", use: "프라이버시 설정(문자 분석, 자동 분류)" }
    settings-row: { type: list-row, states: "default/chevron-link", use: "데이터 관리 목록(hairline divider)" }
    destructive-link: { type: text-action, fg: danger, use: "모든 기억 삭제 — 버튼 크롬 없이 텍스트로만, 색으로만 위험 신호" }
    notification-card: { type: toast, use: "SMS에서 약속 감지 직후 뜨는 실시간 카드, 소스 태그+본문+인용박스+버튼 2개" }
    bottom-sheet: { type: sheet, radius: "22px 22px 0 0", backdrop: "rgba(20,22,30,.4)", use: "약속 저장/수정 확인 흐름" }
    stepper-tracking: { type: timeline, states: "done(filled)/current(ring)/pending(faint ring)", use: "택배 배송 단계" }
    history-log: { type: list, use: "사람 상세의 지난 기록 — 점+날짜+한줄, 스테퍼와 달리 연결선·상태 구분 없음" }
    trust-banner: { type: banner, bg: success-bg, use: "온보딩·프라이버시 화면의 로컬 처리 안내" }
    call-screen-dark: { type: surface-exception, bg: "다크 네이비(정확 값 미측정)", use: "수신 전화 오버레이 전용. 수락/거절 버튼은 브랜드 success/danger가 아니라 iOS 네이티브 통화 색(녹/적)을 그대로 씀 — 통화 UI는 플랫폼 관습을 브랜드보다 우선" }
---

## 1. Visual Theme & Atmosphere

리콜은 "약속과 사람을 기억하는 비서"다. 문자를 읽어 약속·택배를 찾아주고, 모르는 번호로 전화가 왔을 때 맥락을 알려주는 게 킬러 모먼트다([[project-recall-status]] 기준). 화면 대부분은 인디고 그라디언트 하나를 아껴 쓰는 화이트 캔버스이고, 카드는 배경색이 아니라 얇은 보더(`#EAECF0`)로만 구획된다 — 배경/표면의 명도 대비를 강하게 주는 토스·당근형 레이어링이 아니라, **거의 흰 화면 위에 보더로만 나뉜 카드들**이 리콜의 기본 골격이다.

예외가 하나 있다: 전화가 걸려올 때 뜨는 수신 화면(`07~09.jpg`)만 다크 네이비 배경에 iOS 네이티브 통화 색(녹색 수락/빨간 거절)을 그대로 쓴다. 브랜드 색을 강제하지 않은 의도적 예외로 — 통화라는 행위 자체가 이미 사용자에게 익숙한 시스템 관습이라, 여기서 브랜드를 주장하면 오히려 "받기/거절"의 즉각적 인식을 해친다.

**Key Characteristics:**
- 인디고 `#4F46E5` + 그라디언트 파트너 `#7C5CE6` — 화면당 히어로 카드 1개, CTA 버튼, 활성 탭에만 국한 (2026-07-14 keshi 확인: "인디고→보라 그라디언트가 흔한 AI wrapper 룩이 되고 있다"는 리스크 인지, 그래서 배경 전체 대신 버튼/활성탭/히어로 카드로만 제한)
- 카드는 배경색 대비가 아니라 1px 보더(`#EAECF0`)로 구획 — 근거: 10개 목업 전체의 `--line` 실사용값
- 신뢰(확정)와 추정(비확정)을 배지 유무로 구분 — "신뢰"는 초록 필 배지, "추정"은 배지 없는 회색 텍스트
- 위험도 3단계(안전/미확인/위험)를 통화 화면에서 색+문구로 동시에 표현, 알람주의보식 붉은 배너를 남발하지 않음

## 2. Color Palette & Roles

### Core (verified against `mockup_full.html` + 9개 목업, 2026-07-16 재검증)

| 역할 | 값 | 비고 |
|---|---:|---|
| Primary | `#4F46E5` | CTA·활성탭·히어로카드 전용, 8+ 목업 파일에서 일관 |
| Primary Gradient End | `#7C5CE6` | 히어로 카드 135deg 그라디언트 파트너 |
| Primary Soft | `#EEF0FF` | 보조 버튼·강조 카드 배경 |
| On Primary | `#FFFFFF` | primary 위 텍스트 |
| Bg | `#F6F7F9` | 화면 배경(가장 최근 목업 2개 기준) + 카드 안 인용/근거 박스 배경. 두 역할에 같은 값을 씀 — "흰색보다 한 단계 들어간 중립" 하나로 충분해서 별도 토큰을 만들지 않음 |
| Surface | `#FFFFFF` | 카드 표면 |
| Border | `#EAECF0` | **2026-07-16 정정.** 카드 보더·구분선. 기존 문서엔 `#E3E5EA`로 잘못 기록돼 있었음(실사용 근거 없음) |
| Text Primary | `#16181D` | 본문·제목 |
| Text Secondary | `#6B7280` | 부제 |
| Text Faint | `#9AA1AC` | placeholder, "추정" 라벨, 메타 정보 |
| Success | `#15A34A` / bg `#E7F6EC` | 신뢰 배지, 프라이버시 배너, "받아도 될 가능성이 높아요" |
| Warning | `#E08600` / bg `#FDF3E2` | "챙길 것" 칩, 처음 보는 번호 주의 문구 |
| Danger | `#DC2626` / bg `#FCEBEB` | 위험 번호, "모든 기억 삭제" |

### 예외 — 수신 전화 다크 서피스

수신 화면 3종(아는 번호/처음 번호/위험 번호)만 다크 네이비 배경 + 반투명 회색 카드를 쓴다. 정확한 배경 hex는 아직 미측정(이미지 관찰 기준 추정치이며 향후 실제 컴포넌트를 만들 때 스포이드로 재확인 필요). 수락/거절 버튼은 브랜드 success/danger가 아니라 iOS 네이티브 통화 색(녹/적)을 그대로 쓴다 — Toss가 TDS Mobile과 `toss.im` 마케팅 버튼을 다른 지오메트리로 분리해서 문서화한 것과 같은 원칙: **표면마다 다른 색 체계를 강제로 통일하지 않는다.**

## 3. Typography Rules

패밀리는 Pretendard로 확정([[project-recall-status]], 2026-07-14). Figma 파운데이션 빌드 시점(2026-07-15)에 팀 라이브러리에 Pretendard가 없어 Noto Sans KR로 대체했고, Noto Sans KR엔 SemiBold가 없어 Title2/Title3(원래 SemiBold)는 Bold로 통합했다 — **Pretendard가 설치되면 7개 텍스트 스타일을 SemiBold로 재생성해야 하는 known gap**이다.

| 스타일 | Size | Weight(의도) | Weight(Figma 실제) | Line-height |
|---|---:|---|---|---:|
| Headline | 26 | Bold | Bold | 130% |
| Title1 | 21 | Bold | Bold | 135% |
| Title2 | 17 | SemiBold | **Bold** | 140% |
| Title3 | 15 | SemiBold | **Bold** | 140% |
| Body1 | 15 | Regular | Regular | 150% |
| Body2 | 13 | Regular | Regular | 150% |
| Caption | 12 | Medium | Medium | 140% |

벤치마크 근거: Material Design 3, KRDS(정부 접근성 표준, 17px 기준), 토스/당근 계열 상용 앱(14–16px body) — [[project-recall-status]] 2026-07-14 기록.

## 4. Component Stylings

`ui/` 폴더 20개 확정 화면(2026-07-16 직접 관찰)에서 처음으로 컴포넌트 단위로 정리한다. 지금까지는 파운데이션(색·타입·spacing·radius·shadow)만 Figma 변수로 있었고 컴포넌트는 어디에도 정의된 적이 없었다.

### Tab Bar
4개 고정 탭(오늘/캘린더/사람/정리함), 아이콘+라벨 세로 스택. 활성 = primary 색(아이콘+라벨 모두), 비활성 = text-faint. 상단 1px border, 배경 흰색. 높이 54~56px.

### Hero Card (그라디언트)
`linear-gradient(135deg, #4F46E5, #7C5CE6)`, radius 20px, `shadow/primary-glow`(`0 12px 28px rgba(79,70,229,.30)` — mockup_full.html `.hero2`와 정확히 일치). 흰 텍스트, 반투명 흰 원 안 아이콘, 내부에 반투명 흰 인용 박스. **화면당 1개만** — "다가오는 약속" 전용, 다른 용도로 재사용하지 않는다.

### Card / Neutral
`background:#fff; border:1px solid #EAECF0; border-radius:15px; padding:13px;` (`mockup_full.html:41`). 오늘 일정·택배 같은 리스트 컨테이너에 사용. 배경 대비가 아니라 보더로만 구획되는 게 리콜 카드의 기본형.

### Card / Tinted (강조)
`primary-soft` 배경, 보더 없음, radius ~14px. 상세 화면 안에서 "다가오는 약속" 같은 요약을 눈에 띄게 하되 그라디언트만큼 무겁게 만들지 않을 때 씀(사람 상세 화면).

### List Row
아이콘 아바타(파스텔 배경 라운드 사각형 + 이모지/아이콘) + 제목/부제 스택 + trailing 요소(시간, 버튼, chevron). 목록형 컨텍스트(사람 목록, 프라이버시 설정)는 hairline divider, 카드형 컨텍스트(오늘 화면)는 카드 margin으로 구분.

### Button / Primary
`background:var(--primary); color:#fff; font-weight:700;` radius는 맥락별로 9px(인라인 소형, `mockup_full.html:46`)~13px(전체폭 CTA, `mockup_full.html:56`)까지 관찰됨. 화면당 가장 중요한 다음 행동 1개에만 쓴다(시작하기·캘린더에 추가·확인하고 추가·일정에 추가·문자 답장).

### Button / Secondary (Tinted)
`primary-soft` 배경, primary 텍스트, primary와 동일한 shape. 항상 primary 버튼과 짝을 이루는 보조 행동에만 등장한다(취소·나중에·다시 전화·이 사람 기록 보기) — 단독으로 쓰이는 경우는 관찰되지 않음.

### Chip / Status
`background:var(--amber-soft); border-radius:13px; padding:10px 13px;` (`mockup_full.html:92`). "챙길 것" 섹션의 가로 스크롤 칩. 아이콘+라벨.

### Badge / Trust-tag — 2가지 변형
- **확정 정보:** 필 배지, `success-bg` 배경 + success 텍스트, radius 999px(`.pill`, `mockup_full.html:34`). 예: "신뢰"
- **추정 정보:** 배지 없음, `text-faint` 색의 플레인 텍스트. 예: "추정"

이 구분이 중요하다 — 리콜은 문자 분석으로 관계를 추론하는 서비스라, **확실한 정보와 추측한 정보를 시각적으로 다르게 표시해야 신뢰가 깨지지 않는다.** 추정 정보에 배지를 씌우면 과신을 유도한다.

### Segmented Control
필 그룹(전체/일정/택배). 활성 = primary 채움, 비활성 = surface 배경 + text-secondary. 정리함 필터에 사용.

### Inset / Quote Box
`background:#F6F7F9; border-radius:10px;` (`mockup_full.html:128`, `.notif-e`). 카드나 시트 안에 중첩되어 문자 원문 인용, AI 판단 근거("근거: ...")를 담는다. 보더 없음, 부모보다 작은 radius.

### Toggle / Switch
iOS 스타일 필 스위치. On = primary 채움 + 흰 노브. 프라이버시 설정 화면(문자 분석, 자동 분류)에서 사용.

### Settings Row
라벨 + 값/chevron, hairline divider. 데이터 관리 목록(문자 접근 권한, 분석된 데이터 내보내기)에 사용.

### Destructive Text Link
버튼 크롬 없이 danger 색 텍스트만("모든 기억 삭제"), 중앙 정렬. 버튼으로 만들지 않은 건 의도적 — 색만으로 위험을 신호하되 시각적 무게는 낮게 유지한다.

### Notification / Toast Card
반투명 딤 배경 위에 뜨는 플로팅 카드. 소스 태그 필("리콜·지금", 작은 점+텍스트) + 아이콘 제목 + 본문 + Inset Box(문자 인용) + 버튼 2개(secondary+primary). SMS에서 약속을 감지한 직후 실시간으로 뜬다.

### Bottom Sheet
`border-radius:22px 22px 0 0;` (`mockup_full.html:187`), 딤 배경 `rgba(20,22,30,.4)` (`mockup_full.html:186`). 상단 드래그 핸들, 편집 가능한 필드 행(연필 아이콘), Inset Box로 근거 표시, 하단 버튼 2개. 약속 저장/수정 확인 흐름에 사용.

### Stepper / Timeline (배송 추적)
세로로 연결된 단계: 완료 = 채워진 점 + 실선 연결, 진행중 = primary 링 아웃라인 점, 대기 = 옅은 회색 링 점 + 점선. 택배 상세 추적 전용.

### History Log
사람 상세의 "지난 기록" — 점 + 날짜 + 한 줄. Stepper와 달리 연결선이나 완료/대기 상태 구분이 없는 단순 시간순 로그.

### Disclosure Link
"광고 23건은 숨겼어요" — 회색 텍스트 + chevron, 접힌 콘텐츠를 펼치는 저강조 링크. 정리함의 필터링된 항목 표시에 사용.

### Trust Banner
`success-bg` 배경, 자물쇠 아이콘, success 텍스트. "문자는 내 폰 안에서만 분석해요" — 온보딩과 프라이버시 화면 양쪽에 동일하게 등장하는 지속적 신뢰 메시지.

## 5. Layout Principles

### Spacing
4px 베이스: `4 / 8 / 12 / 16 / 20 / 24 / 32`. 목업 실측값을 1:1로 그대로 딴 게 아니라 정리된 스케일로 수렴시킨 근사치([[디자인시스템_파운데이션]] 원문 그대로 유지).

### Border Radius
시스템 스케일: `sm 8 / md 12 / lg 16 / xl 20 / full 999`. 실제 컴포넌트 관찰값은 이 스케일과 정확히 1:1은 아니고 근접한 범위에서 움직인다 — 카드 15px, 소형 버튼 9px, 전체폭 CTA 13px, 칩 13px, 바텀시트 상단 22px. 컴포넌트를 Figma로 만들 때는 시스템 스케일(sm/md/lg/xl)에 반올림해서 쓰되, 이 문서의 실측값을 근거로 남긴다.

### Grid & Container
모바일 전용, 반응형 그리드 규칙은 아직 없음(모든 목업이 단일 폰 목업 사이즈로만 제작됨).

## 6. Depth & Elevation

두 개의 이펙트 스타일이 Figma에 있다:
- **`shadow/primary-glow`** — `0 12px 28px rgba(79,70,229,.30)`. `mockup_full.html`의 히어로 카드(`.hero2`) 그림자와 정확히 일치 — **검증됨**.
- **`shadow/card`** — `rgba(20,24,40,.10)`, offset 0/4, radius 16. **2026-07-16 재검토 결과: 실제 목업의 어떤 단일 인스턴스와도 정확히 일치하지 않음.** 가장 가까운 두 실측치는 검색바의 `0 2px 8px rgba(20,24,40,.04)`(훨씬 옅음)와 알림 카드의 `0 12px 34px rgba(0,0,0,.16)`(훨씬 강함) — 그 사이 어딘가를 추정한 값으로 보인다. Toss의 design.md가 "출처 불명확한 shadow는 정식 토큰으로 승격하지 않는다"고 명시한 것과 같은 이유로, 이 값은 **추정치임을 명시**하고 실제 카드 컴포넌트를 만들 때 keshi 확인을 받는 걸 권장한다.

## 7. Do's and Don'ts

### Do
- Primary(인디고)는 화면당 히어로 카드 1개 + CTA 버튼 + 활성 탭에만 쓴다.
- 확정 정보는 배지로, 추정 정보는 플레인 텍스트로 구분한다.
- 카드는 배경 대비가 아니라 보더로 구획한다(리콜의 기본 골격).
- 수신 전화 화면은 브랜드 색이 아니라 iOS 네이티브 통화 색을 쓴다 — 플랫폼 관습이 브랜드보다 우선하는 유일한 표면.
- 위험 정보는 색+문구로 동시에 전달하되("위험 가능성" + 빨강), 알람식 남용은 피한다.

### Don't
- 그라디언트를 배경 전체나 여러 카드에 반복 사용하지 않는다 — "AI wrapper" 룩이 되는 리스크가 이미 인지돼 있음(2026-07-14).
- `#E3E5EA`를 border로 쓰지 않는다 — 실사용 근거 없이 기록됐던 값, 2026-07-16 `#EAECF0`로 정정됨.
- `color/surface-alt`(`#EEF0F4`)를 쓰지 않는다 — 화면 내부 어디서도 실사용된 적 없어 토큰에서 삭제됨(2026-07-16). 필요해지면 실사용 근거를 먼저 만들 것.
- 추정 정보에 신뢰 배지를 씌우지 않는다 — 과신 유도.
- `shadow/card`를 검증된 값처럼 취급하지 않는다 — 근거가 약한 추정치.

## 8. Responsive Behavior

모든 화면이 모바일 단일 사이즈로만 제작돼 있다. 데스크톱/태블릿 대응, 브레이크포인트는 이 문서 시점 기준 범위 밖(out of scope) — 목업에 근거가 없다.

## 9. Agent Prompt Guide

- "primary-soft 배경에 border 없는 tinted 카드를 만들어줘, radius 14px, 사람 상세 화면의 '다가오는 약속' 요약처럼."
- "확정된 관계에는 success-bg 필 배지 '신뢰'를, 추정 관계에는 배지 없이 text-faint 텍스트 '추정'만 붙여줘."
- "수신 전화 화면은 브랜드 인디고가 아니라 iOS 네이티브 통화 색(녹색 수락/빨간 거절)을 써줘."
- "카드는 배경색 대비 대신 1px `#EAECF0` 보더로 구획해줘 — 리콜은 배경-표면 명도 대비가 강한 시스템이 아니야."
- "이 컴포넌트에 그림자가 필요하면 `shadow/primary-glow`(히어로 카드에서 검증됨)를 우선 고려하고, `shadow/card`는 추정치니까 실제 적용 전에 확인해줘."

## 10. Voice & Tone

`ui/` 20개 화면의 실제 카피에서 관찰된 패턴이다(별도 카피 가이드 문서는 아직 없음 — 이 섹션이 첫 정리).

- **전부 `-요`체.** `-습니다` 격식체는 한 곳도 없음("좋은 아침이에요", "약속을 찾았어요", "받아도 될 가능성이 높아요"). 당근의 격식 없는 어미 선택과 같은 맥락.
- **리콜을 항상 행위 주체로 명시.** "리콜이 알려드려요", "리콜이 이렇게 이해했어요 · 수정할 수 있어요" — AI가 뭘 했는지 숨기지 않고 매번 주어로 등장시켜 투명성을 준다.
- **문자 원문을 그대로 인용한다.** "트레이너가 '운동복 챙겨오세요'라고 했어요" — 요약이나 재해석이 아니라 실제 문자 내용을 인용부호로 보여줘서 AI 판단의 근거를 사용자가 직접 확인하게 한다.
- **위험도는 단정하지 않고 확률적으로 말한다.** "받아도 될 가능성이 높아요" (O) / "안전한 번호입니다" (X, 관찰 안 됨). 위험 쪽도 "위험 가능성"이지 "위험한 번호입니다"가 아니다 — 리콜이 확신할 수 없는 영역이라는 걸 문구에 그대로 남긴다.
- **섹션 제목은 짧은 명사형.** "챙길 것", "오늘 일정", "택배", "지난 기록" — 서술형 문장이 아니라 라벨.
- **placeholder는 대화체.** "이 번호, 뭐였지?" — 사용자의 실제 머릿속 말을 그대로 검색창에 넣음.

### 아직 근거 없는 영역
에러 메시지, 빈 상태(empty state) 카피는 20개 화면 어디에도 등장하지 않는다 — 추측해서 채우지 않고 13. States에서 TBD로 남긴다.

## 11. Brand Narrative

리콜의 존재 이유는 "저장 안 된 번호로 전화가 왔을 때 누구인지 몰라 당황했던" 경험이다([[project-recall-problem-origin]]). 문자 분석은 부가 기능이 아니라 엔진 — 약속·사람을 자동으로 기억해뒀다가, 정작 그 사람에게 전화가 왔을 때 맥락을 돌려주는 게 제품의 전체 논리다. 캘린더 앱도, 전화번호 조회 앱도, 개인 CRM도 이 두 순간(약속을 놓치지 않는 것 + 전화 왔을 때 기억을 되찾아주는 것)을 하나로 묶지 않는다([[project-recall-status]] 시장 포지셔닝).

인디고를 고른 이유도 같은 논리다 — 파랑 계열 금융 앱처럼 "정확함"을 말하는 색이 아니라, "기억하는 비서"라는 정체성에 맞는 색으로 선택됐다(2026-07-14). 다만 이 선택 자체가 흔한 "AI 서비스 룩"이 될 위험은 keshi가 이미 인지하고 있고, 그래서 색이 아니라 **콘텐츠 톤**(실제 문자 인용, 사람 이름, 확률적 화법)으로 차별화하기로 했다.

## 12. Principles

1. **보더로 구획하고, 배경 대비에 의존하지 않는다.** 카드는 `#fff` + `#EAECF0` 보더 하나로 충분하다. 배경-표면 대비가 필요해 보이면, 먼저 정말 필요한지 되묻는다 — 지금까지 어떤 실제 화면도 그 대비를 쓰지 않았다.
2. **확정과 추정을 항상 시각적으로 분리한다.** 배지(신뢰) vs 플레인 텍스트(추정)는 타협하지 않는 규칙 — 리콜의 신뢰는 "AI가 아는 척하지 않는다"는 데서 나온다.
3. **인디고는 화면당 한 번만 크게 쓴다.** 히어로 카드 + CTA + 활성 탭. 두 번째 그라디언트 요소가 필요해 보이면 설계가 어긋난 것.
4. **위험 신호는 확률로 말하고, 색으로 보강하되 색에만 의존하지 않는다.** "위험 가능성"이지 "위험합니다"가 아니다.
5. **통화 화면은 브랜드보다 플랫폼 관습이 이긴다.** 유일한 예외 표면이고, 의도적이다.
6. **문자 원문을 요약하지 않고 인용한다.** AI의 판단 근거를 사용자가 직접 검증할 수 있게 하는 게 신뢰의 핵심 장치.

## 13. Personas

기획 문서([[project-recall-status]])에 명시된 퍼소나는 아직 없음 — IA와 화면 흐름은 "저장 안 된 번호로 전화 왔을 때 당황하는 사람"이라는 단일 문제 시나리오를 중심으로 설계됐다([[project-recall-problem-origin]]). 별도 인구통계 퍼소나를 만들지는 결정하지 않았음 — 만들 필요가 생기면 이 섹션을 채운다.

## 14. States

`ui/` 20개 화면에서 직접 관찰된 상태만 기록한다. 관찰되지 않은 상태는 지어내지 않고 TBD로 남긴다 — [[project-recall-status]]의 2026-07-11 기록: "인터랙션/제스처 디테일은 화면기획 단계에서 확정, IA 단계에서 앞서가지 않는다"는 원칙을 여기도 그대로 적용.

| 상태 | 관찰됨 | 처리 |
|---|---|---|
| 통화 위험도 — 안전 | ✅ | 초록 텍스트 "받아도 될 가능성이 높아요" + 최근 연락 근거 |
| 통화 위험도 — 미확인 | ✅ | 중립 톤 "처음 연락 오는 번호예요" + 주의 문구(개인정보 요구 조심) |
| 통화 위험도 — 위험 | ✅ | 빨강 헤딩 "위험 가능성" + 스팸 신고 이력 배지 |
| 필터링된 항목 접힘 | ✅ | "광고 23건은 숨겼어요" — 회색 텍스트 + chevron으로 펼치기 |
| 토글 On | ✅ | primary 채움 |
| 배송 진행중 / 완료 / 대기 | ✅ | Stepper 참고 |
| 토글 Off | ❌ (관찰 안 됨) | TBD |
| 빈 상태(정리함/사람 목록 데이터 없음) | ❌ | TBD |
| 로딩 | ❌ | TBD |
| 에러(문자 접근 권한 거부 등) | ❌ | TBD |

## 15. Motion & Easing

**시그니처 인터랙션은 정리함의 Tinder 스타일 스와이프**([[project-recall-status]], `swipe_proto.html`에서 프로토타입으로 동작 확인됨)이지만, 정확한 duration·easing 곡선은 아직 확정되지 않았다. 2026-07-11에 keshi가 직접 정정한 원칙이 있다: **인터랙션/제스처 디테일은 IA·기획 단계에서 앞서 확정하지 않고, 화면기획 단계에서 정한다.** 이 문서도 그 원칙을 따라 duration 숫자를 지어내지 않는다.

- 확인된 것: 스와이프 제스처가 정리함의 핵심 상호작용이라는 방향성, `swipe_proto.html`이 동작하는 프로토타입으로 존재한다는 사실.
- TBD: duration, easing curve, 스프링 여부, reduce-motion 대응.

---

**Verified:** 2026-07-16
**1차 근거:** `mockup_full.html` 외 9개 HTML 목업(CSS 커스텀 프로퍼티 grep, 2026-07-16), `ui/` 폴더 20개 확정 화면 중 12개 직접 관찰, `기획안_최종.md`, `화면설계_IA_플로우.md`, `디자인시스템_파운데이션.md`.
**Figma 근거:** https://www.figma.com/design/qByfvO6hvYbzwvZ2429Xa0 (파운데이션 변수·스타일, 2026-07-15 빌드 + 2026-07-16 토큰 정정 반영).
**정정 이력(2026-07-16):** `color/border` `#E3E5EA`→`#EAECF0`, `color/surface-alt` 삭제, `color/bg` 근거 재확인(값 유지).
**미해결:** `shadow/card` 근거 약함(§6), 컴포넌트 정확 색/치수는 Figma 컴포넌트 제작 시 재확인 필요, States·Motion 다수 TBD(§14, §15).

# kai2lot — 반응형 개발자 포트폴리오 웹사이트

외부 라이브러리(React, Vue, Bootstrap, Tailwind, jQuery 등) 없이 **순수 HTML5, CSS3, Vanilla JavaScript(ES6+)**만으로 처음부터 구현한 반응형 개인 포트폴리오 웹사이트입니다.  
**"사용자 이벤트 → 상태 변경 → DOM 업데이트"** 흐름과 **GitHub API 비동기 상태 처리(로딩/성공/에러/빈 상태)**를 직접 구현하고, 각 기술 선택의 설계 근거를 명확히 구조화하는 데 초점을 맞췄습니다.

---

## 🌐 배포 URL (GitHub Pages)
- **Live Site**: https://kai2lot.github.io/portfolio/
- **GitHub Repository**: https://github.com/kai2lot/portfolio

---

## 🛠 사용 기술
- **HTML5**: 시맨틱 태그(`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), 접근성(`alt`, `for-id`, `aria-*`)
- **CSS3**: CSS 변수(`:root`, `[data-theme="dark"]`), 모바일 퍼스트 반응형(`min-width: 768px`, `1024px`), Flexbox(1차원 축 정렬) & CSS Grid(2차원 격자 배치), `transition` & `box-shadow`
- **JavaScript (ES6+)**: `const`/`let`, 화살표 함수, 구조분해 할당, 템플릿 리터럴, 배열 메서드(`map`, `filter`, `forEach`), `addEventListener`, `fetch` + `async/await` + `try/catch`, `IntersectionObserver`, `localStorage`
- **외부 API**: GitHub REST API (`https://api.github.com/users/kai2lot/repos`)

---

## 📁 폴더 구조 및 파일 명명 대응 관계
HTML(구조), CSS(표현), JavaScript(동작), 이미지(정적 자산)를 역할별 디렉터리로 분리하고, 소문자·단일 진입점 규칙(`index.html`, `css/style.css`, `js/main.js`)으로 통일했습니다.

| 역할 구분 | 일반적인 예시 명칭 | 본 프로젝트 실제 파일명 |
| :--- | :--- | :--- |
| **메인 마크업** | `index.html` | `index.html` |
| **외부 스타일시트** | `css/styles.css` | `css/style.css` |
| **메인 스크립트** | `js/app.js` | `js/main.js` (`defer` 속성으로 연결) |
| **정적 이미지 자산** | `images/*` | `images/profile.svg`, `images/screenshot-*.png` |

---

## 🧭 핵심 기술 선택 및 설계 근거

### 1. HTML 시맨틱 태그 설계 의도 (태그 · 역할 · 접근성 효과)
`<div>` 남용 대신 문서 의미와 보조공학(스크린 리더) 탐색 효율을 높이기 위해 역할별 시맨틱 태그를 배치했습니다.

| 시맨틱 태그 | 배치 역할 | 접근성 및 구조적 효과 |
| :--- | :--- | :--- |
| **`<header>`** | 로고, 내비게이션, 다크 모드 토글, 햄버거 버튼 | 페이지 상단 배너 랜드마크 인식 |
| **`<nav>`** | `#about`, `#skills`, `#projects`, `#contact` 앵커 링크 | 스크린 리더가 주요 이동 메뉴로 즉시 점프 가능 |
| **`<main>`** | Hero · About · Skills · Projects · Contact 본문 전체 | 문서 내 단일 핵심 콘텐츠 영역 명시 |
| **`<section>`** | 주제별 독립 구획 분리 (`aria-labelledby`와 제목 연결) | 논리적 아웃라인 형성 및 섹션 단위 스크롤 애니메이션 적용 |
| **`<article>`** | GitHub API로 동적 생성되는 개별 프로젝트 카드 | 독립적으로 재배포·인식 가능한 콘텐츠 단위 표현 |
| **`<footer>`** | 저작권 표기 및 외부 소셜 링크(GitHub 등) | 페이지 하단 메타 정보 랜드마크 구분 |

### 2. Flexbox vs CSS Grid 선택 비교 근거
- **핵심 결론**: **단일 축(가로 또는 세로) 정렬과 여백 분배에는 `Flexbox`**, **행과 열을 동시에 제어하고 뷰포트에 맞춰 열 수를 자동 계산하는 카드 격자에는 `CSS Grid`**를 분리 채택했습니다.

| 기준 | Flexbox (`display: flex`) | CSS Grid (`display: grid`) |
| :--- | :--- | :--- |
| **배치 차원** | **1차원 축(가로 또는 세로 단일 축)** 정렬 및 공간 분배 | **2차원 격자(행과 열 동시 제어)** 구조 설계 |
| **유연성 특성** | 콘텐츠 크기 변화에 맞춰 항목 간격과 방향이 유동적으로 정렬 | `repeat(auto-fit, minmax(280px, 1fr))`로 컨테이너 폭에 따라 열 수를 자동 조절하며 카드 크기 균일 유지 |
| **적용 영역** | 상단 헤더(로고 왼쪽 / 메뉴·토글 오른쪽), Hero CTA 버튼 그룹, 언어 필터 바 | Projects 카드 리스트, About 2단 구획, Skills 카드 격자 |

- **적용 근거 요약**: 헤더 내비게이션은 모바일(세로 스택)에서 데스크톱(가로 나열)으로 주축 방향만 바꾸면 되므로 `Flexbox`가 가장 간결하며, Projects 카드 영역은 화면 너비가 달라져도 1열→2열→3열로 균일한 격자선을 유지해야 하므로 `CSS Grid`가 적합합니다.

### 3. 모바일 퍼스트(Mobile-First) 채택 이유 및 브레이크포인트 통합 설계
데스크톱에서 축소(`max-width`)하는 대신 **모바일 기본 스타일 → `min-width` 점진적 확장(Progressive Enhancement)** 방식을 채택했습니다.
- **적응 우선(Progressive Enhancement)**: 가장 제약이 큰 모바일 화면에서 핵심 정보(1열 레이아웃·햄버거 메뉴)가 우선 온전히 동작하도록 보장합니다.
- **성능 최적화**: 모바일 브라우저는 기본 규칙만 파싱·적용하고 데스크톱용 스타일을 덮어쓰기(Override)할 필요가 없어 렌더링 오버헤드가 줄어듭니다.
- **CSS 진입점 단순화**: 기본 규칙이 단순한 1열 구조로 시작하고 `min-width`에서 필요한 속성만 누적 확장되어 스타일 충돌이 적습니다.
- **체감 예시 (`.nav` / `.skills-grid`)**: 모바일 기본 CSS에서는 `.nav`를 드롭다운 숨김·세로 배치(`.nav-list { flex-direction: column }`)로, `.skills-grid`를 1열로 정의한 뒤, `@media (min-width: 768px)`에서만 `.nav { position: static }` · `.nav-list { flex-direction: row }` · `.skills-grid { grid-template-columns: repeat(2, 1fr) }`로 확장합니다.

| 구간 | 브레이크포인트 | 주요 레이아웃 변화 (`css/style.css` 기준) |
| :--- | :--- | :--- |
| **모바일 (기본)** | `< 768px` | 단일 열(1-Column) 배치, 내비게이션 드롭다운 숨김 + 햄버거 버튼 표시 |
| **태블릿** | `@media (min-width: 768px)` | 햄버거 숨김 및 가로 내비게이션 전환, About 2단(`280px 1fr`), Skills 2열, Footer 가로 배치 |
| **데스크톱** | `@media (min-width: 1024px)` | Hero 타이틀 확대(`3.6rem`), About 좌측 영역 확장(`320px 1fr`), Skills 3열 격자 |

### 4. CSS 변수(`:root` & `[data-theme="dark"]`) 계층 및 재사용 사례
색상(`--color-*`), 폰트(`--font-*`), 간격(`--space-*`), 반경(`--radius-*`), 그림자(`--shadow-*`), 전환 속도(`--transition-*`)를 `:root` 토큰으로 정의하고, `[data-theme="dark"]`에서 색상 토큰만 재정의합니다.
- **컴포넌트 재사용 사례 1 (프로젝트/스킬 카드)**: `background: var(--color-surface); border: 1px solid var(--color-border); box-shadow: var(--shadow-sm);` → 테마 전환 시 카드 CSS를 한 줄도 수정하지 않고 다크 표면색과 테두리로 자동 전환됩니다.
- **컴포넌트 재사용 사례 2 (고정 헤더 & 버튼)**: `.header.scrolled`는 `background: var(--color-header-scrolled)`를, `.btn-primary`는 `background: var(--color-primary)`와 `transition: var(--transition-fast)`를 재사용해 일관된 인터랙션을 유지합니다.

### 5. `addEventListener` 채택 이유 및 핵심 이벤트 매핑
HTML 인라인 `onclick` 대신 **`addEventListener`**를 표준으로 사용해 **HTML/JS 관심사 분리(유지보수성)**, **복수 리스너·중복 등록 제어**, **동적 요소 이벤트 처리**를 보장합니다.

| 이벤트 대상 (`js/main.js`) | 이벤트 타입 | 역할 및 제어 방식 |
| :--- | :--- | :--- |
| `#theme-toggle` | `click` | `setTheme()` 호출 → 상태 변경·저장·DOM 일괄 반영 |
| `#hamburger` / `.nav-link` | `click` | 모바일 메뉴 토글 및 부드러운 앵커 스크롤(`event.preventDefault()`) |
| `window` / `#scroll-top` | `scroll` (`passive: true`), `click` | `60px` 헤더 전환, `300px` Top 버튼 표시 및 상단 이동 |
| `#project-filters` / `#retry-projects-btn` | `click` | 상태 렌더 시 동적 버튼에 리스너 연결하여 중복 바인딩 방지 |
| `#contact-name/email/message` / `#contact-form` | `input`, `submit` | 실시간 인라인 검증 및 `event.preventDefault()` 제출 제어 |

---

## ✨ 구현된 주요 기능 및 기준값

| 기능 | 구현 방식 및 기준값 |
| :--- | :--- |
| **다크 모드 & 초기 테마 우선순위** | **`1순위` URL 쿼리(`?theme=`) → `2순위` `localStorage('portfolio-theme')` → `3순위` `prefers-color-scheme` 시스템 테마 → `4순위` 기본값(`light`)** |
| **네비게이션 스타일 변경** | 스크롤 **`60px`** 이상 시 `.header.scrolled` 클래스 추가(배경색·블러·그림자 적용) |
| **스크롤 탑 버튼** | 스크롤 **`300px`** 이상 시 `.scroll-top.visible` 표시, 클릭 시 최상단 부드러운 이동 |
| **스크롤 애니메이션** | `IntersectionObserver` 임계값 **`threshold: 0.2`** 적용 (`.reveal` → `.reveal.visible`) |
| **햄버거 메뉴 & 부드러운 스크롤** | 모바일(`768px` 미만) `classList.toggle('active')` 토글, 앵커 클릭 시 부드러운 이동 및 메뉴 자동 닫힘 |
| **보너스: Hero 타이핑 효과** | 소개 문구 배열이 타자기처럼 순차 입력·삭제되는 인터랙션 |

---

## 🔄 상태 관리 패턴 (`appState` · 이벤트 → 상태 → 렌더링)

UI 상태를 전역 분산 변수 대신 단일 객체 **`appState`**로 중앙 집중화하여, 상태 변경 시 해당 영역의 렌더 함수만 선택 호출해 **불필요한 DOM 리렌더를 제어**합니다.

### `appState` 필드별 책임 경계
- **`theme`**: 현재 테마(`'light' | 'dark'`) — `renderTheme()`만 담당
- **`isMenuOpen`**: 모바일 햄버거 메뉴 열림 여부(`boolean`) — `renderMenu()`만 담당
- **`projectsStatus`**: GitHub API 비동기 상태(`'loading' | 'success' | 'empty' | 'error'`) — `renderProjects()` 상태 분기 제어
- **`projects`**: GitHub API에서 가져온 원본 공개 저장소 배열 — 필터링 원본 데이터 보관
- **`selectedLanguage`**: 현재 선택된 언어 필터(`'All'` 또는 언어명) — `filter()` 조건 제어
- **`projectsError`**: 실패 시 사용자에게 노출할 사유별 에러 메시지 문자열

### 상태별 렌더 흐름도
```text
[테마]   #theme-toggle click ──▶ setTheme() (appState.theme + localStorage) ──▶ renderTheme()
[메뉴]   #hamburger click    ──▶ appState.isMenuOpen 토글                    ──▶ renderMenu()
[API]    초기 로드/재시도    ──▶ fetchGitHubProjects() (loading→success/empty/error) ──▶ renderProjects()
[필터]   .filter-btn click   ──▶ appState.selectedLanguage 변경              ──▶ renderProjects() (filter→map)
[폼]     input / submit      ──▶ validators[필드]() 검증                     ──▶ validateField() (인라인 에러/성공)
```

---

## 🔌 GitHub API 비동기 처리 & 데이터 변환 흐름

`fetchGitHubProjects()`는 `async/await`와 `try/catch`로 요청 → HTTP 오류 분기 → 성공 후처리 → 네트워크 예외 분기를 순차 처리합니다.

| 상태 / 조건 | 발생 시점 | UI 표현 (문구 분리) |
| :--- | :--- | :--- |
| **`loading`** | API 요청 시작 직후 | 스피너 + `"로딩 중..."` |
| **`success`** | `response.ok` 이고 공개 저장소 `>= 1` | 언어 필터 바 + `<article class="project-card">` 그리드 |
| **`empty` (API 빈 응답)** | `response.ok` 이나 공개 원본 저장소가 `0`건 | `"표시할 프로젝트가 없습니다"` (공개 저장소 없음 안내) |
| **필터 결과 `0`건** | 저장소는 있으나 선택 언어에 해당하는 항목 `0`건 | `"선택한 언어(OO)의 프로젝트가 없습니다"` (필터 변경 안내) |
| **`error`** | **`403` 레이트 리밋** / **네트워크 오프라인** / **기타 HTTP 오류** | 사유별 에러 메시지 + **`다시 시도` 버튼** |

- **배열 메서드 역할 및 카드 HTML 구조**:
  1. **`filter()`**: `selectedLanguage`에 해당하는 저장소만 선별
  2. **`map()`**: 구조분해 할당으로 추출한 데이터를 `<article class="project-card">`로 변환 — 핵심 요소: **저장소 제목(`h3.project-title`) · 주 언어 배지(`span.project-lang`) · 설명(`p.project-desc`) · 스타 수 & 최근 수정일(`div.project-meta`) · GitHub 외부 링크(`a.project-link`)**

---

## 📝 Contact 폼 필드별 유효성 검증 흐름 및 규칙

`input` 이벤트(실시간)와 `submit` 이벤트(`event.preventDefault()`)가 공통 `validateField()` → `validators` 객체를 통해 `.invalid` 클래스, `aria-invalid`, 인라인 에러 문구를 일관되게 갱신합니다.

| 필드 | 검증 규칙 | 에러 메시지 (인라인 표시) |
| :--- | :--- | :--- |
| **이름 (`#contact-name`)** | 필수 입력(공백 제거), 최소 2자 이상 | `"이름을 입력해 주세요."` / `"이름은 2자 이상 입력해 주세요."` |
| **이메일 (`#contact-email`)** | 필수 입력 + 정규식(`EMAIL_REGEX`) 일치 | `"이메일을 입력해 주세요."` / `"올바른 이메일 형식을 입력해 주세요."` |
| **메시지 (`#contact-message`)** | 필수 입력 + 최소 10자 이상 | `"메시지를 입력해 주세요."` / `"메시지는 최소 10자 이상 입력해 주세요."` |

---

## 📸 스크린샷

### 데스크톱 화면 (라이트 모드)
![데스크톱 라이트 모드](images/screenshot-desktop.png)

### 다크 모드 화면
![데스크톱 다크 모드](images/screenshot-dark.png)

### 모바일 반응형 화면 (햄버거 메뉴 활성화)
![모바일 햄버거 메뉴](images/screenshot-mobile.png)

---

## 🚀 로컬 실행 및 GitHub Pages 배포 방법
1. **로컬 실행**: VS Code에서 `portfolio` 폴더를 열고 `index.html` 우클릭 → **Open with Live Server** 실행
2. **GitHub Pages 배포**:
   ```bash
   git remote add origin https://github.com/kai2lot/portfolio.git
   git branch -M main
   git push -u origin main
   ```
   이후 GitHub 저장소 → **Settings → Pages → Branch: `main` / `/ (root)` → Save** 클릭

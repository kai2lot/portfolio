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

## 📁 폴더 구조 및 파일 명명 규칙
HTML(구조), CSS(표현), JavaScript(동작), 이미지(정적 자산)를 역할별 디렉터리로 분리하고, 소문자·단일 진입점 규칙(`index.html`, `css/style.css`, `js/main.js`)으로 통일했습니다.

```text
portfolio/
├── index.html          # 시맨틱 마크업 메인 페이지 (진입점)
├── css/
│   └── style.css       # CSS 변수, 다크 모드, 모바일 퍼스트 반응형 스타일시트
├── js/
│   └── main.js         # 중앙 상태(appState), DOM 인터랙션, GitHub API 연동 (defer 로드)
├── images/
│   ├── profile.svg     # 프로필 일러스트 이미지
│   └── screenshot-*.png # 데스크톱 / 다크모드 / 모바일 실행 스크린샷
└── README.md           # 프로젝트 설계 의도 및 실행 문서
```

---

## 🧭 핵심 기술 선택 및 설계 근거

### 1. HTML 시맨틱 태그 설계 의도
`<div>` 남용 대신 문서의 의미와 접근성(스크린 리더·검색엔진)을 높이기 위해 각 영역의 역할에 맞는 시맨틱 태그를 배치했습니다.
- **`<header>`**: 사이트 로고, 메인 내비게이션, 다크 모드 토글 및 모바일 햄버거 버튼을 담는 상단 고정 영역
- **`<nav>`**: 각 섹션(`#about`, `#skills`, `#projects`, `#contact`)으로 이동하는 앵커 링크 내비게이션
- **`<main>`**: 페이지의 핵심 콘텐츠(Hero, About, Skills, Projects, Contact)를 감싸는 단일 주 본문 영역
- **`<section>`**: 주제별 독립 구획(인사말, 자기소개, 기술 스택, 프로젝트 목록, 문의 폼) 구분
- **`<article>`**: GitHub API로 동적 생성되는 개별 프로젝트 카드 및 독립적 정보 단위 표현
- **`<footer>`**: 저작권 정보와 외부 소셜 링크(GitHub 등)를 제공하는 하단 영역

### 2. Flexbox vs CSS Grid 선택 비교 근거
레이아웃 축의 차원(1차원 vs 2차원)과 콘텐츠 유연성에 따라 두 기술을 의도적으로 분리해 적용했습니다.

| 기준 | Flexbox (`display: flex`) | CSS Grid (`display: grid`) |
| :--- | :--- | :--- |
| **배치 차원** | **1차원 축(가로 또는 세로 단일 축)** 정렬 및 여백 분배에 최적화 | **2차원 격자(행과 열 동시 제어)** 구조 설계에 최적화 |
| **유연성 특성** | 내부 콘텐츠 크기에 따라 항목 폭과 간격이 유동적으로 정렬됨 | 컨테이너 기준으로 트랙(`minmax`, `auto-fit`)을 정의해 카드 크기를 균일하게 유지 |
| **적용 영역** | 상단 헤더(로고 왼쪽 / 메뉴·토글 오른쪽), Hero CTA 버튼 그룹, 언어 필터 바 | Projects 카드 리스트(`repeat(auto-fit, minmax(280px, 1fr))`), About 2단 구획, Skills 카드 격자 |
| **채택 이유** | 항목 수가 변하거나 정렬 방향만 바꿀 때(모바일 세로 메뉴 → 데스크톱 가로 메뉴) 가장 간결함 | 뷰포트 너비에 맞춰 카드 열 개수가 자동 조절되면서도 행/열 정렬선과 카드 높이가 일관되게 맞음 |

### 3. 모바일 퍼스트(Mobile-First) 채택 이유 및 브레이크포인트 설계
데스크톱 기준에서 축소(`max-width`)하는 대신 **모바일 기본 스타일 → `min-width` 점진적 확장(Progressive Enhancement)** 방식을 채택했습니다.
- **적응 우선(Progressive Enhancement)**: 가장 제약이 큰 모바일 화면에서 핵심 정보(1열 레이아웃·햄버거 메뉴)가 우선 온전히 동작하도록 설계한 뒤, 넓은 화면에서만 다단 레이아웃을 덧붙입니다.
- **성능 최적화**: 모바일 브라우저는 기본 규칙만 파싱·적용하고 데스크톱용 `@media (min-width: ...)` 규칙을 덮어쓰기(Override)할 필요가 없어 렌더링 오버헤드가 줄어듭니다.
- **CSS 진입점 단순화**: 기본 스타일이 단일 열·단순 구조로 시작하고 위에서 아래로 확장 규칙만 추가되므로 스타일 충돌이 적고 유지보수 진입점이 명확합니다.

| 구간 | 브레이크포인트 | 주요 레이아웃 변화 |
| :--- | :--- | :--- |
| **모바일 (기본)** | `< 768px` | 단일 열(1-Column) 배치, 내비게이션 숨김 + 햄버거 버튼 표시 |
| **태블릿** | `@media (min-width: 768px)` | 햄버거 숨김 및 가로 내비게이션 전환, About 2단(`280px 1fr`), Skills 2열, Footer 가로 배치 |
| **데스크톱** | `@media (min-width: 1024px)` | Hero 타이포그래피 확대(`3.6rem`), About 좌측 영역 확장(`320px 1fr`), Skills 3열 격자 |

### 4. CSS 변수(`:root` & `[data-theme="dark"]`) 계층 및 재사용 규칙
색상(`--color-*`), 타이포그래피(`--font-*`), 간격(`--space-*`), 반경(`--radius-*`), 그림자(`--shadow-*`), 전환 속도(`--transition-*`)를 `:root`에 토큰으로 정의했습니다.
- 다크 모드는 `[data-theme="dark"]` 선택자에서 색상 토큰(`--color-bg`, `--color-surface`, `--color-text`, `--color-border` 등)만 재정의하므로, 개별 컴포넌트 CSS를 중복 작성하지 않고도 전체 테마가 일괄 전환됩니다.

### 5. `addEventListener` 채택 이유 (인라인 `onclick` 배제)
HTML의 `onclick` 속성이나 `element.onclick = ...` 대신 모든 인터랙션에 **`addEventListener`**를 표준으로 채택했습니다.
- **관심사 분리 및 유지보수성**: 마크업(`index.html`)과 동작 로직(`js/main.js`)을 완전히 분리하여, 이벤트 로직 수정 시 HTML을 건드리지 않고 JS 파일 한 곳에서 관리할 수 있습니다.
- **중복 등록 제어 및 복수 리스너 지원**: `onclick` 프로퍼티는 새 핸들러 할당 시 기존 핸들러를 덮어쓰는 문제가 있지만, `addEventListener`는 동일 요소에 여러 리스너를 안전하게 조합하거나 필요 시 `removeEventListener`·`{ once: true }` 등으로 생명주기를 제어할 수 있습니다.
- **이벤트 위임(Event Delegation) 활용**: GitHub API 응답 후 동적으로 생성되는 언어 필터 버튼과 에러 상태 재시도 버튼은 매번 개별 리스너를 중복 바인딩하지 않고 상위 컨테이너(`#project-filters`, `#projects-status`) 또는 상태 전환 시점에 제어해 메모리 낭비와 중복 등록 버그를 방지합니다.

---

## ✨ 구현된 주요 기능 및 기준값

| 기능 | 구현 방식 및 기준값 |
| :--- | :--- |
| **다크 모드 & 초기 테마 우선순위** | **`1순위` URL 쿼리(`?theme=`) → `2순위` `localStorage('portfolio-theme')` 저장값 → `3순위` `prefers-color-scheme` 시스템 설정 → `4순위` 기본값(`light`)** 순으로 결정 후 `[data-theme="dark"]` 반영 |
| **네비게이션 스타일 변경** | 스크롤 **`60px`** 이상 시 `.header.scrolled` 클래스 추가(반투명 배경·블러·그림자 적용) |
| **스크롤 탑 버튼** | 스크롤 **`300px`** 이상 시 `.scroll-top.visible` 표시, 클릭 시 최상단 부드러운 이동 |
| **스크롤 애니메이션** | `IntersectionObserver` 임계값 **`threshold: 0.2`** 적용 (`.reveal` → `.reveal.visible`) |
| **햄버거 메뉴 & 부드러운 스크롤** | 모바일(`768px` 미만) `classList.toggle('active')` 토글, 앵커 클릭 시 부드러운 스크롤 및 메뉴 자동 닫힘 |
| **보너스: Hero 타이핑 효과** | 소개 문구 배열이 타자기처럼 순차 입력·삭제되는 인터랙션 |

---

## 🔄 상태 관리 패턴 (`appState` · 이벤트 → 상태 → 렌더링)

UI 상태를 전역 분산 변수 대신 단일 객체 **`appState`**(`theme`, `isMenuOpen`, `projectsStatus`, `projects`, `selectedLanguage`, `projectsError`)로 중앙 집중화했습니다.  
상태가 변경될 때 전체 페이지를 다시 그리지 않고 **해당 상태에 종속된 렌더 함수(`renderTheme`, `renderMenu`, `renderProjects`)만 선택적으로 호출해 불필요한 DOM 리렌더를 제어**합니다.

1. **테마 흐름**: 다크 모드 버튼 `click` → `appState.theme` 토글 & `localStorage.setItem` → `renderTheme()`가 `document.documentElement.dataset.theme` 및 아이콘만 갱신
2. **API 흐름**: 초기 로드 / 재시도 버튼 `click` → `fetchGitHubProjects()`에서 `appState.projectsStatus` (`loading` → `success` / `empty` / `error`) 갱신 → `renderProjects()`가 상태별 UI 분기 렌더링
3. **필터 흐름**: 언어 필터 버튼 `click` → `appState.selectedLanguage` 변경 → `renderProjects()`가 `filter()` → `map()` 파이프라인으로 카드 목록만 재렌더링
4. **폼 흐름**: `input` 실시간 입력 / `submit` (`event.preventDefault()`) → 각 필드 검증 함수 실행 → `.invalid` 클래스, 인라인 에러 문구, 성공 배너 업데이트

---

## 🔌 GitHub API 비동기 처리 & 데이터 변환 흐름

`fetchGitHubProjects()`는 `async/await`와 `try/catch`로 비동기 요청을 제어하며, 응답 및 예외를 4가지 UI 상태로 분기합니다.

| 상태 (`projectsStatus`) | 발생 조건 | UI 표현 및 대응 |
| :--- | :--- | :--- |
| **`loading`** | API 요청 시작 직후 | 로딩 스피너 + `"GitHub 저장소를 불러오는 중입니다..."` 표시 |
| **`success`** | `response.ok` 이고 저장소 배열 길이 `>= 1` | 언어 필터 바 생성 + 카드 그리드 렌더링 |
| **`empty`** | `response.ok` 이나 반환된 저장소가 `0`건 (또는 필터 결과 `0`건) | `"표시할 프로젝트가 없습니다."` 빈 상태 안내 |
| **`error`** | **`403` 레이트 리밋 초과** / **네트워크 오프라인** / **기타 HTTP 오류** | 사유별 에러 메시지(`403` 시간당 60회 제한 안내 / 네트워크 오류 안내 등) + **`다시 시도` 버튼** 표시 |

- **배열 메서드 역할 분리**:
  1. **`filter()`**: `appState.selectedLanguage === 'All'`이면 전체 반환, 특정 언어 선택 시 `repo.language === appState.selectedLanguage` 조건으로 대상 저장소만 선별
  2. **`map()`**: 선별된 저장소 배열에서 구조분해 할당(`{ name, description, html_url, language, stargazers_count, forks_count, updated_at }`)으로 값을 추출해 `<article class="project-card">` HTML 문자열로 변환 후 렌더링

---

## 📝 Contact 폼 필드별 유효성 검증 규칙

| 필드 | 검증 규칙 | 에러 메시지 (인라인 표시) |
| :--- | :--- | :--- |
| **이름 (`#contact-name`)** | 필수 입력 (공백 제거 후 1자 이상), 최소 2자 이상 | `"이름을 입력해 주세요."` / `"이름은 2자 이상 입력해 주세요."` |
| **이메일 (`#contact-email`)** | 필수 입력 + 이메일 정규식(`EMAIL_REGEX`) 형식 일치 | `"이메일을 입력해 주세요."` / `"올바른 이메일 형식을 입력해 주세요."` |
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

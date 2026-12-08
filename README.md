# kai2lot — 반응형 개발자 포트폴리오 웹사이트

외부 라이브러리(React, Vue, Bootstrap, Tailwind, jQuery 등) 없이 **순수 HTML5, CSS3, Vanilla JavaScript(ES6+)**만으로 처음부터 구현한 반응형 개인 포트폴리오 웹사이트입니다.  
**"사용자 이벤트 → 상태 변경 → DOM 업데이트"** 흐름과 **GitHub API 비동기 상태 처리(로딩/성공/에러/빈 상태)**를 직접 구현하는 데 초점을 맞췄습니다.

---

## 🌐 배포 URL (GitHub Pages)
- **Live Site**: `https://kai2lot.github.io/portfolio/` *(GitHub 저장소 push 및 Pages 활성화 후 접속 가능)*
- **GitHub Repository**: `https://github.com/kai2lot/portfolio`

---

## 🛠 사용 기술
- **HTML5**: 시맨틱 태그(`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), 접근성(`alt`, `for-id`, `aria-*`)
- **CSS3**: CSS 변수(`:root`, `[data-theme="dark"]`), 모바일 퍼스트 반응형(`768px`, `1024px`), Flexbox(네비게이션) & CSS Grid(`auto-fit`, `minmax`), `transition` & `box-shadow`
- **JavaScript (ES6+)**: `const`/`let`, 화살표 함수, 구조분해 할당, 템플릿 리터럴, 배열 메서드(`map`, `filter`, `forEach`), `fetch` + `async/await` + `try/catch`, `IntersectionObserver`, `localStorage`
- **외부 API**: GitHub REST API (`https://api.github.com/users/kai2lot/repos`)

---

## 📁 폴더 구조
```text
portfolio/
├── index.html          # 시맨틱 마크업 메인 페이지
├── css/
│   └── style.css       # CSS 변수, 다크 모드, 모바일 퍼스트 반응형 스타일
├── js/
│   └── main.js         # 상태 관리, DOM 인터랙션, GitHub API 연동 (defer 로드)
├── images/
│   └── profile.svg     # 프로필 일러스트 이미지
└── README.md           # 프로젝트 문서
```

---

## ✨ 구현된 주요 기능 및 기준값

| 기능 | 구현 방식 및 기준값 |
| :--- | :--- |
| **다크 모드 & 상태 유지** | `[data-theme="dark"]` CSS 변수 전환 + `localStorage` 저장 + **보너스: `prefers-color-scheme` 시스템 테마 자동 감지** |
| **네비게이션 스타일 변경** | 스크롤 **`60px`** 이상 시 `.header.scrolled` 클래스 추가(배경색·블러·그림자 적용) |
| **스크롤 탑 버튼** | 스크롤 **`300px`** 이상 시 `.scroll-top.visible` 표시, 클릭 시 최상단 부드러운 이동 |
| **스크롤 애니메이션** | `IntersectionObserver` 임계값 **`threshold: 0.2`** 적용 (`.reveal` → `.reveal.visible`) |
| **햄버거 메뉴 & 부드러운 스크롤** | 모바일(`768px` 미만) `classList.toggle('active')` 토글, 앵커 클릭 시 부드러운 스크롤 이동 |
| **GitHub API 연동** | 로딩(스피너) · 성공(카드 그리드) · 에러(`403` 레이트 리밋 포함 + 재시도 버튼) · 빈 상태 UI 구현 |
| **보너스: 언어별 프로젝트 필터링** | `Array.prototype.filter()`를 활용한 동적 언어 필터 버튼(`All`, `JavaScript`, `Python` 등) |
| **보너스: Hero 타이핑 효과** | 소개 문구가 타자기처럼 순차 입력·삭제되는 인터랙션 |
| **Contact 폼 유효성 검사** | `input` 실시간 검증 + `submit` 시 `event.preventDefault()`, 필수값/이메일 정규식/최소 길이 검증 및 인라인 에러 표시 |

---

## 🔄 상태 관리 패턴 (이벤트 → 상태 → 렌더링)
1. **테마 흐름**: 다크 모드 버튼 `click` → `appState.theme` 변경 & `localStorage` 저장 → `renderTheme()`로 `data-theme` 및 아이콘 업데이트
2. **API 흐름**: 초기 로드/재시도 `click` → `appState.projectsStatus` (`loading` → `success` / `error` / `empty`) 변경 → `renderProjects()`로 UI 전환
3. **필터 흐름**: 언어 필터 버튼 `click` → `appState.selectedLanguage` 변경 → `projects.filter()`로 목록 재렌더링
4. **폼 흐름**: `input` / `submit` → 각 필드 유효성 검증 → `.invalid` 클래스 및 에러 메시지/성공 배너 업데이트

---

## 📸 스크린샷 (배포 후 캡처하여 `images/`에 추가)
> 배포 완료 후 Chrome DevTools(`F12`)를 활용해 아래 3장의 스크린샷을 `images/` 폴더에 저장하면 README에 자동 표시됩니다.

- **데스크톱 화면 (1280px 이상)**: `images/screenshot-desktop.png`
- **모바일 화면 (375px / 햄버거 메뉴)**: `images/screenshot-mobile.png`
- **다크 모드 화면**: `images/screenshot-dark.png`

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

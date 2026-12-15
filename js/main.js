'use strict';

// ============================================================================
// Configuration & Application State (Event -> State -> Render Pattern)
// - 상태 분리 이유: UI 상태를 appState에 중앙 집중화하여 변경된 상태에 종속된
//   렌더 함수(renderTheme/renderMenu/renderProjects)만 선택 호출(리렌더 제어)
// - addEventListener 채택 이유: HTML과 JS 관심사 분리(유지보수성), 복수 리스너 및
//   중복 등록 제어, 동적 요소 대상 이벤트 위임(Event Delegation) 지원
// ============================================================================
const CONFIG = {
  githubUsername: 'kai2lot',
  headerScrollThreshold: 60,
  scrollTopThreshold: 300,
  revealThreshold: 0.2,
  themeStorageKey: 'portfolio-theme',
  typingPhrases: [
    'AI & SW Developer입니다.',
    '웹의 기본 원리를 탐구합니다.',
    '문제를 코드로 해결합니다.',
  ],
};

const appState = {
  theme: 'light',
  isMenuOpen: false,
  projectsStatus: 'loading', // 'loading' | 'success' | 'error' | 'empty'
  projects: [],
  selectedLanguage: 'All',
  projectsError: '',
};

// ============================================================================
// DOM References
// ============================================================================
const dom = {
  html: document.documentElement,
  header: document.querySelector('#header'),
  navMenu: document.querySelector('#nav-menu'),
  navLinks: document.querySelectorAll('.nav-link'),
  hamburger: document.querySelector('#hamburger'),
  themeToggle: document.querySelector('#theme-toggle'),
  themeIcon: document.querySelector('#theme-icon'),
  scrollTopBtn: document.querySelector('#scroll-top'),
  typingText: document.querySelector('#typing-text'),
  filterBar: document.querySelector('#project-filters'),
  projectsStatus: document.querySelector('#projects-status'),
  projectsGrid: document.querySelector('#projects-grid'),
  contactForm: document.querySelector('#contact-form'),
  nameInput: document.querySelector('#contact-name'),
  emailInput: document.querySelector('#contact-email'),
  messageInput: document.querySelector('#contact-message'),
  errorName: document.querySelector('#error-name'),
  errorEmail: document.querySelector('#error-email'),
  errorMessage: document.querySelector('#error-message'),
  formSuccess: document.querySelector('#form-success'),
  revealSections: document.querySelectorAll('.reveal'),
};

// ============================================================================
// 1. Theme State -> Render (LocalStorage + prefers-color-scheme Bonus)
// 변경 순서: 1) getInitialTheme()로 초기값 결정 (URL -> localStorage -> 시스템 -> light)
//           2) setTheme()로 appState.theme 갱신 + localStorage 영구 저장
//           3) renderTheme()로 <html data-theme> 속성·아이콘·ARIA 일괄 반영
// ============================================================================
const getInitialTheme = () => {
  const paramTheme = new URLSearchParams(window.location.search).get('theme');
  if (paramTheme === 'dark' || paramTheme === 'light') {
    return paramTheme;
  }
  const saved = localStorage.getItem(CONFIG.themeStorageKey);
  if (saved === 'dark' || saved === 'light') {
    return saved;
  }
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
};

const renderTheme = () => {
  const isDark = appState.theme === 'dark';
  dom.html.dataset.theme = appState.theme;
  dom.themeIcon.textContent = isDark ? '☀️' : '🌙';
  dom.themeToggle.setAttribute('aria-pressed', String(isDark));
  dom.themeToggle.setAttribute('aria-label', isDark ? '라이트 모드 전환' : '다크 모드 전환');
};

const setTheme = (nextTheme) => {
  appState.theme = nextTheme;
  localStorage.setItem(CONFIG.themeStorageKey, nextTheme);
  renderTheme();
};

const initTheme = () => {
  appState.theme = getInitialTheme();
  renderTheme();

  dom.themeToggle.addEventListener('click', () => {
    setTheme(appState.theme === 'dark' ? 'light' : 'dark');
  });
};

// ============================================================================
// 2. Navigation, Hamburger Menu & Scroll Interactions
// ============================================================================
const renderMenu = () => {
  dom.navMenu.classList.toggle('active', appState.isMenuOpen);
  dom.hamburger.classList.toggle('active', appState.isMenuOpen);
  dom.hamburger.setAttribute('aria-expanded', String(appState.isMenuOpen));
  dom.hamburger.setAttribute('aria-label', appState.isMenuOpen ? '메뉴 닫기' : '메뉴 열기');
};

const initNavigation = () => {
  if (new URLSearchParams(window.location.search).get('menu') === 'open') {
    appState.isMenuOpen = true;
    renderMenu();
  }

  dom.hamburger.addEventListener('click', () => {
    appState.isMenuOpen = !appState.isMenuOpen;
    renderMenu();
  });

  dom.navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          event.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      }
      if (appState.isMenuOpen) {
        appState.isMenuOpen = false;
        renderMenu();
      }
    });
  });

  // 스크롤 계열 동작 통합 제어:
  // - 60px 이상: 헤더 배경/그림자(.header.scrolled) 전환
  // - 300px 이상: 스크롤 탑 버튼(.scroll-top.visible) 노출
  // - 섹션 진입(threshold 0.2): initScrollReveal()에서 IntersectionObserver로 .reveal.visible 부여
  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY >= CONFIG.headerScrollThreshold) {
      dom.header.classList.add('scrolled');
    } else {
      dom.header.classList.remove('scrolled');
    }

    if (scrollY >= CONFIG.scrollTopThreshold) {
      dom.scrollTopBtn.classList.add('visible');
    } else {
      dom.scrollTopBtn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  dom.scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
};

// ============================================================================
// 3. Scroll Reveal Animation (Intersection Observer, threshold >= 0.2)
// ============================================================================
const initScrollReveal = () => {
  if (!('IntersectionObserver' in window)) {
    dom.revealSections.forEach((sec) => sec.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: CONFIG.revealThreshold }
  );

  dom.revealSections.forEach((section) => observer.observe(section));
};

// ============================================================================
// 4. Bonus: Hero Typing Effect
// ============================================================================
const initTypingEffect = () => {
  const phrases = CONFIG.typingPhrases;
  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  const tick = () => {
    const current = phrases[phraseIdx];
    if (isDeleting) {
      charIdx -= 1;
    } else {
      charIdx += 1;
    }

    dom.typingText.textContent = current.slice(0, charIdx);

    let delay = isDeleting ? 55 : 95;
    if (!isDeleting && charIdx === current.length) {
      delay = 1600;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 400;
    }
    window.setTimeout(tick, delay);
  };

  tick();
};

// ============================================================================
// 5. GitHub API + Language Filter State -> Render
// ============================================================================
const escapeHtml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const renderFilterButtons = () => {
  if (appState.projectsStatus !== 'success' || appState.projects.length === 0) {
    dom.filterBar.innerHTML = '';
    return;
  }

  const languages = [
    'All',
    ...new Set(appState.projects.map(({ language }) => language || 'Etc')),
  ];

  dom.filterBar.innerHTML = languages
    .map((lang) => {
      const activeClass = appState.selectedLanguage === lang ? ' active' : '';
      return `<button type="button" class="filter-btn${activeClass}" data-lang="${escapeHtml(lang)}">${escapeHtml(lang)}</button>`;
    })
    .join('');

  const buttons = dom.filterBar.querySelectorAll('.filter-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.selectedLanguage = btn.dataset.lang || 'All';
      renderProjects();
    });
  });
};

const renderProjects = () => {
  renderFilterButtons();

  if (appState.projectsStatus === 'loading') {
    dom.projectsGrid.innerHTML = '';
    dom.projectsStatus.innerHTML = `
      <div class="state-box">
        <div class="spinner" aria-hidden="true"></div>
        <p class="state-title">로딩 중...</p>
        <p class="state-detail">GitHub 저장소 정보를 불러오고 있습니다.</p>
      </div>
    `;
    return;
  }

  if (appState.projectsStatus === 'error') {
    dom.projectsGrid.innerHTML = '';
    dom.projectsStatus.innerHTML = `
      <div class="state-box state-box-error">
        <p class="state-title">프로젝트를 불러올 수 없습니다</p>
        <p class="state-detail">${escapeHtml(appState.projectsError)}</p>
        <button type="button" class="btn btn-primary" id="retry-projects-btn">다시 시도</button>
      </div>
    `;
    const retryBtn = document.querySelector('#retry-projects-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', fetchGitHubProjects);
    }
    return;
  }

  const filtered =
    appState.selectedLanguage === 'All'
      ? appState.projects
      : appState.projects.filter(
          ({ language }) => (language || 'Etc') === appState.selectedLanguage
        );

  if (appState.projectsStatus === 'empty') {
    dom.projectsGrid.innerHTML = '';
    dom.projectsStatus.innerHTML = `
      <div class="state-box">
        <p class="state-title">표시할 프로젝트가 없습니다</p>
        <p class="state-detail">GitHub 계정에 공개된 원본 저장소가 아직 없습니다.</p>
      </div>
    `;
    return;
  }

  if (filtered.length === 0) {
    dom.projectsGrid.innerHTML = '';
    dom.projectsStatus.innerHTML = `
      <div class="state-box">
        <p class="state-title">선택한 언어(${escapeHtml(appState.selectedLanguage)})의 프로젝트가 없습니다</p>
        <p class="state-detail">다른 언어 필터를 선택하거나 'All'로 전체 목록을 확인해 주세요.</p>
      </div>
    `;
    return;
  }

  dom.projectsStatus.innerHTML = '';
  dom.projectsGrid.innerHTML = filtered
    .map((repo) => {
      const {
        name,
        description,
        html_url: htmlUrl,
        stargazers_count: stars,
        language,
        updated_at: updatedAt,
      } = repo;

      const safeDesc = description || '저장소 설명이 아직 등록되지 않았습니다.';
      const safeLang = language || 'Etc';
      const updatedDate = updatedAt ? updatedAt.slice(0, 10) : '';

      return `
        <article class="project-card">
          <div>
            <div class="project-card-top">
              <h3 class="project-title">${escapeHtml(name)}</h3>
              <span class="project-lang">${escapeHtml(safeLang)}</span>
            </div>
            <p class="project-desc">${escapeHtml(safeDesc)}</p>
          </div>
          <div class="project-meta">
            <span>★ ${stars} · ${escapeHtml(updatedDate)}</span>
            <a href="${escapeHtml(htmlUrl)}" target="_blank" rel="noopener noreferrer" class="project-link">
              GitHub →
            </a>
          </div>
        </article>
      `;
    })
    .join('');
};

const fetchGitHubProjects = async () => {
  appState.projectsStatus = 'loading';
  appState.projectsError = '';
  renderProjects();

  const endpoint = `https://api.github.com/users/${CONFIG.githubUsername}/repos?sort=updated&per_page=12`;

  try {
    // [1] 비동기 요청
    const response = await fetch(endpoint);

    // [2] HTTP 오류 분기 (403 레이트 리밋 / 기타 비정상 상태 코드)
    if (response.status === 403) {
      throw new Error('GitHub API 시간당 요청 한도(60회)를 초과했습니다. 잠시 후 다시 시도해 주세요.');
    }
    if (!response.ok) {
      throw new Error(`서버 응답 오류가 발생했습니다. (HTTP ${response.status})`);
    }

    // [3] 성공 응답 후처리 (포크 제외 후 빈 응답 vs 정상 목록 분기)
    const data = await response.json();
    const publicRepos = data.filter(({ fork }) => !fork);

    if (publicRepos.length === 0) {
      appState.projects = [];
      appState.projectsStatus = 'empty';
    } else {
      appState.projects = publicRepos;
      appState.projectsStatus = 'success';
    }
  } catch (error) {
    // [4] 예외 분기 (네트워크 오프라인 또는 위에서 throw된 HTTP 에러)
    appState.projectsStatus = 'error';
    appState.projectsError =
      error instanceof Error ? error.message : '네트워크 연결 상태를 확인해 주세요.';
  }

  renderProjects();
};

// ============================================================================
// 6. Contact Form Validation State -> Render
// 검증 흐름: input(실시간) / submit(전체 제출 차단)
//           -> validators[필드](필수값/정규식/최소길이)
//           -> validateField()로 .invalid 클래스 + 인라인 에러 문구 + aria-invalid 갱신
// ============================================================================
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateField = (inputEl, errorEl, validator) => {
  const errorMsg = validator(inputEl.value.trim());
  errorEl.textContent = errorMsg;
  const isInvalid = Boolean(errorMsg);
  inputEl.classList.toggle('invalid', isInvalid);
  inputEl.setAttribute('aria-invalid', String(isInvalid));
  return !isInvalid;
};

const validators = {
  name: (val) => {
    if (!val) return '이름을 입력해 주세요.';
    if (val.length < 2) return '이름은 2자 이상 입력해 주세요.';
    return '';
  },
  email: (val) => {
    if (!val) return '이메일을 입력해 주세요.';
    if (!EMAIL_REGEX.test(val)) return '올바른 이메일 형식을 입력해 주세요. (예: name@example.com)';
    return '';
  },
  message: (val) => {
    if (!val) return '메시지를 입력해 주세요.';
    if (val.length < 10) return '메시지는 최소 10자 이상 입력해 주세요.';
    return '';
  },
};

const initContactForm = () => {
  dom.nameInput.addEventListener('input', () => {
    validateField(dom.nameInput, dom.errorName, validators.name);
    dom.formSuccess.hidden = true;
  });

  dom.emailInput.addEventListener('input', () => {
    validateField(dom.emailInput, dom.errorEmail, validators.email);
    dom.formSuccess.hidden = true;
  });

  dom.messageInput.addEventListener('input', () => {
    validateField(dom.messageInput, dom.errorMessage, validators.message);
    dom.formSuccess.hidden = true;
  });

  dom.contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const isNameValid = validateField(dom.nameInput, dom.errorName, validators.name);
    const isEmailValid = validateField(dom.emailInput, dom.errorEmail, validators.email);
    const isMessageValid = validateField(dom.messageInput, dom.errorMessage, validators.message);

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      dom.formSuccess.hidden = true;
      return;
    }

    const senderName = dom.nameInput.value.trim();
    dom.formSuccess.textContent = `${senderName}님의 메시지가 정상적으로 접수되었습니다. 감사합니다!`;
    dom.formSuccess.hidden = false;
    dom.contactForm.reset();
  });
};

// ============================================================================
// App Bootstrap
// ============================================================================
const initApp = () => {
  initTheme();
  initNavigation();
  initScrollReveal();
  initTypingEffect();
  fetchGitHubProjects();
  initContactForm();
};

initApp();

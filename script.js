const splitLetters = (element) => {
  if (element.dataset.splitLetters) return;
  element.dataset.splitLetters = 'true';
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const textNodes = [];

  while (walker.nextNode()) textNodes.push(walker.currentNode);

  textNodes.forEach((node) => {
    const raw = node.textContent;
    if (!raw.trim()) {
      node.parentNode.removeChild(node);
      return;
    }

    let text = raw.replace(/\s+/g, ' ');
    if (!node.previousSibling || node.previousSibling.nodeName === 'BR') {
      text = text.trimStart();
    }
    if (!node.nextSibling || node.nextSibling.nodeName === 'BR') {
      text = text.trimEnd();
    }

    if (!text) {
      node.parentNode.removeChild(node);
      return;
    }

    const fragment = document.createDocumentFragment();
    [...text].forEach((character, index) => {
      const letter = document.createElement('span');
      letter.className = 'scroll-letter';
      letter.style.setProperty('--letter-delay', `${index * 18}ms`);
      letter.textContent = character === ' ' ? '\u00a0' : character;
      fragment.append(letter);
    });
    node.parentNode.replaceChild(fragment, node);
  });
};

const intro = document.querySelector('.intro-screen');

window.addEventListener('load', () => {
  if (window.innerWidth <= 650) {
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    });
  }
});

const revealPage = () => {
  if (!intro || intro.classList.contains('is-hidden')) return;
  intro.classList.add('is-hidden');
  document.body.classList.remove('is-loading');

  // Wait for the loading screen's fade-out to finish before starting the hero.
  window.setTimeout(() => {
    document.body.classList.add('intro-complete');
    window.requestAnimationFrame(() => document.body.classList.remove('page-entering'));
  }, 600);
};

if (intro) {
  // Hold the splash long enough for all seven greetings to cycle through once,
  // then reveal regardless of how quickly the page itself loaded.
  const greetings = intro.querySelectorAll('.intro-kicker span').length || 1;
  const cycle = parseFloat(getComputedStyle(intro.querySelector('.intro-kicker') || intro).getPropertyValue('--cycle')) || 1.1;
  const hold = greetings * cycle * 1000;

  window.setTimeout(revealPage, hold);
  // Fail-safe: never let the splash cover the page if something above goes wrong.
  window.setTimeout(revealPage, 12000);

  // A tap or keypress skips straight in.
  const skip = () => revealPage();
  intro.addEventListener('click', skip);
  window.addEventListener('keydown', skip, { once: true });
} else {
  revealPage();
}

const themeToggle = document.querySelector('.theme-toggle');
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const mobileMenuPopup = document.getElementById('mobile-nav-menu');

try {
  if (window.localStorage.getItem('portfolio-theme') === 'light') {
    document.body.classList.add('light-theme');
  }
} catch {
  // dapat mo gana ning yawaa ni boshet
}

if (mobileMenuToggle && mobileMenuPopup) {
  const closeMobileMenu = () => {
    mobileMenuPopup.hidden = true;
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
  };

  mobileMenuToggle.addEventListener('click', () => {
    const isOpen = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
    mobileMenuPopup.hidden = isOpen;
    mobileMenuToggle.setAttribute('aria-expanded', String(!isOpen));
  });

  mobileMenuPopup.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('click', (event) => {
    if (!mobileMenuPopup.contains(event.target) && !mobileMenuToggle.contains(event.target)) {
      closeMobileMenu();
    }
  });
}

// The button shows a trollface icon, so only the accessible state changes here.
const syncThemeToggle = (isLight) => {
  if (!themeToggle) return;
  themeToggle.setAttribute('aria-pressed', String(isLight));
  themeToggle.setAttribute('aria-label', `Switch to ${isLight ? 'dark' : 'light'} theme`);
  themeToggle.title = `Switch to ${isLight ? 'dark' : 'light'} theme`;
};

syncThemeToggle(document.body.classList.contains('light-theme'));

// The ChessPH card opens a details dialog. It stays a plain card so hover
// scaling and the grid layout behave like the other project cards.
const chessphCard = document.querySelector('.chessph-card');
const chessphDialog = document.getElementById('chessph-dialog');

if (chessphCard && chessphDialog) {
  const openChessphDialog = () => {
    if (!chessphDialog.open) chessphDialog.showModal();
  };

  chessphCard.addEventListener('click', openChessphDialog);

  const chessphOpenHint = chessphCard.querySelector('.chessph-open-hint');
  chessphOpenHint?.addEventListener('click', (event) => {
    event.stopPropagation();
    openChessphDialog();
  });

  chessphDialog.addEventListener('click', (event) => {
    if (event.target === chessphDialog) chessphDialog.close();
  });
}

// The "About me" button opens a dialog with the whole story: bio, facts,
// tools, journey, projects and contacts in one place. There are three copies:
// the top nav (desktop), the phone menu, and the phone header bar.
const aboutDialog = document.getElementById('about-dialog');
const headerAboutToggle = document.querySelector('.about-toggle--header');

if (aboutDialog) {
  // The always-visible header copy reports the dialog's state for assistive
  // tech; the menu copy lives in a popup that is display:none while closed.
  const syncHeaderAbout = () => {
    headerAboutToggle?.setAttribute('aria-expanded', String(aboutDialog.open));
  };

  document.querySelectorAll('.about-toggle').forEach((toggle) => {
    toggle.addEventListener('click', () => {
      mobileMenuPopup && (mobileMenuPopup.hidden = true);
      mobileMenuToggle?.setAttribute('aria-expanded', 'false');
      if (!aboutDialog.open) aboutDialog.showModal();
      syncHeaderAbout();
    });
  });

  aboutDialog.addEventListener('close', syncHeaderAbout);
  syncHeaderAbout();

  aboutDialog.addEventListener('click', (event) => {
    if (event.target === aboutDialog) aboutDialog.close();
  });
}

themeToggle?.addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light-theme');
  try {
    window.localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
  } catch {
    // bantay lagig naay error
  }
  syncThemeToggle(isLight);
});

const portraitWrap = document.querySelector('.portrait-wrap');
const portraitCard = document.querySelector('.lanyard-card');

if (portraitWrap && portraitCard) {
  portraitCard.style.setProperty('--card-rotate-x', '0deg');
  portraitCard.style.setProperty('--card-rotate-y', '0deg');
  portraitCard.style.setProperty('--card-shift-x', '0px');
  portraitCard.style.setProperty('--card-shift-y', '0px');
}

const animatedText = document.querySelectorAll(
  '.hero h1, section > .label, .card h2, .section-title'
);

animatedText.forEach(splitLetters);

const skillsTitle = document.querySelector('.skills-heading .section-title');

if (skillsTitle) {
  const letters = [...skillsTitle.querySelectorAll('.scroll-letter')];
  skillsTitle.classList.add('letters-scattered');
  skillsTitle.setAttribute('tabindex', '0');
  skillsTitle.setAttribute('role', 'button');
  skillsTitle.setAttribute('aria-pressed', 'false');
  skillsTitle.setAttribute('aria-label', 'Arrange the scattered heading letters');

  letters.forEach((letter, index) => {
    const scatterX = (index * 47 % 241) - 120;
    const scatterY = (index * 71 % 181) - 90;
    const rotation = (index * 29 % 101) - 50;
    letter.style.setProperty('--scatter-x', `${scatterX}px`);
    letter.style.setProperty('--scatter-y', `${scatterY}px`);
    letter.style.setProperty('--scatter-rotate', `${rotation}deg`);
    letter.style.setProperty('--scatter-scale', `${0.72 + (index % 4) * 0.1}`);
    letter.style.setProperty('--scatter-delay', `${index * 24}ms`);
    letter.style.setProperty('--float-x', `${(index * 19 % 29) - 14}px`);
    letter.style.setProperty('--float-y', `${(index * 23 % 35) - 17}px`);
    letter.style.setProperty('--float-rotate', `${(index * 13 % 17) - 8}deg`);
    letter.style.setProperty('--float-duration', `${2.4 + (index % 5) * 0.35}s`);
  });

  const toggleSkillsTitle = () => {
    const isScattered = skillsTitle.classList.toggle('letters-scattered');
    skillsTitle.classList.toggle('letters-arranged', !isScattered);
    skillsTitle.setAttribute('aria-pressed', String(!isScattered));
    skillsTitle.setAttribute(
      'aria-label',
      isScattered ? 'Arrange the scattered heading letters' : 'Scatter the arranged heading letters'
    );
  };

  skillsTitle.addEventListener('click', toggleSkillsTitle);
  skillsTitle.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      toggleSkillsTitle();
    }
  });
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    entry.target.classList.toggle('letters-visible', entry.isIntersecting);
  });
}, { threshold: 0.18 });

animatedText.forEach((element) => observer.observe(element));

const revealConfigs = [
  { selector: '.scroll-reveal-left', threshold: 0.28, delay: 0 },
  { selector: '.scroll-reveal-right', threshold: 0.5, delay: 120 },
];

revealConfigs.forEach(({ selector, threshold, delay }) => {
  const elements = document.querySelectorAll(selector);
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.style.transitionDelay = `${delay}ms`;
      entry.target.classList.add('is-revealed');
      observerInstance.unobserve(entry.target);
    });
  }, {
    threshold,
    rootMargin: '0px 0px -8% 0px',
  });

  elements.forEach((element) => observer.observe(element));
});

const journeyItems = document.querySelectorAll('.journey-item.scroll-reveal-card');
if (journeyItems.length) {
  journeyItems.forEach((item, index) => {
    item.style.setProperty('--reveal-delay', `${index * 120}ms`);
  });

  const journeyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const itemIndex = Array.from(journeyItems).indexOf(entry.target);
      entry.target.style.setProperty('--reveal-delay', `${itemIndex * 120}ms`);

      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '0px 0px -8% 0px',
  });

  journeyItems.forEach((item) => journeyObserver.observe(item));
}

const skillsSection = document.querySelector('.skills-section');

if (skillsSection) {
  const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle('is-filled', entry.isIntersecting);
    });
  }, { threshold: 0.0 });

  skillsObserver.observe(skillsSection);
}

const projectCount = document.querySelector('.project-count');

if (projectCount) {
  const target = Number(projectCount.dataset.countTo);
  const start = 1;
  // Nine 0.3-second steps take the displayed value from 1 through 10.
  const duration = (target - start) * 300;
  let hasCounted = false;

  const countProjects = () => {
    if (hasCounted) return;
    hasCounted = true;
    const startedAt = performance.now();

    const update = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      projectCount.textContent = String(Math.floor(start + (target - start) * progress));
      if (progress < 1) window.requestAnimationFrame(update);
    };

    window.requestAnimationFrame(update);
  };

  const projectsObserver = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      countProjects();
      observerInstance.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  projectsObserver.observe(projectCount);
}

const linuxToggle = document.querySelector('.stack-card[aria-controls="linux-distro-list"]');
const linuxDistroList = document.getElementById('linux-distro-list');

if (linuxToggle && linuxDistroList) {
  const updateLinuxPopupPosition = () => {
    const deck = linuxToggle.closest('.tech-card-deck');
    if (!deck) return;

    const deckRect = deck.getBoundingClientRect();
    const toggleRect = linuxToggle.getBoundingClientRect();

    linuxDistroList.style.left = `${toggleRect.left - deckRect.left}px`;
    linuxDistroList.style.top = `${toggleRect.bottom - deckRect.top + 10}px`;
  };

  const setLinuxExpanded = (expanded) => {
    linuxToggle.classList.toggle('is-expanded', expanded);
    linuxToggle.setAttribute('aria-expanded', String(expanded));
    linuxDistroList.hidden = !expanded;

    if (expanded) updateLinuxPopupPosition();
  };

  linuxToggle.addEventListener('click', () => {
    const isExpanded = linuxToggle.getAttribute('aria-expanded') === 'true';
    setLinuxExpanded(!isExpanded);
  });

  linuxToggle.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      const isExpanded = linuxToggle.getAttribute('aria-expanded') === 'true';
      setLinuxExpanded(!isExpanded);
    }
  });

  window.addEventListener('resize', () => {
    if (linuxToggle.getAttribute('aria-expanded') === 'true') updateLinuxPopupPosition();
  });

  document.addEventListener('click', (event) => {
    const clickedInside = linuxToggle.contains(event.target) || linuxDistroList.contains(event.target);
    if (!clickedInside && linuxToggle.getAttribute('aria-expanded') === 'true') {
      setLinuxExpanded(false);
    }
  });
}

const profileHello = document.querySelector('.profile-hello');

profileHello?.addEventListener('click', () => {
  profileHello.classList.remove('is-popping');
  void profileHello.offsetWidth;
  profileHello.classList.add('is-popping');
});

const pageLinks = document.querySelectorAll('.details-button, .back-link');

pageLinks.forEach((link) => link.addEventListener('click', (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  document.body.classList.add('page-leaving');
  window.setTimeout(() => {
    window.location.assign(link.href);
  }, 420);
}));

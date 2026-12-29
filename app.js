(() => {
  const root = document.getElementById('reelsbuddy-homepage');
  if (!root) return;

  const menuButton = document.getElementById('rb-menu-button');
  const mobileNav = document.getElementById('rb-mobile-nav');
  const downloadStatus = document.getElementById('rb-download-status');
  const siteConfig = window.REELSBUDDY_SITE_CONFIG || {};
  const downloads = siteConfig.downloads || {};
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const cases = {
    drama: {
      video: './assets/01.mp4',
      orientation: 'portrait',
      title: 'Turn a premise into a serialized story.',
      description: 'Shape the cast, write the beats and build a shot-led story that keeps people moving to the next episode.',
      brief: 'A stranger returns to a coastal town with one letter and no name.',
      specs: ['9:16', '30-90s', 'Character lock']
    },
    brand: {
      video: './assets/02.mp4',
      orientation: 'landscape',
      title: 'Build a campaign around one clear idea.',
      description: 'Turn a brand truth into a polished launch film, with the visual language, pacing and product moments working together.',
      brief: 'Launch a quiet luxury fragrance. Calm, cinematic, no voiceover.',
      specs: ['16:9', '15-60s', 'Brand kit']
    },
    product: {
      video: './assets/03.mp4',
      orientation: 'landscape',
      title: 'Explain the product without the drag.',
      description: 'Connect the interface, the benefit and the proof with screen motion, presenter shots and a voice track that lands.',
      brief: 'Explain our new analytics dashboard in 40 seconds. Keep it practical.',
      specs: ['16:9', '20-60s', 'UI motion']
    },
    data: {
      video: './assets/04.mp4',
      orientation: 'landscape',
      title: 'Make the number mean something.',
      description: 'Turn a dataset into a visual story with a clear setup, a reveal and a takeaway that people can remember.',
      brief: 'Turn these Q3 numbers into a 45-second explainer for LinkedIn.',
      specs: ['16:9', '30-60s', 'Data motion']
    },
    social: {
      video: './assets/05.mp4',
      orientation: 'portrait',
      title: 'One idea, every feed.',
      description: 'Create the hook, the cutdowns and the ratio changes in one project, then keep the strongest frame for every platform.',
      brief: 'Make three paid hooks for the summer sneaker drop.',
      specs: ['9:16', '6-30s', 'Multi-ratio']
    },
    science: {
      video: './assets/06.mp4',
      orientation: 'landscape',
      title: 'Make a complex idea click.',
      description: 'Build a visual explanation with a patient pace, strong metaphors and source notes that stay attached to the story.',
      brief: 'Explain how mRNA vaccines work for a general audience.',
      specs: ['16:9', '60-180s', 'Source notes']
    }
  };

  const workflowStages = {
    direction: {
      title: 'Idea',
      body: 'Bring a line, a link, a reference, a file or a dataset. ReelsBuddy helps turn the first thought into a clear direction.'
    },
    script: {
      title: 'Proposal',
      body: 'Review the generated storyboard together. Confirm the creative approach, script, shot sequence and visual direction before production begins.'
    },
    production: {
      title: 'Production',
      body: 'Generate visuals, motion, voice and captions, then arrange the whole piece on a visual canvas.'
    },
    delivery: {
      title: 'Delivery',
      body: 'Review every scene, brand detail and final cut, then export the approved video in every required format.'
    }
  };

  const panel = document.getElementById('rb-usecase-panel');
  const title = document.getElementById('rb-usecase-title');
  const description = document.getElementById('rb-usecase-description');
  const brief = document.getElementById('rb-usecase-brief');
  const specs = document.getElementById('rb-usecase-specs');
  const formatFrame = document.getElementById('rb-format-frame');
  const formatVideo = document.getElementById('rb-format-video');
  const formatToggle = document.getElementById('rb-format-toggle');
  const formatProgress = document.getElementById('rb-format-progress');
  const formatCurrent = document.getElementById('rb-format-current');
  const formatTotal = document.getElementById('rb-format-total');
  const workflowTitle = document.getElementById('rb-workflow-step-title');
  const workflowBody = document.getElementById('rb-workflow-step-body');
  const workflowDetail = document.getElementById('rb-workflow-detail');
  const useCaseTabs = [...root.querySelectorAll('.rb-usecase-tab')];

  let activeCase = 'drama';
  let activeWorkflowStep = 'direction';
  let isMenuOpen = false;
  let statusTimer = null;

  function formatDuration(seconds) {
    if (!Number.isFinite(seconds)) return '--:--';
    const wholeSeconds = Math.max(0, Math.round(seconds));
    const minutes = Math.floor(wholeSeconds / 60);
    const remainder = String(wholeSeconds % 60).padStart(2, '0');
    return `${String(minutes).padStart(2, '0')}:${remainder}`;
  }

  function formatToggleMarkup(paused) {
    const icon = paused ? 'ps-play' : 'ps-pause';
    return `<svg class="rb-icon" aria-hidden="true" focusable="false"><use href="./assets/brand/playsout-icons-sprite.svg#${icon}"></use></svg>`;
  }

  function updateFormatControls() {
    if (!formatVideo) return;
    const paused = formatVideo.paused;
    const duration = Number.isFinite(formatVideo.duration) ? formatVideo.duration : 0;
    const currentTime = Number.isFinite(formatVideo.currentTime) ? formatVideo.currentTime : 0;

    formatToggle.setAttribute('aria-label', paused ? 'Play video' : 'Pause video');
    const state = paused ? 'paused' : 'playing';
    if (formatToggle.dataset.state !== state) {
      formatToggle.dataset.state = state;
      formatToggle.innerHTML = formatToggleMarkup(paused);
    }
    formatProgress.max = String(duration || 1);
    formatProgress.value = String(currentTime);
    formatProgress.setAttribute('aria-valuetext', formatDuration(currentTime));
    formatCurrent.textContent = formatDuration(currentTime);
    formatTotal.textContent = formatDuration(duration);
  }

  function loadFormatVideo(caseData) {
    if (!formatVideo) return;
    formatFrame.classList.toggle('rb-format-frame--portrait', caseData.orientation === 'portrait');
    if (formatVideo.dataset.video !== caseData.video) {
      formatVideo.pause();
      formatVideo.dataset.video = caseData.video;
      formatVideo.src = caseData.video;
      formatVideo.load();
    }
    formatVideo.muted = true;
    if (reducedMotionQuery.matches) {
      formatVideo.pause();
    } else {
      formatVideo.play().catch(() => {});
    }
    updateFormatControls();
  }

  function setUseCase(key, animate = true) {
    const caseData = cases[key];
    if (!caseData) return;
    activeCase = key;

    const activeTab = root.querySelector(`.rb-usecase-tab[data-usecase="${key}"]`);
    useCaseTabs.forEach((tab) => {
      const isActive = tab === activeTab;
      tab.setAttribute('aria-selected', String(isActive));
      tab.tabIndex = isActive ? 0 : -1;
    });

    panel.setAttribute('aria-labelledby', activeTab.id);
    panel.dataset.case = key;
    title.textContent = caseData.title;
    description.textContent = caseData.description;
    brief.textContent = caseData.brief;
    specs.replaceChildren(...caseData.specs.map((spec) => {
      const item = document.createElement('span');
      item.className = 'rb-spec';
      item.textContent = spec;
      return item;
    }));
    loadFormatVideo(caseData);

    if (animate) {
      panel.classList.remove('rb-fade');
      void panel.offsetWidth;
      panel.classList.add('rb-fade');
    }
  }

  function setWorkflowStep(key, animate = true) {
    const stage = workflowStages[key];
    if (!stage) return;
    activeWorkflowStep = key;

    root.querySelectorAll('.rb-workflow-step').forEach((step) => {
      step.setAttribute('aria-pressed', String(step.dataset.workflowStep === key));
    });
    workflowTitle.textContent = stage.title;
    workflowBody.textContent = stage.body;

    if (animate) {
      workflowDetail.classList.remove('rb-fade');
      void workflowDetail.offsetWidth;
      workflowDetail.classList.add('rb-fade');
    }
  }

  useCaseTabs.forEach((tab, index) => {
    tab.id = `rb-tab-${tab.dataset.usecase}`;
    tab.addEventListener('click', () => setUseCase(tab.dataset.usecase));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + useCaseTabs.length) % useCaseTabs.length;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % useCaseTabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = useCaseTabs.length - 1;
      useCaseTabs[nextIndex].focus();
      setUseCase(useCaseTabs[nextIndex].dataset.usecase);
    });
  });

  if (formatVideo && formatToggle && formatProgress) {
    ['loadedmetadata', 'timeupdate', 'play', 'pause', 'seeked'].forEach((eventName) => {
      formatVideo.addEventListener(eventName, updateFormatControls);
    });

    formatToggle.addEventListener('click', () => {
      if (formatVideo.paused) {
        formatVideo.play().catch(() => {});
      } else {
        formatVideo.pause();
      }
      updateFormatControls();
    });

    formatProgress.addEventListener('input', () => {
      if (!Number.isFinite(formatVideo.duration)) return;
      const seekTime = Number(formatProgress.value);
      formatVideo.currentTime = seekTime;
      formatCurrent.textContent = formatDuration(seekTime);
    });
  }

  root.querySelectorAll('.rb-workflow-step').forEach((step) => {
    step.addEventListener('click', () => setWorkflowStep(step.dataset.workflowStep));
  });

  function menuIconMarkup(open) {
    const icon = open ? 'ps-close' : 'ps-menu';
    return `<svg class="rb-icon" aria-hidden="true" focusable="false"><use href="./assets/brand/playsout-icons-sprite.svg#${icon}"></use></svg>`;
  }

  function updateMenuState() {
    menuButton.setAttribute('aria-expanded', String(isMenuOpen));
    menuButton.setAttribute('aria-label', isMenuOpen ? 'Close menu' : 'Open menu');
    menuButton.innerHTML = menuIconMarkup(isMenuOpen);
  }

  menuButton.addEventListener('click', () => {
    isMenuOpen = mobileNav.classList.toggle('is-open');
    updateMenuState();
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      isMenuOpen = false;
      mobileNav.classList.remove('is-open');
      updateMenuState();
    });
  });

  function showStatus(message) {
    if (!downloadStatus) return;
    downloadStatus.textContent = message;
    downloadStatus.classList.add('is-visible');
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => {
      downloadStatus.classList.remove('is-visible');
    }, 4800);
  }

  const downloadMessages = {
    macAppleSilicon: 'The Apple silicon Mac version is being prepared. Please check back soon.',
    macIntel: 'The Intel Mac version is being prepared. Please check back soon.',
    windows: 'The Windows version is being prepared. Please check back soon.'
  };

  const downloadMenuGroups = [...root.querySelectorAll('[data-download-menu-toggle]')]
    .map((toggle) => ({
      toggle,
      menu: document.getElementById(toggle.getAttribute('aria-controls'))
    }))
    .filter(({ menu }) => menu);

  function setDownloadMenuOpen(group, open) {
    group.toggle.setAttribute('aria-expanded', String(open));
    group.menu.hidden = !open;
  }

  function closeDownloadMenus(except = null) {
    downloadMenuGroups.forEach((group) => {
      if (group !== except) setDownloadMenuOpen(group, false);
    });
  }

  function startDownload(variant) {
    const url = downloads[variant];
    if (url) {
      window.location.assign(url);
      return;
    }
    showStatus(downloadMessages[variant] || 'This download is being prepared.');
  }

  downloadMenuGroups.forEach((group) => {
    group.toggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const open = group.toggle.getAttribute('aria-expanded') !== 'true';
      closeDownloadMenus(group);
      setDownloadMenuOpen(group, open);
    });
    group.menu.addEventListener('click', (event) => event.stopPropagation());
  });

  document.addEventListener('click', () => closeDownloadMenus());
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const openGroup = downloadMenuGroups.find(({ toggle }) => toggle.getAttribute('aria-expanded') === 'true');
    if (!openGroup) return;
    setDownloadMenuOpen(openGroup, false);
    openGroup.toggle.focus();
  });

  root.querySelectorAll('[data-download-variant]').forEach((button) => {
    button.addEventListener('click', () => {
      closeDownloadMenus();
      startDownload(button.dataset.downloadVariant);
    });
  });

  root.querySelectorAll('[data-download-platform]').forEach((button) => {
    button.addEventListener('click', () => startDownload(button.dataset.downloadPlatform));
  });

  root.querySelectorAll('[data-format-link]').forEach((link) => {
    link.addEventListener('click', () => setUseCase(link.dataset.formatLink));
  });

  const navLinks = [...root.querySelectorAll('.rb-nav a[href^="#"]')];
  const observedSections = ['formats', 'studio', 'showcase']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const sectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0];
    if (!visible) return;
    navLinks.forEach((link) => {
      if (link.hash === `#${visible.target.id}`) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }, {
    rootMargin: '-20% 0px -62% 0px',
    threshold: [0.05, 0.2, 0.5]
  });

  observedSections.forEach((section) => sectionObserver.observe(section));

  function syncVideoMotion() {
    if (formatVideo) {
      if (reducedMotionQuery.matches) {
        formatVideo.pause();
      } else {
        formatVideo.play().catch(() => {});
      }
      updateFormatControls();
    }
    root.querySelectorAll('.rb-showcase-video').forEach((video) => {
      if (reducedMotionQuery.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    });
    const heroVideo = root.querySelector('.rb-hero-video');
    if (heroVideo) {
      if (reducedMotionQuery.matches) {
        heroVideo.pause();
      } else {
        heroVideo.play().catch(() => {});
      }
    }
  }

  setUseCase(activeCase, false);
  setWorkflowStep(activeWorkflowStep, false);
  updateMenuState();
  syncVideoMotion();
  reducedMotionQuery.addEventListener?.('change', syncVideoMotion);
})();

(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  let activeCategory = 'ALL';
  let projectModalInstance = null;

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Hero Portrait Config Sync
  function initHeroPortrait() {
    const heroImg = document.getElementById('heroPortraitImg');
    if (heroImg && data.config.heroPortraitUrl) {
      heroImg.src = data.config.heroPortraitUrl;
    }
  }

  // Render About Passions
  function renderPassions() {
    const container = document.getElementById('passionsGrid');
    if (!container) return;

    container.innerHTML = data.passions
      .map(
        (item, index) => `
      <div class="col-sm-6 reveal" data-reveal>
        <div class="passion-card h-100 d-flex align-items-start gap-3">
          <div class="icon-box">
            <i data-lucide="${escapeHtml(item.icon)}" class="icon-sm"></i>
          </div>
          <div>
            <div class="font-mono small text-muted-studio" style="font-size: 0.65rem; letter-spacing: 0.2em;">
              0${index + 1}
            </div>
            <p class="small fw-medium text-white mb-0 mt-1">${escapeHtml(item.text)}</p>
          </div>
        </div>
      </div>`
      )
      .join('');
  }

  // Render Skills Cards
  function renderSkills() {
    const container = document.getElementById('skillsGrid');
    if (!container) return;

    container.innerHTML = data.skills
      .map(
        (group) => `
      <div class="col-lg-4 reveal" data-reveal>
        <div class="glass-card h-100 d-flex flex-column justify-content-between">
          <div>
            <div class="d-flex align-items-center justify-content-between">
              <div class="icon-box">
                <i data-lucide="${escapeHtml(group.icon)}"></i>
              </div>
              <span class="font-mono small text-muted-studio" style="font-size: 0.7rem; letter-spacing: 0.16em;">
                ${escapeHtml(group.number)} / DISCIPLINE
              </span>
            </div>

            <h3 class="font-display h4 fw-bold text-white mt-4 mb-2">${escapeHtml(group.title)}</h3>
            <p class="text-muted-studio small mb-4">${escapeHtml(group.subtitle)}</p>

            <div class="d-flex flex-column gap-2">
              ${group.items
                .map(
                  (skill) => `
                <div class="skill-list-item">
                  <i data-lucide="sparkles" class="icon-xs text-crimson flex-shrink-0"></i>
                  <span>${escapeHtml(skill)}</span>
                </div>`
                )
                .join('')}
            </div>
          </div>

          <div class="border-top border-white-10 mt-4 pt-3 text-uppercase font-mono text-muted-studio" style="font-size: 0.65rem; letter-spacing: 0.2em;">
            Active Craft &amp; Continuous Development
          </div>
        </div>
      </div>`
      )
      .join('');
  }

  // Bespoke Studio Artwork Markup (for projects without custom JPG yet)
  function getProjectArtworkHtml(project) {
    if (project.imageUrl) {
      return `<img src="${escapeHtml(project.imageUrl)}" alt="${escapeHtml(project.title)}" loading="lazy" />`;
    }

    switch (project.artworkVariant) {
      case 'ronaldo':
        return `
          <div class="art-stage art-ronaldo px-4 px-sm-5 justify-content-between">
            <div>
              <span class="badge-outline-crimson mb-2">STORYTELLING CUT</span>
              <div class="font-brand fw-bold text-white mt-2" style="font-size: clamp(2.8rem, 6vw, 4.2rem); line-height: 1;">
                CR<span class="text-crimson">7</span>
              </div>
              <p class="font-mono text-muted-studio small mb-0 mt-1" style="letter-spacing: 0.24em;">
                CRIMSON STADIUM TRIBUTE
              </p>
            </div>
            <div class="font-brand fw-bold d-none d-sm-block" style="font-size: 7rem; color: rgba(255,255,255,0.06); line-height: 1;">
              07
            </div>
          </div>`;

      case 'spiderman':
        return `
          <div class="art-stage art-spiderman px-4 px-sm-5 justify-content-between align-items-end pb-4">
            <svg viewBox="0 0 400 225" class="position-absolute inset-0 w-100 h-100 opacity-25" fill="none">
              <circle cx="290" cy="90" r="38" stroke="#E11D2E" stroke-width="1" />
              <circle cx="290" cy="90" r="76" stroke="#ffffff" stroke-opacity="0.3" stroke-width="0.8" />
              <circle cx="290" cy="90" r="120" stroke="#ffffff" stroke-opacity="0.2" stroke-width="0.8" />
              <line x1="170" y1="0" x2="400" y2="190" stroke="#E11D2E" stroke-opacity="0.45" />
            </svg>
            <div class="position-relative z-2">
              <span class="badge-outline-crimson mb-2">VFX COMPOSITE</span>
              <div class="font-brand fw-bold text-white mt-2" style="font-size: clamp(1.9rem, 4vw, 3rem); line-height: 1;">
                MIDNIGHT<span class="d-block text-crimson">PROTOCOL.</span>
              </div>
            </div>
            <span class="position-relative z-2 font-mono small text-zinc-light d-none d-sm-inline-block px-3 py-1 rounded border border-white-10 bg-black bg-opacity-50" style="font-size: 0.65rem;">
              3D CAMERA + RAIN PARTICLES
            </span>
          </div>`;

      case 'zero-brand':
        return `
          <div class="art-stage art-zero flex-column text-center px-4">
            <div class="d-flex align-items-center justify-content-center rounded-4 border border-white-10 bg-black bg-opacity-75 mb-3" style="width: 72px; height: 72px; box-shadow: 0 0 40px rgba(225,29,46,0.35);">
              <svg viewBox="0 0 40 40" width="36" height="36" fill="none">
                <path d="M9 11H31L9 29H31" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
                <circle cx="31" cy="11" r="2.6" fill="#E11D2E" />
              </svg>
            </div>
            <div class="font-brand fw-bold text-white fs-2" style="letter-spacing: 0.22em;">
              ZERO<span class="text-crimson">.</span>
            </div>
            <div class="font-mono text-muted-studio mt-1" style="font-size: 0.65rem; letter-spacing: 0.3em;">
              CREATE &bull; EXPERIMENT &bull; EVOLVE
            </div>
          </div>`;

      case 'poster':
        return `
          <div class="art-stage art-poster gap-3 px-4">
            <div class="rounded-3 border border-white-10 p-3 shadow-lg" style="width: 110px; height: 155px; transform: rotate(-6deg); background: linear-gradient(180deg, rgba(225,29,46,0.8) 0%, #050507 100%);">
              <div class="bg-white bg-opacity-75 rounded mb-4" style="width: 28px; height: 6px;"></div>
              <div class="font-brand fw-bold text-white lh-1 mt-4">DARK<br />TYPE.</div>
            </div>
            <div class="rounded-3 border border-white-10 p-3 shadow-lg" style="width: 126px; height: 172px; transform: rotate(3deg); background: #121218;">
              <div class="d-flex justify-content-between align-items-center mb-4">
                <span class="kicker-dot"></span>
                <span class="font-mono text-muted-studio" style="font-size: 0.6rem;">01/26</span>
              </div>
              <div class="font-display fw-bold text-white fs-5 lh-1 mt-4">
                POSTER<span class="d-block text-crimson">SUITE</span>
              </div>
            </div>
          </div>`;

      case 'reels':
        return `
          <div class="art-stage art-reels gap-4 px-4">
            <div class="rounded-4 border border-white-10 bg-black p-3 d-flex flex-column justify-content-between" style="width: 105px; height: 165px; box-shadow: 0 0 36px rgba(225,29,46,0.22);">
              <div class="d-flex justify-content-between font-mono text-muted-studio" style="font-size: 0.6rem;">
                <span>9:16</span>
                <span class="text-crimson">REC</span>
              </div>
              <div class="font-brand fw-bold text-white lh-1">BEAT<span class="d-block text-crimson">SYNC</span></div>
              <div class="bg-white bg-opacity-10 rounded-pill overflow-hidden" style="height: 4px;">
                <div style="width: 68%; height: 100%; background: #E11D2E;"></div>
              </div>
            </div>
            <div>
              <div class="text-uppercase fw-semibold small text-crimson" style="letter-spacing: 0.2em; font-size: 0.7rem;">
                HIGH RETENTION
              </div>
              <div class="font-display fw-bold text-white fs-3 mt-1">REELS &amp; SHORTS</div>
              <div class="font-mono text-muted-studio small mt-1" style="font-size: 0.68rem; letter-spacing: 0.2em;">
                WHIP PANS &bull; KINETIC TYPE
              </div>
            </div>
          </div>`;

      default:
        return `
          <div class="art-stage bg-charcoal">
            <span class="font-display fw-semibold text-white">${escapeHtml(project.title)}</span>
          </div>`;
    }
  }

  // Render Filter Pills
  function renderFilters() {
    const container = document.getElementById('projectFilters');
    if (!container) return;

    container.innerHTML = data.categories
      .map((cat) => {
        const isActive = cat === activeCategory;
        return `
        <button
          type="button"
          class="filter-pill ${isActive ? 'active' : ''}"
          data-category="${escapeHtml(cat)}"
          role="tab"
          aria-selected="${isActive}"
        >
          ${escapeHtml(cat)}
        </button>`;
      })
      .join('');

    container.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-category') || 'ALL';
        renderFilters();
        renderProjects();
      });
    });
  }

  // Render Project Cards
  function renderProjects() {
    const container = document.getElementById('projectsGrid');
    if (!container) return;

    const list =
      activeCategory === 'ALL'
        ? data.projects
        : data.projects.filter((p) => p.category === activeCategory);

    container.innerHTML = list
      .map(
        (project) => `
      <div class="col-lg-6">
        <article class="project-card h-100 d-flex flex-column" data-project-id="${escapeHtml(project.id)}">
          <div class="project-media-wrap">
            <div class="project-media-inner">
              ${getProjectArtworkHtml(project)}
            </div>
            <div class="project-badge-bar">
              <span class="cat-badge">${escapeHtml(project.category)}</span>
              ${project.featured ? '<span class="featured-badge">Featured</span>' : ''}
            </div>
            <span class="preview-hint d-inline-flex align-items-center gap-1">
              <i data-lucide="expand" class="icon-xs text-crimson"></i>
              Full Preview
            </span>
          </div>

          <div class="p-4 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mt-auto">
            <div>
              <h3 class="font-display h4 fw-bold text-white mb-1">${escapeHtml(project.title)}</h3>
              <p class="text-muted-studio small mb-0">${escapeHtml(project.shortDescription)}</p>
            </div>
            <button type="button" class="view-work-btn align-self-start align-self-sm-center">
              <span class="pill-circle pill-circle-light" style="width: 20px; height: 20px;">
                <i data-lucide="arrow-right" class="icon-xs"></i>
              </span>
              View Work
            </button>
          </div>
        </article>
      </div>`
      )
      .join('');

    container.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-project-id');
        const project = data.projects.find((p) => p.id === id);
        if (project) openProjectModal(project);
      });
    });

    refreshIcons();
  }

  // Open Bootstrap 5 Modal Preview
  function openProjectModal(project) {
    const modalEl = document.getElementById('projectModal');
    if (!modalEl || !window.bootstrap) return;

    document.getElementById('modalCategory').textContent = project.category;
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalDescription').textContent = project.fullDescription;
    document.getElementById('modalAspect').innerHTML = `<i data-lucide="film" class="icon-xs text-crimson"></i> ${escapeHtml(project.aspectLabel)}`;

    const stage = document.getElementById('modalMediaStage');
    if (project.videoUrl) {
      stage.innerHTML = `<video src="${escapeHtml(project.videoUrl)}" controls autoplay playsinline></video>`;
    } else {
      stage.innerHTML = getProjectArtworkHtml(project);
    }

    document.getElementById('modalTools').innerHTML = project.tools
      .map((t) => `<span class="tool-chip">${escapeHtml(t)}</span>`)
      .join('');

    refreshIcons();

    if (!projectModalInstance) {
      projectModalInstance = new window.bootstrap.Modal(modalEl);
      modalEl.addEventListener('hidden.bs.modal', () => {
        const video = stage.querySelector('video');
        if (video) {
          video.pause();
          video.src = '';
        }
      });
    }
    projectModalInstance.show();
  }

  // Render Timeline
  function renderJourney() {
    const container = document.getElementById('journeyList');
    if (!container) return;

    container.innerHTML = data.journey
      .map(
        (step) => `
      <div class="timeline-item reveal" data-reveal>
        <div class="timeline-node" aria-hidden="true"></div>
        <div class="glass-card p-4">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="font-mono small fw-bold text-crimson" style="letter-spacing: 0.16em;">
              CHAPTER ${escapeHtml(step.phase)}
            </span>
            <span class="font-mono text-muted-studio d-none d-sm-inline" style="font-size: 0.65rem; letter-spacing: 0.2em;">
              TIMELINE MARKER
            </span>
          </div>
          <h3 class="font-display h5 fw-bold text-white mb-2">${escapeHtml(step.title)}</h3>
          <p class="text-muted-studio small mb-0 lh-base">${escapeHtml(step.description)}</p>
        </div>
      </div>`
      )
      .join('');
  }

  // Render Beyond Editing Grid
  function renderBeyond() {
    const container = document.getElementById('beyondGrid');
    if (!container) return;

    container.innerHTML = data.beyond
      .map(
        (item) => `
      <div class="col-md-6 col-lg-4 reveal" data-reveal>
        <div class="glass-card h-100">
          <div class="d-flex align-items-center justify-content-between mb-4">
            <span class="cat-badge">${escapeHtml(item.tag)}</span>
            <div class="icon-box">
              <i data-lucide="${escapeHtml(item.icon)}" class="icon-sm"></i>
            </div>
          </div>
          <h3 class="font-display h5 fw-bold text-white mb-2">${escapeHtml(item.title)}</h3>
          <p class="text-muted-studio small mb-0 lh-base">${escapeHtml(item.description)}</p>
        </div>
      </div>`
      )
      .join('');
  }

  // Render Social Links
  function renderSocialLinks() {
    const container = document.getElementById('socialLinksGrid');
    if (!container) return;

    container.innerHTML = data.config.contactLinks
      .map(
        (item) => `
      <a href="${escapeHtml(item.href)}" target="_blank" rel="noreferrer" class="social-link-card">
        <div class="d-flex align-items-center gap-3">
          <div class="icon-box">
            <i data-lucide="${escapeHtml(item.icon)}" class="icon-sm"></i>
          </div>
          <div>
            <div class="text-uppercase font-mono text-muted-studio" style="font-size: 0.65rem; letter-spacing: 0.18em;">
              ${escapeHtml(item.label)}
            </div>
            <div class="small fw-medium text-white mt-1">${escapeHtml(item.handle)}</div>
          </div>
        </div>
        <i data-lucide="arrow-up-right" class="icon-sm text-muted-studio"></i>
      </a>`
      )
      .join('');
  }

  // Scroll Reveal Observer
  function initScrollReveal() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
  }

  // Navbar Scroll & Auto-Collapse
  function initNavbar() {
    const navbar = document.getElementById('mainNavbar');
    const navCollapse = document.getElementById('navbarNav');

    const updateScroll = () => {
      if (!navbar) return;
      navbar.classList.toggle('scrolled', window.scrollY > 36);
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    if (navCollapse && window.bootstrap) {
      navCollapse.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          if (navCollapse.classList.contains('show')) {
            const instance = window.bootstrap.Collapse.getOrCreateInstance(navCollapse);
            instance.hide();
          }
        });
      });
    }
  }

  // Desktop Cursor Spotlight
  function initCursorSpotlight() {
    const spotlight = document.getElementById('cursorSpotlight');
    if (!spotlight) return;

    window.addEventListener(
      'mousemove',
      (e) => {
        spotlight.style.background = `radial-gradient(420px circle at ${e.clientX}px ${e.clientY}px, rgba(225, 29, 46, 0.085), transparent 70%)`;
      },
      { passive: true }
    );

    document.addEventListener('mouseleave', () => {
      spotlight.style.background = 'none';
    });
  }

  // Contact Form Handler
  function initContactForm() {
    const form = document.getElementById('contactForm');
    const successBox = document.getElementById('contactSuccess');
    const resetBtn = document.getElementById('resetContactBtn');
    if (!form || !successBox) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }
      form.classList.add('d-none');
      successBox.classList.remove('d-none');
      form.reset();
      form.classList.remove('was-validated');
    });

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        successBox.classList.add('d-none');
        form.classList.remove('d-none');
      });
    }
  }

  // View All Button
  function initViewAllButton() {
    const btn = document.getElementById('viewAllProjectsBtn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      activeCategory = 'ALL';
      renderFilters();
      renderProjects();
    });
  }

  // Boot Application
  document.addEventListener('DOMContentLoaded', () => {
    initHeroPortrait();
    renderPassions();
    renderSkills();
    renderFilters();
    renderProjects();
    renderJourney();
    renderBeyond();
    renderSocialLinks();
    initNavbar();
    initCursorSpotlight();
    initContactForm();
    initViewAllButton();
    initScrollReveal();
    refreshIcons();
  });
})();


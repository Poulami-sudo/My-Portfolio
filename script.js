/* ==========================================================================
   POULAMI NANDI — INTERACTIVE PORTFOLIO CONTROLLER
   4 Existing Projects + Reserved Slot + Add Project / Add Link From UI
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
            // 1. Scroll Progress Bar & Parallax Orbs
            const progressBar = document.getElementById('scroll-progress');
            const parallaxOrbs = document.querySelectorAll('[data-parallax]');

            const onScroll = () => {
                const scrollTop = window.scrollY;
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
                if (progressBar) progressBar.style.width = `${pct}%`;

                parallaxOrbs.forEach((orb) => {
                    const speed = parseFloat(orb.dataset.parallax || '0.1');
                    orb.style.transform = `translate3d(0, ${scrollTop * speed}px, 0)`;
                });
            };

            window.addEventListener('scroll', onScroll, { passive: true });
            onScroll();

            // 2. Intersection Observer for Reveal & Side-Sliding Project Boxes
            function observeAnimatedElements() {
                const animatedEls = document.querySelectorAll('.reveal-up, .slide-left, .slide-right');
                if ('IntersectionObserver' in window) {
                    const observer = new IntersectionObserver(
                        (entries) => {
                            entries.forEach((entry) => {
                                if (entry.isIntersecting) {
                                    entry.target.classList.add('in-view');
                                    observer.unobserve(entry.target);
                                }
                            });
                        }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
                    );
                    animatedEls.forEach((el) => observer.observe(el));
                } else {
                    animatedEls.forEach((el) => el.classList.add('in-view'));
                }

                setTimeout(() => {
                    animatedEls.forEach((el) => el.classList.add('in-view'));
                }, 1200);
            }

            observeAnimatedElements();

            // 3. Mobile Drawer Toggle
            const mobileMenuBtn = document.getElementById('mobileMenuBtn');
            const mobileDrawer = document.getElementById('mobileDrawer');

            if (mobileMenuBtn && mobileDrawer) {
                mobileMenuBtn.addEventListener('click', () => {
                    mobileDrawer.classList.toggle('open');
                });
                mobileDrawer.querySelectorAll('a').forEach((link) => {
                    link.addEventListener('click', () => mobileDrawer.classList.remove('open'));
                });
            }

            // 4. Category Filter
            const filterBtns = document.querySelectorAll('.filter-btn');

            function applyFilter(filter) {
                const boxes = document.querySelectorAll('.project-box');
                boxes.forEach((box) => {
                    const cats = (box.dataset.cat || '').split(' ');
                    if (filter === 'all' || cats.includes(filter)) {
                        box.classList.remove('hidden-by-filter');
                        requestAnimationFrame(() => box.classList.add('in-view'));
                    } else {
                        box.classList.add('hidden-by-filter');
                    }
                });
            }

            filterBtns.forEach((btn) => {
                btn.addEventListener('click', () => {
                    filterBtns.forEach((b) => b.classList.remove('active'));
                    btn.classList.add('active');
                    applyFilter(btn.dataset.filter);
                });
            });

            // 5. Case Study Data for the 4 Existing Portfolio Projects
            const CASE_STUDIES = {
                fintrack: {
                    tag: 'UI/UX · MOBILE APP',
                    title: 'FinTrack',
                    lead: 'Finance application focused on intuitive financial tracking and user-centered mobile experiences.',
                    challenge: 'Presenting balance, spending, and financial tracking in a clean, easy-to-scan mobile interface.',
                    solution: 'Structured wireframes and interactive prototypes in Figma with clear visual hierarchy.',
                    bullets: [
                        'UX research, user flows, wireframes, and interactive Figma prototype.',
                        'Intuitive financial tracking layout designed for mobile screens.'
                    ],
                    tags: ['Figma', 'UX Research', 'Wireframing', 'Prototyping'],
                    url: '[https://www.figma.com/design/yhaH2H2ckQ18cQ6bzgQW9L/FinTrack-%25E2%2580%2594-Finance-App-UI-UX----Cab-Booking-App--Home-page-?node-id=0-1&p=f&t=YMNK4fNO66O0Jf4F-0](https://www.figma.com/design/yhaH2H2ckQ18cQ6bzgQW9L/FinTrack-%25E2%2580%2594-Finance-App-UI-UX----Cab-Booking-App--Home-page-?node-id=0-1&p=f&t=YMNK4fNO66O0Jf4F-0)'
                },
                mimos: {
                    tag: 'WEB DEVELOPMENT',
                    title: "Mimo's Bite",
                    lead: 'A bakery website designed and developed with a clean visual experience.',
                    challenge: 'Creating an inviting, responsive bakery web layout with clear presentation.',
                    solution: 'Built a clean frontend web experience using HTML, CSS, and JavaScript.',
                    bullets: [
                        'Responsive bakery website published on GitHub Pages.',
                        'Clean typography, visual cards, and mobile-friendly layout.'
                    ],
                    tags: ['HTML', 'CSS', 'JavaScript'],
                    url: '[https://poulami-sudo.github.io/Mimo-s-Bite/](https://poulami-sudo.github.io/Mimo-s-Bite/)'
                },
                dronetv: {
                    tag: 'WEB DESIGN · FRONTEND',
                    title: 'DroneTV',
                    lead: 'Technology-focused website combining interface design with frontend development.',
                    challenge: 'Structuring technical verticals and service sections cleanly across viewports.',
                    solution: 'Designed in Figma and implemented with responsive HTML, CSS, and JavaScript.',
                    bullets: [
                        'End-to-end interface design in Figma paired with frontend implementation.',
                        'Deployed live via GitHub Pages.'
                    ],
                    tags: ['Figma', 'HTML', 'CSS', 'JavaScript'],
                    url: '[https://poulami-sudo.github.io/Dronetv-website/](https://poulami-sudo.github.io/Dronetv-website/)'
                },
                luxea: {
                    tag: 'BRANDING · VISUAL DESIGN',
                    title: 'Luxéa Botanicals',
                    lead: 'Product campaign exploring branding, visual communication and creative direction.',
                    challenge: 'Communicating brand identity and product appeal through cohesive visual direction.',
                    solution: 'Created campaign visuals and branding layouts using Canva.',
                    bullets: [
                        'Visual identity and product campaign presentation.',
                        'Cohesive color, typography, and composition choices.'
                    ],
                    tags: ['Canva', 'Branding', 'Visual Design'],
                    url: '[https://canva.link/q3468ts18txj2tn](https://canva.link/q3468ts18txj2tn)'
                }
            };

            const csModal = document.getElementById('caseStudyModal');
            const closeCsModal = document.getElementById('closeCsModal');

            function bindCaseStudyButtons() {
                document.querySelectorAll('[data-open-modal]').forEach((btn) => {
                    if (btn.dataset.csBound) return;
                    btn.dataset.csBound = 'true';
                    btn.addEventListener('click', () => {
                        const id = btn.dataset.openModal;
                        const data = CASE_STUDIES[id];
                        if (!data || !csModal) return;

                        document.getElementById('csModalTag').textContent = data.tag;
                        document.getElementById('csModalTitle').textContent = data.title;
                        document.getElementById('csModalLead').textContent = data.lead;
                        document.getElementById('csModalChallenge').textContent = data.challenge;
                        document.getElementById('csModalSolution').textContent = data.solution;
                        document.getElementById('csModalBullets').innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join('');
                        document.getElementById('csModalTags').innerHTML = data.tags.map((t) => `<span>${t}</span>`).join('');
                        document.getElementById('csModalLiveBtn').href = data.url;

                        csModal.classList.add('open');
                        csModal.setAttribute('aria-hidden', 'false');
                    });
                });
            }

            bindCaseStudyButtons();

            if (closeCsModal && csModal) {
                closeCsModal.addEventListener('click', () => {
                    csModal.classList.remove('open');
                    csModal.setAttribute('aria-hidden', 'true');
                });
                csModal.addEventListener('click', (e) => {
                    if (e.target === csModal) {
                        csModal.classList.remove('open');
                        csModal.setAttribute('aria-hidden', 'true');
                    }
                });
            }

            // 6. Dynamic "Add Project / Add Link" System (Saved in localStorage)
            const STORAGE_KEY = 'poulami_added_projects_v1';
            const SLOT_LINK_KEY = 'poulami_reserved_slot_link_v1';
            const projectsGrid = document.getElementById('projectsGrid');
            const reservedSlotBox = document.getElementById('reservedSlotBox');

            function escapeHtml(str) {
                return String(str || '')
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;')
                    .replace(/"/g, '&quot;');
            }

            function renderAddedProjectCard(proj, idx) {
                const slideClass = idx % 2 === 0 ? 'slide-left' : 'slide-right';
                const tagsArray = (proj.tags || ['Portfolio'])
                    .map((t) => t.trim())
                    .filter(Boolean);
                const domainText = proj.domain || (proj.category === 'ux' ? 'UI/UX · Design' : 'Web Development');
                const cleanHost = proj.url.replace(/^https?:\/\//, '');
                const customId = `custom-${proj.id}`;

                CASE_STUDIES[customId] = {
                    tag: domainText.toUpperCase(),
                    title: proj.title,
                    lead: proj.description || 'Added directly via the portfolio project manager.',
                    challenge: 'Showcasing this project clearly within the portfolio.',
                    solution: 'Linked directly from the portfolio UI without modifying source files.',
                    bullets: [
                        `Live URL: ${proj.url}`,
                        `Category: ${proj.category === 'ux' ? 'UI/UX & Brand' : 'Web'}`
                    ],
                    tags: tagsArray.length ? tagsArray : ['Project'],
                    url: proj.url
                };

                const article = document.createElement('article');
                article.className = `project-box dynamic-project-card ${slideClass} in-view`;
                article.dataset.cat = proj.category || 'web';
                article.innerHTML = `
      <div class="project-preview preview-custom">
        <div class="preview-top-bar">
          <span class="preview-pill">ADDED PROJECT</span>
          <button type="button" class="preview-year" data-delete-proj="${proj.id}" title="Remove project">✕</button>
        </div>
        <div class="preview-mockup">
          <div class="mockup-header">
            <span class="dot red"></span><span class="dot amber"></span><span class="dot green"></span>
            <span class="mockup-url">${escapeHtml(cleanHost)}</span>
          </div>
          <div class="mockup-body">
            <div class="mockup-badge">${escapeHtml(domainText)}</div>
            <div class="mockup-title">${escapeHtml(proj.title)}</div>
          </div>
        </div>
      </div>
      <div class="project-content">
        <div class="project-meta-row">
          <span class="project-domain">${escapeHtml(domainText)}</span>
          <a href="${escapeHtml(proj.url)}" target="_blank" rel="noopener noreferrer" class="project-ext-link">
            Open Link ↗
          </a>
        </div>
        <h3 class="project-name">${escapeHtml(proj.title)}</h3>
        <p class="project-summary">${escapeHtml(proj.description || 'Custom project added to portfolio.')}</p>
        <div class="project-tags">
          ${(tagsArray.length ? tagsArray : ['Project']).map((t) => `<span>${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="project-actions">
          <button type="button" class="btn-case-study" data-open-modal="${customId}">Read Case Study →</button>
        </div>
      </div>
    `;

    article.querySelector('[data-delete-proj]')?.addEventListener('click', () => {
      const list = getSavedProjects().filter((item) => item.id !== proj.id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      renderAllDynamicProjects();
      showToast('Project removed');
    });

    return article;
  }

  function getSavedProjects() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function renderAllDynamicProjects() {
    document.querySelectorAll('.dynamic-project-card').forEach((el) => el.remove());
    const saved = getSavedProjects();
    saved.forEach((proj, idx) => {
      const card = renderAddedProjectCard(proj, idx);
      if (projectsGrid && reservedSlotBox) {
        projectsGrid.insertBefore(card, reservedSlotBox);
      } else if (projectsGrid) {
        projectsGrid.appendChild(card);
      }
    });
    bindCaseStudyButtons();
    const activeFilterBtn = document.querySelector('.filter-btn.active');
    if (activeFilterBtn) applyFilter(activeFilterBtn.dataset.filter);
  }

  // Restore slot link info if saved
  function syncSlotLinkUI() {
    const slotUrlText = document.getElementById('reservedSlotUrlText');
    const slotTitle = document.getElementById('reservedSlotTitle');
    try {
      const savedSlot = JSON.parse(localStorage.getItem(SLOT_LINK_KEY) || 'null');
      if (savedSlot && savedSlot.url && slotUrlText) {
        slotUrlText.innerHTML = `<a href="${escapeHtml(savedSlot.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(savedSlot.url)} ↗</a>`;
        if (savedSlot.name && slotTitle) slotTitle.textContent = savedSlot.name;
      }
    } catch {}
  }

  renderAllDynamicProjects();
  syncSlotLinkUI();

  // Add Project Modal Controls
  const addProjectModal = document.getElementById('addProjectModal');
  const openAddProjectModalBtn = document.getElementById('openAddProjectModalBtn');
  const slotAddProjectBtn = document.getElementById('slotAddProjectBtn');
  const closeAddProjModal = document.getElementById('closeAddProjModal');
  const cancelAddProjBtn = document.getElementById('cancelAddProjBtn');
  const addProjectForm = document.getElementById('addProjectForm');

  const showAddProjModal = () => {
    if (addProjectModal) {
      addProjectModal.classList.add('open');
      addProjectModal.setAttribute('aria-hidden', 'false');
    }
  };
  const hideAddProjModal = () => {
    if (addProjectModal) {
      addProjectModal.classList.remove('open');
      addProjectModal.setAttribute('aria-hidden', 'true');
    }
  };

  if (openAddProjectModalBtn) openAddProjectModalBtn.addEventListener('click', showAddProjModal);
  if (slotAddProjectBtn) slotAddProjectBtn.addEventListener('click', showAddProjModal);
  if (closeAddProjModal) closeAddProjModal.addEventListener('click', hideAddProjModal);
  if (cancelAddProjBtn) cancelAddProjBtn.addEventListener('click', hideAddProjModal);
  if (addProjectModal) {
    addProjectModal.addEventListener('click', (e) => {
      if (e.target === addProjectModal) hideAddProjModal();
    });
  }

  if (addProjectForm) {
    addProjectForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('projTitleInput').value.trim();
      const category = document.getElementById('projCategorySelect').value;
      const domain = document.getElementById('projDomainLabel').value.trim();
      const url = document.getElementById('projUrlInput').value.trim();
      const tags = document.getElementById('projTagsInput').value.split(',');
      const description = document.getElementById('projDescInput').value.trim();

      if (!title || !url) return;

      const list = getSavedProjects();
      list.push({
        id: String(Date.now()),
        title,
        category,
        domain,
        url,
        tags,
        description
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      renderAllDynamicProjects();
      addProjectForm.reset();
      hideAddProjModal();
      showToast('Project added to portfolio!');
    });
  }

  // Quick Add Link Modal Controls
  const quickLinkModal = document.getElementById('quickLinkModal');
  const slotAddLinkBtn = document.getElementById('slotAddLinkBtn');
  const closeQuickLinkModal = document.getElementById('closeQuickLinkModal');
  const cancelQuickLinkBtn = document.getElementById('cancelQuickLinkBtn');
  const quickLinkForm = document.getElementById('quickLinkForm');

  const showQuickLink = () => {
    if (quickLinkModal) {
      quickLinkModal.classList.add('open');
      quickLinkModal.setAttribute('aria-hidden', 'false');
    }
  };
  const hideQuickLink = () => {
    if (quickLinkModal) {
      quickLinkModal.classList.remove('open');
      quickLinkModal.setAttribute('aria-hidden', 'true');
    }
  };

  if (slotAddLinkBtn) slotAddLinkBtn.addEventListener('click', showQuickLink);
  if (closeQuickLinkModal) closeQuickLinkModal.addEventListener('click', hideQuickLink);
  if (cancelQuickLinkBtn) cancelQuickLinkBtn.addEventListener('click', hideQuickLink);
  if (quickLinkModal) {
    quickLinkModal.addEventListener('click', (e) => {
      if (e.target === quickLinkModal) hideQuickLink();
    });
  }

  if (quickLinkForm) {
    quickLinkForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('quickLinkName').value.trim();
      const url = document.getElementById('quickLinkUrl').value.trim();
      if (!name || !url) return;

      localStorage.setItem(SLOT_LINK_KEY, JSON.stringify({ name, url }));
      syncSlotLinkUI();
      quickLinkForm.reset();
      hideQuickLink();
      showToast('Link saved to slot!');
    });
  }

  // 7. Printable CV Modal
  const cvModal = document.getElementById('cvModal');
  const closeCvModal = document.getElementById('closeCvModal');
  ['openCvBtnHeader', 'openCvBtnMobile', 'openCvBtnHero', 'openCvBtnContact'].forEach((id) => {
    const el = document.getElementById(id);
    if (el && cvModal) {
      el.addEventListener('click', () => {
        if (mobileDrawer) mobileDrawer.classList.remove('open');
        cvModal.classList.add('open');
        cvModal.setAttribute('aria-hidden', 'false');
      });
    }
  });

  if (closeCvModal && cvModal) {
    closeCvModal.addEventListener('click', () => {
      cvModal.classList.remove('open');
      cvModal.setAttribute('aria-hidden', 'true');
    });
    cvModal.addEventListener('click', (e) => {
      if (e.target === cvModal) {
        cvModal.classList.remove('open');
        cvModal.setAttribute('aria-hidden', 'true');
      }
    });
  }

  // 8. Copy-to-Clipboard Contact Cards & Toast
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2500);
  }

  document.querySelectorAll('[data-copy]').forEach((card) => {
    card.addEventListener('click', () => {
      const text = card.dataset.copy;
      if (!text) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(`Copied: ${text}`));
      } else {
        showToast(text);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      [csModal, addProjectModal, quickLinkModal, cvModal].forEach((m) => {
        if (m && m.classList.contains('open')) {
          m.classList.remove('open');
          m.setAttribute('aria-hidden', 'true');
        }
      });
    }
  });
});
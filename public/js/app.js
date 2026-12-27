// ==========================================================================
// Olive Nursery and Primary School - Atapara Client Application Controller
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initVisualSettings();
  initMobileMenu();
  initAboutTabs();
  initAcademicsTabs();
  initNewsEventsTabs();
  initHeroSlider();
  initContent();
  initGallery();
  initCalendarFilter();
  initModals();
  initUserAuthModal();
  initContactForm();
  initPWA();
  initPWAInstall();
  if (window.initFeeCalculator) {
    window.initFeeCalculator();
  }

  // Refresh page button
  const refreshBtn = document.getElementById('btn-refresh');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      refreshBtn.classList.remove('spinning');
      void refreshBtn.offsetWidth;
      refreshBtn.classList.add('spinning');
      setTimeout(() => {
        window.location.reload();
      }, 350);
    });
  }

});

// Theme Management (Light / Dark)
function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const storedTheme = localStorage.getItem('olive_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = storedTheme || (prefersDark ? 'dark' : 'light');

  document.documentElement.setAttribute('data-theme', initialTheme);
  updateThemeIcon(initialTheme);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('olive_theme', nextTheme);
      updateThemeIcon(nextTheme);
    });
  }
}

function updateThemeIcon(theme) {
  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;
  const isDark = theme === 'dark';
  if (isDark) {
    toggleBtn.innerHTML = '<svg class="theme-icon-sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
    toggleBtn.setAttribute('aria-label', 'Switch to light mode');
    toggleBtn.setAttribute('title', 'Switch to light mode');
  } else {
    toggleBtn.innerHTML = '<svg class="theme-icon-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
    toggleBtn.setAttribute('aria-label', 'Switch to dark mode');
    toggleBtn.setAttribute('title', 'Switch to dark mode');
  }
}

// Mobile Menu Navigation & Drawer
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const nav = document.getElementById('main-nav');
  const backdrop = document.getElementById('mobile-nav-backdrop');
  const closeBtn = document.getElementById('mobile-menu-close');
  const mobileLoginBtn = document.getElementById('btn-login-mobile');
  if (!menuBtn || !nav) return;

  function openMenu() {
    nav.classList.add('open');
    menuBtn.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
    if (backdrop) backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    nav.classList.remove('open');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    if (backdrop) backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = nav.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      closeMenu();
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeMenu);
  }

  // Close nav on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu();
    }
  });

  // Accordion submenu toggles in mobile drawer
  nav.querySelectorAll('.nav-submenu-toggle').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const group = btn.closest('.nav-group');
      if (!group) return;
      const isOpen = group.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // Handle mobile drawer links (parent links toggle accordion on mobile; sublinks/leaf links navigate & close)
  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      if (link.classList.contains('nav-link-parent') && window.innerWidth <= 1180) {
        e.preventDefault();
        const group = link.closest('.nav-group');
        if (group) {
          const isOpen = group.classList.toggle('open');
          const toggleBtn = group.querySelector('.nav-submenu-toggle');
          if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(isOpen));
        }
        return;
      }
      closeMenu();
    });
  });

  const drawerTopLoginBtn = document.getElementById('btn-login-drawer-top');
  [mobileLoginBtn, drawerTopLoginBtn].forEach(btn => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      closeMenu();
      const loginModal = document.getElementById('user-auth-modal');
      if (loginModal) {
        loginModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  nav.querySelectorAll('[data-open-admission]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeMenu();
    });
  });
}

// Hero Slider
function initHeroSlider() {
  const slides = document.querySelectorAll('.slide');
  const dotsContainer = document.getElementById('slider-dots');
  const prevBtn = document.getElementById('slider-prev');
  const nextBtn = document.getElementById('slider-next');
  if (!slides.length) return;

  let currentIdx = 0;
  let timer = null;
  const slideCount = slides.length;

  // Build dots
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Slide ${idx + 1}`);
      dot.addEventListener('click', () => {
        goToSlide(idx);
        restartTimer();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function goToSlide(idx) {
    currentIdx = (idx + slideCount) % slideCount;
    slides.forEach((s, i) => s.classList.toggle('active', i === currentIdx));
    if (dotsContainer) {
      dotsContainer.querySelectorAll('.slider-dot').forEach((d, i) => {
        d.classList.toggle('active', i === currentIdx);
      });
    }
  }

  function nextSlide() {
    goToSlide(currentIdx + 1);
  }

  function prevSlide() {
    goToSlide(currentIdx - 1);
  }

  function startTimer() {
    timer = setInterval(nextSlide, 7500);
  }

  function restartTimer() {
    clearInterval(timer);
    startTimer();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); restartTimer(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); restartTimer(); });

  const heroSection = document.getElementById('hero-slider');
  if (heroSection) {
    heroSection.addEventListener('mouseenter', () => clearInterval(timer));
    heroSection.addEventListener('mouseleave', startTimer);

    // Touch swipe support
    let touchStartX = 0;
    heroSection.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    heroSection.addEventListener('touchend', e => {
      const touchEndX = e.changedTouches[0].screenX;
      if (touchStartX - touchEndX > 50) {
        nextSlide();
        restartTimer();
      } else if (touchEndX - touchStartX > 50) {
        prevSlide();
        restartTimer();
      }
    }, { passive: true });
  }

  startTimer();
}

// About Section Sub-Tabs & Anthem Controller
function initAboutTabs() {
  const buttons = document.querySelectorAll('.about-tab-btn');
  const panels = document.querySelectorAll('.about-tab-panel');
  if (!buttons.length) return;

  function activateTab(tabId) {
    buttons.forEach(btn => {
      const isActive = btn.dataset.tabTarget === tabId;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive);
    });
    panels.forEach(panel => {
      panel.classList.toggle('active', panel.id === tabId);
    });
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      activateTab(btn.dataset.tabTarget);
    });
  });

  const listenBtn = document.getElementById('btn-listen-anthem');
  if (listenBtn) {
    listenBtn.addEventListener('click', () => {
      activateTab('about-anthem');
      const target = document.getElementById('about');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Handle URL hash routing (e.g. #anthem, #values, #contact)
  function handleHash() {
    const hash = window.location.hash;
    if (hash === '#anthem') {
      activateTab('about-anthem');
      const target = document.getElementById('about');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    } else if (hash === '#values') {
      activateTab('about-values');
      const target = document.getElementById('about');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    } else if (hash === '#contact') {
      activateTab('about-contact');
      const target = document.getElementById('about');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    } else if (hash === '#about') {
      activateTab('about-story');
    }
  }

  document.querySelectorAll('a[href="#anthem"], a[href="#values"], a[href="#contact"], a[href="#about"]').forEach(link => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      if (href === '#anthem') activateTab('about-anthem');
      else if (href === '#values') activateTab('about-values');
      else if (href === '#contact') activateTab('about-contact');
      else if (href === '#about') activateTab('about-story');
    });
  });

  window.addEventListener('hashchange', handleHash);
  if (['#anthem', '#values', '#contact'].includes(window.location.hash)) {
    handleHash();
  }
}

// Academics Tabs & Hiding Fees/Requirements Tab Controller
function initAcademicsTabs() {
  const buttons = document.querySelectorAll('[data-acad-target]');
  const panels = document.querySelectorAll('.acad-tab-panel');
  const feesToggleBtn = document.getElementById('tab-btn-fees-toggle');
  const feesPanel = document.getElementById('pay-fees');
  const hideFeesBtn = document.getElementById('btn-hide-fees');

  function activateAcadTab(panelId) {
    buttons.forEach(btn => {
      const isActive = btn.dataset.acadTarget === panelId;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive);
    });
    panels.forEach(panel => {
      panel.classList.toggle('active', panel.id === panelId);
    });
  }

  function setFeesVisible(show) {
    if (!feesPanel || !feesToggleBtn) return;
    feesPanel.hidden = !show;
    feesToggleBtn.setAttribute('aria-expanded', String(show));
    feesToggleBtn.classList.toggle('is-open', show);
    const chevron = feesToggleBtn.querySelector('.hiding-tab-chevron');
    if (chevron) chevron.textContent = show ? '▲' : '▾';
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      activateAcadTab(btn.dataset.acadTarget);
    });
  });

  if (feesToggleBtn && feesPanel) {
    feesToggleBtn.addEventListener('click', () => {
      const willShow = feesPanel.hidden;
      setFeesVisible(willShow);
      if (willShow) {
        feesPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  if (hideFeesBtn && feesPanel) {
    hideFeesBtn.addEventListener('click', () => {
      setFeesVisible(false);
      const acadSec = document.getElementById('academics');
      if (acadSec) acadSec.scrollIntoView({ behavior: 'smooth' });
    });
  }

  function handleAcadHash() {
    const hash = window.location.hash;
    if (hash === '#admissions') {
      activateAcadTab('acad-admissions');
      const acadSec = document.getElementById('academics');
      if (acadSec) acadSec.scrollIntoView({ behavior: 'smooth' });
    } else if (hash === '#pay-fees' || hash === '#fees' || hash === '#payments') {
      setFeesVisible(true);
      if (feesPanel) feesPanel.scrollIntoView({ behavior: 'smooth' });
    } else if (hash === '#academics') {
      activateAcadTab('acad-curriculum');
    }
  }

  document.querySelectorAll('a[href="#admissions"], a[href="#pay-fees"], a[href="#fees"], a[href="#payments"], a[href="#academics"]').forEach(link => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      if (href === '#admissions') activateAcadTab('acad-admissions');
      else if (href === '#pay-fees' || href === '#fees' || href === '#payments') setFeesVisible(true);
      else if (href === '#academics') activateAcadTab('acad-curriculum');
    });
  });

  window.addEventListener('hashchange', handleAcadHash);
  if (['#admissions', '#pay-fees', '#fees', '#payments'].includes(window.location.hash)) {
    handleAcadHash();
  }
}

// Kampala Parents-Style News & Events Tabs Controller
function initNewsEventsTabs() {
  const buttons = document.querySelectorAll('[data-ne-target]');
  const panels = document.querySelectorAll('.ne-tab-panel');
  if (!buttons.length) return;

  function activateNewsEventsTab(panelId) {
    buttons.forEach(btn => {
      const isActive = btn.dataset.neTarget === panelId;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive);
    });
    panels.forEach(panel => {
      panel.classList.toggle('active', panel.id === panelId);
    });
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      activateNewsEventsTab(btn.dataset.neTarget);
    });
  });

  function handleNewsEventsHash() {
    const hash = window.location.hash;
    if (hash === '#calendar') {
      activateNewsEventsTab('panel-upcoming-events');
      const sec = document.getElementById('news-events');
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    } else if (hash === '#news' || hash === '#news-events') {
      activateNewsEventsTab('panel-current-news');
    }
  }

  document.querySelectorAll('a[href="#calendar"], a[href="#news"], a[href="#news-events"]').forEach(link => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      if (href === '#calendar') {
        activateNewsEventsTab('panel-upcoming-events');
      } else {
        activateNewsEventsTab('panel-current-news');
      }
    });
  });

  window.addEventListener('hashchange', handleNewsEventsHash);
  if (window.location.hash === '#calendar') {
    handleNewsEventsHash();
  }
}

// Load dynamic content from Backend API
async function initContent() {
  try {
    const res = await fetch('/api/content/all');
    if (!res.ok) throw new Error('Network response error');
    const data = await res.json();

    // 2. Ticker notices
    const trackEl = document.getElementById('ticker-track');
    if (trackEl && data.notices && data.notices.length) {
      const items = data.notices.map(n => `<span class="ticker-item">${escapeHtml(n.text)}</span>`).join('');
      // Duplicate for smooth infinite loop
      trackEl.innerHTML = items + items;
    }

    // 3. Events List
    const eventsList = document.getElementById('events-container');
    if (eventsList && data.events) {
      renderEvents(data.events);
    }

    // 4. News Articles
    const newsContainer = document.getElementById('news-container');
    if (newsContainer && data.news) {
      renderNews(data.news);
    }

    // 5. Staff Directory
    const staffContainer = document.getElementById('staff-container');
    if (staffContainer && data.staff) {
      renderStaff(data.staff);
    }

  } catch (err) {
    console.warn('Using embedded fallbacks for site content:', err);
  }
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[m]);
}

function renderEvents(events) {
  const container = document.getElementById('events-container');
  if (!container) return;
  const cats = {
    term: { name: 'Term Dates', class: 'tag-term' },
    parents: { name: 'Parents Meeting', class: 'tag-parents' },
    exams: { name: 'Examinations', class: 'tag-exams' },
    sports: { name: 'Sports & Co-Curricular', class: 'tag-sports' }
  };

  container.innerHTML = events.map(ev => {
    const meta = cats[ev.c] || { name: ev.c, class: 'tag-term' };
    return `
      <li class="event-item" data-category="${escapeHtml(ev.c)}">
        <div class="event-date">📅 ${escapeHtml(ev.d)}</div>
        <div class="event-info">
          <h4>${escapeHtml(ev.t)}</h4>
          <p>${escapeHtml(ev.p)}</p>
        </div>
        <span class="event-tag ${meta.class}">${meta.name}</span>
      </li>
    `;
  }).join('');
}

function renderNews(newsItems) {
  const container = document.getElementById('news-container');
  if (!container) return;
  container.innerHTML = newsItems.map(item => `
    <article class="news-card">
      <div class="news-img" style="background-image: url('${item.img ? `/images/hero/${item.img}.webp` : '/images/hero/hero-campus-entrance.webp'}')"></div>
      <div class="news-body">
        <span class="news-date">📰 ${escapeHtml(item.d)}</span>
        <h3>${escapeHtml(item.t)}</h3>
        <p>${escapeHtml(item.excerpt || item.p)}</p>
      </div>
    </article>
  `).join('');
}

function renderStaff(staffList) {
  const container = document.getElementById('staff-container');
  if (!container) return;
  // Filter for leadership & teaching staff (plus any staff member with a portrait photo)
  const displayStaff = staffList.filter(s => s.cat !== 'support' || s.img);
  container.innerHTML = displayStaff.map(s => {
    const imgSrc = s.img ? `/images/staff/${s.img}.webp?v=21` : `/images/logo/crest.webp`;
    return `
      <div class="staff-card">
        <img src="${imgSrc}" alt="${escapeHtml(s.n)}" class="staff-avatar" loading="lazy">
        <h3>${escapeHtml(s.n)}</h3>
        <div class="staff-role">${escapeHtml(s.r)}</div>
      </div>
    `;
  }).join('');
}

// Calendar Filter Chips
function initCalendarFilter() {
  const chips = document.querySelectorAll('.filter-chips .chip');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const cat = chip.dataset.category;
      const items = document.querySelectorAll('.events-list .event-item');
      items.forEach(it => {
        if (cat === 'all' || it.dataset.category === cat) {
          it.hidden = false;
        } else {
          it.hidden = true;
        }
      });
    });
  });
}

// Gallery & Lightbox
let galleryItems = [];
let currentLightboxIdx = 0;

let galleryShowAll = false;
let currentGalleryList = [];

async function initGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  try {
    const res = await fetch('/api/content/gallery?limit=40');
    galleryItems = await res.json();
    currentGalleryList = galleryItems;
    renderGallery(currentGalleryList);
  } catch (err) {
    console.error('Gallery loading failed:', err);
  }

  const moreBtn = document.getElementById('btn-gallery-more');
  if (moreBtn) {
    moreBtn.addEventListener('click', () => {
      galleryShowAll = true;
      renderGallery(currentGalleryList);
    });
  }

  // Gallery category tabs
  const tabs = document.querySelectorAll('.gallery-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.category;
      galleryShowAll = false;
      currentGalleryList = cat === 'all' ? galleryItems : galleryItems.filter(item => item.category === cat);
      renderGallery(currentGalleryList);
    });
  });
}

function renderGallery(items) {
  const grid = document.getElementById('gallery-grid');
  const moreWrap = document.getElementById('gallery-more-wrap');
  const moreBtn = document.getElementById('btn-gallery-more');
  if (!grid) return;

  const limit = galleryShowAll ? items.length : 6;
  const visibleItems = items.slice(0, limit);

  if (moreWrap && moreBtn) {
    if (items.length > limit) {
      moreWrap.hidden = false;
      moreBtn.textContent = `Show More Photos (${items.length - limit} more) ▾`;
    } else {
      moreWrap.hidden = true;
    }
  }

  grid.innerHTML = visibleItems.map((item, idx) => `
    <div class="gallery-item" data-idx="${idx}" tabindex="0" role="button" aria-label="View photo ${idx + 1}">
      <picture>
        <source srcset="${item.thumb}" type="image/webp">
        <img src="${item.thumbJpg || item.thumb}" alt="Olive Nursery and Primary School - Atapara" loading="lazy" decoding="async">
      </picture>
    </div>
  `).join('');

  grid.querySelectorAll('.gallery-item').forEach(el => {
    el.addEventListener('click', () => {
      const idx = parseInt(el.dataset.idx, 10);
      openLightbox(items, idx);
    });
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const idx = parseInt(el.dataset.idx, 10);
        openLightbox(items, idx);
      }
    });
  });
}

function openLightbox(list, idx) {
  const modal = document.getElementById('lightbox-modal');
  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  if (!modal || !img || !list[idx]) return;

  currentLightboxIdx = idx;
  const item = list[idx];
  img.src = item.large;
  if (caption) caption.textContent = ''; // Removed caption per instruction
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');
  if (prevBtn) prevBtn.onclick = () => openLightbox(list, (currentLightboxIdx - 1 + list.length) % list.length);
  if (nextBtn) nextBtn.onclick = () => openLightbox(list, (currentLightboxIdx + 1) % list.length);
}

function closeLightbox() {
  const modal = document.getElementById('lightbox-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// Modals: Application & Remittances
function initModals() {
  // Lightbox close
  const lbClose = document.getElementById('lightbox-close');
  if (lbClose) lbClose.onclick = closeLightbox;
  const lbModal = document.getElementById('lightbox-modal');
  if (lbModal) {
    lbModal.addEventListener('click', e => {
      if (e.target === lbModal) closeLightbox();
    });
  }

  // Keyboard navigation
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeApplicationModal();
      closeAdmissionDateNoticeModal();
      closePaymentModal();
      const authModal = document.getElementById('user-auth-modal');
      if (authModal) authModal.classList.remove('active');
    }
  });

  // Admission application modal with date lock
  // Online applications open now; official admission starts 11th January 2027 and ends 14th February 2027
  const openAppBtns = document.querySelectorAll('[data-open-admission]');
  openAppBtns.forEach(b => b.addEventListener('click', handleAdmissionClick));
  const closeAppBtn = document.getElementById('admission-modal-close');
  if (closeAppBtn) closeAppBtn.onclick = closeApplicationModal;

  const dateNoticeClose = document.getElementById('admission-date-modal-close');
  if (dateNoticeClose) dateNoticeClose.onclick = closeAdmissionDateNoticeModal;
  const dateNoticeOk = document.getElementById('admission-date-modal-ok');
  if (dateNoticeOk) dateNoticeOk.onclick = closeAdmissionDateNoticeModal;
  const dateModal = document.getElementById('admission-date-modal');
  if (dateModal) {
    dateModal.addEventListener('click', e => { if (e.target === dateModal) closeAdmissionDateNoticeModal(); });
  }

  const appForm = document.getElementById('online-admission-form');
  if (appForm) {
    appForm.addEventListener('submit', handleApplicationSubmit);
  }

  // Payment remittance modal
  const openPayBtns = document.querySelectorAll('[data-open-payment]');
  openPayBtns.forEach(b => b.addEventListener('click', () => window.openPaymentModal()));
  const closePayBtn = document.getElementById('payment-modal-close');
  if (closePayBtn) closePayBtn.onclick = closePaymentModal;

  const payForm = document.getElementById('remittance-payment-form');
  if (payForm) {
    payForm.addEventListener('submit', handlePaymentSubmit);
  }
}

function handleAdmissionClick(e) {
  if (e) e.preventDefault();
  // Online applications are open now; official admission starts 11th January 2027
  const flyerModal = document.getElementById('welcome-flyer-modal');
  if (flyerModal) flyerModal.classList.remove('active');
  openApplicationModal();
}

function openAdmissionDateNoticeModal() {
  const modal = document.getElementById('admission-date-modal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeAdmissionDateNoticeModal() {
  const modal = document.getElementById('admission-date-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function openApplicationModal() {
  const modal = document.getElementById('admission-modal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeApplicationModal() {
  const modal = document.getElementById('admission-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

async function handleApplicationSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const alertEl = document.getElementById('admission-form-alert');

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting Application...';
  }

  try {
    const formData = new FormData(form);
    const res = await fetch('/api/admissions/apply', {
      method: 'POST',
      body: formData
    });
    const result = await res.json();

    if (!res.ok) {
      throw new Error(result.error || 'Failed to submit application');
    }

    if (alertEl) {
      alertEl.innerHTML = `
        <div style="background:#e8f5e9; border:1px solid #81c784; color:#2e7d32; padding:16px; border-radius:6px; margin-bottom:16px;">
          <h4 style="margin:0 0 6px;">✅ Application Submitted Successfully!</h4>
          <p style="margin:0;">Reference Number: <b>${result.appNumber}</b></p>
          <p style="margin:4px 0 0; font-size:0.9rem;">Thank you, ${escapeHtml(result.details.guardianName)}. We have received your application and the Head Teacher will contact you shortly.</p>
        </div>
      `;
    }
    form.reset();
  } catch (err) {
    if (alertEl) {
      alertEl.innerHTML = `
        <div style="background:#ffebee; border:1px solid #e57373; color:#c62828; padding:14px; border-radius:6px; margin-bottom:16px;">
          <b>Error:</b> ${escapeHtml(err.message)}
        </div>
      `;
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Official Application ➔';
    }
  }
}

// Payment Modal
window.openPaymentModal = function(defaults = {}) {
  const modal = document.getElementById('payment-modal');
  if (!modal) return;

  if (defaults.className) {
    const classInput = document.getElementById('pay-class');
    if (classInput) {
      for (const opt of classInput.options) {
        if (opt.value === defaults.className || opt.text.includes(defaults.className)) {
          classInput.value = opt.value;
          break;
        }
      }
    }
  }
  if (defaults.feeCategory) {
    const catInput = document.getElementById('pay-category');
    if (catInput) {
      for (const opt of catInput.options) {
        if (opt.value === defaults.feeCategory || opt.text.includes(defaults.feeCategory)) {
          catInput.value = opt.value;
          break;
        }
      }
    }
  }
  if (defaults.amount) {
    const amtInput = document.getElementById('pay-amount');
    if (amtInput) amtInput.value = defaults.amount;
  }

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

function closePaymentModal() {
  const modal = document.getElementById('payment-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

async function handlePaymentSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const submitBtn = form.querySelector('button[type="submit"]');
  const alertEl = document.getElementById('payment-form-alert');

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Processing Payment�';
  }

  try {
    const payload = {
      student_name: document.getElementById('pay-student').value,
      class_name: document.getElementById('pay-class').value,
      fee_category: document.getElementById('pay-category').value,
      amount_ugx: document.getElementById('pay-amount').value,
      payment_method: document.getElementById('pay-method').value,
      phone_number: document.getElementById('pay-phone').value,
      payer_name: document.getElementById('pay-payer').value
    };

    const res = await fetch('/api/transactions/initiate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await res.json();

    if (!res.ok) throw new Error(result.error || 'Payment processing failed');

    if (alertEl) {
      alertEl.innerHTML = `
        <div style="background:#e8f5e9; border:1px solid #81c784; color:#2e7d32; padding:18px; border-radius:6px; margin-bottom:16px;">
          <h4 style="margin:0 0 6px;">? Payment Completed Successfully!</h4>
          <p style="margin:0;">Receipt Number: <b>${result.receiptNumber}</b></p>
          <p style="margin:0;">Transaction Reference: <b>${result.txnRef}</b></p>
          <p style="margin:12px 0 0;">
            <a href="/api/transactions/receipt/${result.receiptNumber}" target="_blank" class="btn btn-primary btn-sm">📄 View &amp; Print Official School Receipt</a>
          </p>
        </div>
      `;
    }
    form.reset();
  } catch (err) {
    if (alertEl) {
      alertEl.innerHTML = `
        <div style="background:#ffebee; border:1px solid #e57373; color:#c62828; padding:14px; border-radius:6px; margin-bottom:16px;">
          <b>Transaction Error:</b> ${escapeHtml(err.message)}
        </div>
      `;
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Complete Payment & Get Receipt ?';
    }
  }
}

// Contact Form with Automated Departmental Routing
function initContactForm() {
  const form = document.getElementById('contact-routing-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const alertEl = document.getElementById('contact-form-alert');

    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Sending message�';
    }

    try {
      const payload = {
        name: document.getElementById('contact-name').value,
        phone: document.getElementById('contact-phone').value,
        email: document.getElementById('contact-email').value,
        department: document.getElementById('contact-dept').value,
        message: document.getElementById('contact-message').value
      };

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send enquiry');

      if (alertEl) {
        alertEl.innerHTML = `
          <div style="background:#e8f5e9; border:1px solid #81c784; color:#2e7d32; padding:16px; border-radius:6px; margin-top:16px;">
            <h4 style="margin:0 0 6px;">? Message Sent Successfully!</h4>
            <p style="margin:0;">Ticket Number: <b>${data.ticketNumber}</b></p>
            <p style="margin:4px 0 0; font-size:0.92rem;">${escapeHtml(data.message)}</p>
          </div>
        `;
      }
      form.reset();
    } catch (err) {
      if (alertEl) {
        alertEl.innerHTML = `
          <div style="background:#ffebee; border:1px solid #e57373; color:#c62828; padding:14px; border-radius:6px; margin-top:16px;">
            <b>Error:</b> ${escapeHtml(err.message)}
          </div>
        `;
      }
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Send Message';
      }
    }
  });
}

// Register PWA Service Worker
function initPWA() {
  if ('serviceWorker' in navigator) {
    let refreshing = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).then(reg => {
        reg.update().catch(() => {});
      }).catch(err => {
        console.warn('Service Worker registration skipped:', err);
      });
    });
  }
}

// Parent & Normal User Account Authentication Controller
function initUserAuthModal() {
  const loginBtn = document.getElementById('btn-login');
  const footerLoginBtn = document.getElementById('btn-login-footer');
  const modal = document.getElementById('user-auth-modal');
  const closeBtn = document.getElementById('user-auth-close');
  const tabLogin = document.getElementById('auth-tab-login');
  const tabRegister = document.getElementById('auth-tab-register');
  const tabForgot = document.getElementById('auth-tab-forgot');
  const linkForgot = document.getElementById('link-goto-forgot');

  const formLogin = document.getElementById('parent-login-form');
  const formRegister = document.getElementById('parent-register-form');
  const flowForgot = document.getElementById('parent-forgot-flow');
  const alertEl = document.getElementById('user-auth-alert');

  if (!modal) return;

  function openModal() {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    showTab('login');
  }

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
    if (alertEl) alertEl.innerHTML = '';
  }

  if (loginBtn) {
    loginBtn.onclick = openModal;
    loginBtn.addEventListener('touchend', (e) => { e.preventDefault(); openModal(); }, { passive: false });
  }
  if (footerLoginBtn) {
    footerLoginBtn.onclick = openModal;
    footerLoginBtn.addEventListener('touchend', (e) => { e.preventDefault(); openModal(); }, { passive: false });
  }
  if (closeBtn) closeBtn.onclick = closeModal;
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  function showTab(tab) {
    if (alertEl) alertEl.innerHTML = '';
    [tabLogin, tabRegister, tabForgot].forEach(t => {
      if (t) {
        t.classList.remove('active');
        t.style.borderBottom = '';
      }
    });

    if (formLogin) formLogin.style.display = 'none';
    if (formRegister) formRegister.style.display = 'none';
    if (flowForgot) flowForgot.style.display = 'none';

    if (tab === 'login') {
      if (tabLogin) { tabLogin.classList.add('active'); tabLogin.style.borderBottom = ''; }
      if (formLogin) formLogin.style.display = 'block';
    } else if (tab === 'register') {
      if (tabRegister) { tabRegister.classList.add('active'); tabRegister.style.borderBottom = ''; }
      if (formRegister) formRegister.style.display = 'block';
    } else if (tab === 'forgot') {
      if (tabForgot) { tabForgot.classList.add('active'); tabForgot.style.borderBottom = ''; }
      if (flowForgot) flowForgot.style.display = 'block';
      const s1 = document.getElementById('forgot-step-1');
      const s2 = document.getElementById('forgot-step-2');
      if (s1) s1.style.display = 'block';
      if (s2) s2.style.display = 'none';
    }
  }

  if (tabLogin) tabLogin.onclick = () => showTab('login');
  if (tabRegister) tabRegister.onclick = () => showTab('register');
  if (tabForgot) tabForgot.onclick = () => showTab('forgot');
  if (linkForgot) linkForgot.onclick = () => showTab('forgot');

  // Handle Login
  if (formLogin) {
    formLogin.onsubmit = async (e) => {
      e.preventDefault();
      const id = document.getElementById('plogin-id').value;
      const password = document.getElementById('plogin-password').value;
      const btn = formLogin.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;

      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier: id, password })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Login failed');

        // Role-based routing: staff go to CMS, parents/students stay on main site
        const staffRoles = ['Administrator','Admissions Officer','Accounts Officer','Content Editor','Teacher','Welfare Officer','Support Staff'];
        const isStaff = staffRoles.includes(data.user.role);

        localStorage.setItem('olive_parent_token', data.token);
        localStorage.setItem('olive_parent_user', JSON.stringify(data.user));
        if (isStaff) {
          localStorage.setItem('olive_staff_token', data.token);
          localStorage.setItem('olive_staff_user', JSON.stringify(data.user));
        }

        if (alertEl) {
          alertEl.innerHTML = `<div style="background:#e8f5e9; border:1px solid #81c784; color:#2e7d32; padding:12px; border-radius:6px; margin-bottom:14px;">? Welcome, <b>${escapeHtml(data.user.name)}</b>! Login successful.</div>`;
        }
        const firstName = data.user.name.split(' ')[0];
        if (isStaff) { setTimeout(() => { window.location.href = '/admin'; }, 900); } else { if (loginBtn) loginBtn.textContent = '👤 ' + firstName; if (footerLoginBtn) footerLoginBtn.textContent = '👤 ' + firstName; setTimeout(closeModal, 1200); }
        // redirect/close handled above
      } catch (err) {
        if (alertEl) {
          alertEl.innerHTML = `<div style="background:#fee2e2; border:1px solid #f87171; color:#b91c1c; padding:12px; border-radius:6px; margin-bottom:14px;">${escapeHtml(err.message)}</div>`;
        }
      } finally {
        if (btn) btn.disabled = false;
      }
    };
  }

  // Handle Register
  if (formRegister) {
    formRegister.onsubmit = async (e) => {
      e.preventDefault();
      const full_name = document.getElementById('preg-name').value;
      const phone = document.getElementById('preg-phone').value;
      const email = document.getElementById('preg-email').value;
      const password = document.getElementById('preg-pass').value;
      const btn = formRegister.querySelector('button[type="submit"]');
      if (btn) btn.disabled = true;

      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ full_name, phone, email, password })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Registration failed');

        // Role-based routing: staff go to CMS, parents/students stay on main site
        const staffRoles = ['Administrator','Admissions Officer','Accounts Officer','Content Editor','Teacher','Welfare Officer','Support Staff'];
        const isStaff = staffRoles.includes(data.user.role);

        localStorage.setItem('olive_parent_token', data.token);
        localStorage.setItem('olive_parent_user', JSON.stringify(data.user));
        if (isStaff) {
          localStorage.setItem('olive_staff_token', data.token);
          localStorage.setItem('olive_staff_user', JSON.stringify(data.user));
        }

        if (alertEl) {
          alertEl.innerHTML = `<div style="background:#e8f5e9; border:1px solid #81c784; color:#2e7d32; padding:12px; border-radius:6px; margin-bottom:14px;">✅ Account created! Welcome, <b>${escapeHtml(data.user.name)}</b>.</div>`;
        }
        if (loginBtn) loginBtn.textContent = '👤 ' + data.user.name.split(' ')[0];
        if (footerLoginBtn) footerLoginBtn.textContent = '👤 ' + data.user.name.split(' ')[0];
        setTimeout(closeModal, 1400);
      } catch (err) {
        if (alertEl) {
          alertEl.innerHTML = `<div style="background:#fee2e2; border:1px solid #f87171; color:#b91c1c; padding:12px; border-radius:6px; margin-bottom:14px;">${escapeHtml(err.message)}</div>`;
        }
      } finally {
        if (btn) btn.disabled = false;
      }
    };
  }

  // Handle Forgot Password - Step 1: Request Code
  let currentForgotIdentifier = '';
  const reqCodeBtn = document.getElementById('btn-request-code');
  if (reqCodeBtn) {
    reqCodeBtn.onclick = async () => {
      const id = document.getElementById('pforgot-id').value;
      if (!id) {
        if (alertEl) alertEl.innerHTML = `<div style="background:#fee2e2; color:#b91c1c; padding:10px; border-radius:6px;">Please enter your registered phone or email</div>`;
        return;
      }
      reqCodeBtn.disabled = true;
      try {
        const res = await fetch('/api/auth/forgot-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier: id })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to generate recovery code');

        currentForgotIdentifier = data.identifier;
        document.getElementById('forgot-step-1').style.display = 'none';
        const step2 = document.getElementById('forgot-step-2');
        step2.style.display = 'block';

        const codeBanner = document.getElementById('forgot-code-banner');
        if (codeBanner) {
          codeBanner.innerHTML = `
            🔑 <b>Your 6-Digit Recovery Code:</b> <code style="font-size:1.35rem; font-weight:800; letter-spacing:4px; background:#fff; padding:3px 10px; border-radius:4px; color:#0369a1;">${data.code}</code><br>
            <span style="font-size:0.85rem; color:#0c4a6e; margin-top:4px; display:inline-block;">Enter this 6-digit code below along with your new password to restore your account.</span>
          `;
        }
        const codeInput = document.getElementById('preset-code');
        if (codeInput) codeInput.value = data.code;
      } catch (err) {
        if (alertEl) {
          alertEl.innerHTML = `<div style="background:#fee2e2; border:1px solid #f87171; color:#b91c1c; padding:12px; border-radius:6px;">${escapeHtml(err.message)}</div>`;
        }
      } finally {
        reqCodeBtn.disabled = false;
      }
    };
  }

  // Handle Forgot Password - Step 2: Reset Password
  const submitResetBtn = document.getElementById('btn-submit-reset');
  if (submitResetBtn) {
    submitResetBtn.onclick = async () => {
      const code = document.getElementById('preset-code').value;
      const newPassword = document.getElementById('preset-newpass').value;
      if (!code || !newPassword) {
        if (alertEl) alertEl.innerHTML = `<div style="background:#fee2e2; color:#b91c1c; padding:10px; border-radius:6px;">Please enter the 6-digit code and a new password</div>`;
        return;
      }
      submitResetBtn.disabled = true;
      try {
        const res = await fetch('/api/auth/reset-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier: currentForgotIdentifier, code, newPassword })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Reset failed');

        if (alertEl) {
          alertEl.innerHTML = `<div style="background:#e8f5e9; border:1px solid #81c784; color:#2e7d32; padding:12px; border-radius:6px; margin-bottom:14px;">? ${escapeHtml(data.message)}</div>`;
        }
        setTimeout(() => {
          showTab('login');
          const loginInput = document.getElementById('plogin-id');
          if (loginInput) loginInput.value = currentForgotIdentifier;
        }, 1500);
      } catch (err) {
        if (alertEl) {
          alertEl.innerHTML = `<div style="background:#fee2e2; border:1px solid #f87171; color:#b91c1c; padding:12px; border-radius:6px;">${escapeHtml(err.message)}</div>`;
        }
      } finally {
        submitResetBtn.disabled = false;
      }
    };
  }

  // Check if user is already logged in
  const storedUser = localStorage.getItem('olive_parent_user');
  if (storedUser && parentLoginBtn) {
    try {
      const u = JSON.parse(storedUser);
      if (u && u.name && loginBtn) { loginBtn.textContent = '👤 ' + u.name.split(' ')[0]; }
    } catch (e) {}
  }
}

// Jeroma-Style Visual & Tab Settings (Hidden under Settings button)
function initVisualSettings() {
  const toggleBtn = document.getElementById('btn-settings-toggle');
  const drawerToggleBtn = document.getElementById('btn-drawer-settings-toggle');
  const closeBtn = document.getElementById('btn-settings-close');
  const dropdown = document.getElementById('settings-dropdown');
  const largeBtn = document.getElementById('btn-text-large');
  const contrastBtn = document.getElementById('btn-high-contrast');

  const aboutTabsBar = document.getElementById('about-tabs-bar');
  const aboutToggleBtn = document.getElementById('btn-toggle-about-tabs');
  const settingAboutBtn = document.getElementById('btn-setting-hide-about-tabs');

  const acadTabsBar = document.getElementById('academics-tabs-bar');
  const acadToggleBtn = document.getElementById('btn-toggle-acad-tabs');
  const settingAcadBtn = document.getElementById('btn-setting-hide-acad-tabs');

  function setSettingsOpen(open) {
    if (!dropdown) return;
    dropdown.hidden = !open;
    dropdown.style.display = open ? 'block' : 'none';
    dropdown.classList.toggle('open', open);
    if (toggleBtn) toggleBtn.setAttribute('aria-expanded', String(open));
    if (drawerToggleBtn) drawerToggleBtn.setAttribute('aria-expanded', String(open));
  }

  if (toggleBtn && dropdown) {
    toggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = !dropdown.hidden && dropdown.style.display !== 'none';
      setSettingsOpen(!isOpen);
    });
  }

  if (drawerToggleBtn && dropdown) {
    drawerToggleBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      // Close mobile drawer so settings panel is cleanly visible
      const nav = document.getElementById('main-nav');
      const menuBtn = document.getElementById('mobile-menu-toggle');
      const backdrop = document.getElementById('mobile-nav-backdrop');
      if (nav) nav.classList.remove('open');
      if (menuBtn) { menuBtn.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
      if (backdrop) backdrop.classList.remove('active');
      document.body.style.overflow = '';
      setSettingsOpen(true);
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setSettingsOpen(false);
    });
  }

  document.addEventListener('click', (e) => {
    if (
      dropdown &&
      !dropdown.hidden &&
      !dropdown.contains(e.target) &&
      !(toggleBtn && toggleBtn.contains(e.target)) &&
      !(drawerToggleBtn && drawerToggleBtn.contains(e.target))
    ) {
      setSettingsOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dropdown && !dropdown.hidden) {
      setSettingsOpen(false);
    }
  });

  // Large Text Toggle
  if (localStorage.getItem('olive_text_size') === 'large') {
    document.documentElement.setAttribute('data-text-size', 'large');
    if (largeBtn) {
      largeBtn.classList.add('active');
      largeBtn.setAttribute('aria-pressed', 'true');
    }
  }

  if (largeBtn) {
    largeBtn.addEventListener('click', () => {
      const isLarge = document.documentElement.getAttribute('data-text-size') === 'large';
      if (isLarge) {
        document.documentElement.removeAttribute('data-text-size');
        localStorage.setItem('olive_text_size', 'normal');
        largeBtn.classList.remove('active');
        largeBtn.setAttribute('aria-pressed', 'false');
      } else {
        document.documentElement.setAttribute('data-text-size', 'large');
        localStorage.setItem('olive_text_size', 'large');
        largeBtn.classList.add('active');
        largeBtn.setAttribute('aria-pressed', 'true');
      }
    });
  }

  // High Contrast / Dark Mode Toggle
  function syncContrastState() {
    if (!contrastBtn) return;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    contrastBtn.classList.toggle('active', isDark);
    contrastBtn.setAttribute('aria-pressed', String(isDark));
  }
  syncContrastState();

  if (contrastBtn) {
    contrastBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const nextTheme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('olive_theme', nextTheme);
      updateThemeIcon(nextTheme);
      syncContrastState();
    });
  }

  // Hiding Tabs Option for About Us & Academics
  function setTabsHidden(bar, sectionBtn, settingBtn, label, hide) {
    if (!bar) return;
    bar.hidden = hide;
    if (sectionBtn) {
      sectionBtn.setAttribute('aria-expanded', String(!hide));
      sectionBtn.textContent = hide ? `Show ${label} Tabs ▾` : `Hide ${label} Tabs ▲`;
    }
    if (settingBtn) {
      settingBtn.classList.toggle('active', hide);
      settingBtn.setAttribute('aria-pressed', String(hide));
      settingBtn.textContent = hide ? `Show ${label} Tabs` : `Hide ${label} Tabs`;
    }
  }

  if (aboutToggleBtn && aboutTabsBar) {
    aboutToggleBtn.addEventListener('click', () => {
      setTabsHidden(aboutTabsBar, aboutToggleBtn, settingAboutBtn, 'About Us', !aboutTabsBar.hidden);
    });
  }
  if (settingAboutBtn && aboutTabsBar) {
    settingAboutBtn.addEventListener('click', () => {
      setTabsHidden(aboutTabsBar, aboutToggleBtn, settingAboutBtn, 'About Us', !aboutTabsBar.hidden);
    });
  }

  if (acadToggleBtn && acadTabsBar) {
    acadToggleBtn.addEventListener('click', () => {
      setTabsHidden(academicsTabsBar, acadToggleBtn, settingAcadBtn, 'Academics', !academicsTabsBar.hidden);
    });
  }
  if (settingAcadBtn && acadTabsBar) {
    settingAcadBtn.addEventListener('click', () => {
      setTabsHidden(academicsTabsBar, acadToggleBtn, settingAcadBtn, 'Academics', !academicsTabsBar.hidden);
    });
  }
}

// PWA Install App Prompt Handler
function initPWAInstall() {
  let deferredPrompt = null;
  const installBtns = [
    document.getElementById('btn-install-app'),
    document.getElementById('btn-install-app-footer')
  ].filter(Boolean);

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    installBtns.forEach(btn => {
      btn.textContent = '✅ App Installed';
      btn.disabled = true;
    });
  });

  installBtns.forEach(btn => {
    btn.addEventListener('click', async () => {
      if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true) {
        alert('Olive School App is already installed on your device!');
        return;
      }
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          deferredPrompt = null;
        }
      } else {
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
        if (isIOS) {
          alert('To install Olive School App on iPhone/iPad:\n1. Tap the Share button at the bottom of Safari.\n2. Scroll down and tap "Add to Home Screen".');
        } else {
          alert('To install Olive School App on Android:\n1. Tap the browser Menu (⋮) in the top right.\n2. Tap "Install app" or "Add to Home screen".');
        }
      }
    });
  });
}

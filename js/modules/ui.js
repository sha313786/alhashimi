/**
 * Al Hashimi Electrical Installation Works LLC
 * Module: UI Interactions (Scroll-Spy, Navigation, Tabs, Modals, Lightbox, Counters, Back-to-Top)
 */

function initScopeTabs() {
  const tabs = document.querySelectorAll('.scope-tab');
  const panels = document.querySelectorAll('.scope-panel');

  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
      panels.forEach(p => {
        p.classList.remove('active');
        p.hidden = true;
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const panelId = tab.getAttribute('aria-controls');
      const targetPanel = document.getElementById(panelId);
      if (targetPanel) {
        targetPanel.classList.add('active');
        targetPanel.hidden = false;
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
      // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}

function initRfqModal() {
  const modal = document.getElementById('rfqModal');
  const openButtons = document.querySelectorAll('.open-rfq-btn');
  const closeButton = document.getElementById('closeModalBtn');
  const quickForm = document.getElementById('quickRfqForm');

  if (!modal) return;

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      try {
        if (!modal.open) {
          if (typeof modal.showModal === 'function') modal.showModal();
          else modal.setAttribute('open', '');
          // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
} catch (err) {
        modal.setAttribute('open', '');
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
      // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});

  if (closeButton) {
    closeButton.addEventListener('click', () => {
      modal.close();
      // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}

  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    const dialogRect = modal.getBoundingClientRect();
    if (
      e.clientX < dialogRect.left ||
      e.clientX > dialogRect.right ||
      e.clientY < dialogRect.top ||
      e.clientY > dialogRect.bottom
    ) {
      modal.close();
      // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});

  if (quickForm) {
    quickForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (document.getElementById('quickName').value || '').trim();
      const contact = (document.getElementById('quickContact').value || '').trim();

      // 1. Store callback lead in Google Cloud Firestore (Admin Leads Inbox)
      const leadData = {
        id: 'cb_' + Date.now(),
        type: 'Fast Callback Request',
        fullName: name || 'Prospective Client',
        company: 'Fast Prequalification Lead',
        email: contact && contact.includes('@') ? contact : '',
        phone: contact,
        projectType: 'Direct Callback',
        connectedLoad: 'Pre-qualification Consultation',
        scopes: 'Direct Engineering Callback (Within 2 Hours)',
        details: 'Requested urgent callback from Managing Director Mr. Binoji K. Varghese',
        createdAt: new Date().toISOString()
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
};

      if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length) {
        try {
          await firebase.firestore().collection('tender_inquiries').doc(leadData.id).set(leadData);
          console.log('Callback lead stored in Cloud Firestore:', leadData.id);
          // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
} catch (e) {
          console.warn('Firebase callback lead error:', e);
          // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}

      try {
        const storedLeads = JSON.parse(localStorage.getItem('alhashimi_leads') || '[]');
        storedLeads.unshift(leadData);
        localStorage.setItem('alhashimi_leads', JSON.stringify(storedLeads));
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
} catch (e) {  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}

      // Web3Forms Email Dispatch
      const web3FormsKey = (window.EMAIL_CONFIG && window.EMAIL_CONFIG.web3FormsAccessKey) ||
                           localStorage.getItem('alhashimi_web3forms_key') ||
                           '';
      if (web3FormsKey) {
        try {
          await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json'   // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
},
            body: JSON.stringify({
              access_key: web3FormsKey,
              subject: `[URGENT CALLBACK] ${name || 'Prospective Client'  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
} - ${contact  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}`,
              from_name: 'Al Hashimi Fast Callback',
              name: name || 'Prospective Client',
              phone_or_email: contact,
              details: 'Requested urgent callback from Managing Director Mr. Binoji K. Varghese within 2 hours.',
              submitted_at: new Date().toLocaleString('en-US', { timeZone: 'Asia/Dubai'   // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}) + ' (Dubai GST)'
              // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
})
            // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
          console.log('Callback email dispatched successfully.');
          // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
} catch (err) {
          console.warn('Callback Web3Forms error:', err);
          // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
      
      const waMsg = encodeURIComponent(`Hello Mr. Binoji, callback request from ${name  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
} (${contact  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}) regarding MEP subcontract prequalification.`);
      const waLink = `https://wa.me/971528974123?text=${waMsg  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}`;

      alert(`Thank you, ${name  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}! Your callback request has been prioritized directly to Managing Director Mr. Binoji K. Varghese.`);
      window.open(waLink, '_blank');
      quickForm.reset();
      modal.close();
      // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}

function initPhotoLightbox() {
  const lightbox = document.getElementById('photoLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const closeBtn = document.getElementById('closeLightboxBtn');
  const triggers = document.querySelectorAll('.photo-wrapper[data-photo]');

  if (!lightbox || !lightboxImg) return;

  triggers.forEach(wrapper => {
    wrapper.addEventListener('click', () => {
      const photoSrc = wrapper.getAttribute('data-photo');
      const caption = wrapper.getAttribute('data-caption');
      
      lightboxImg.src = photoSrc;
      lightboxCaption.textContent = caption || '';
      lightbox.showModal();
      // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      lightbox.close();
      // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}

  lightbox.addEventListener('click', (e) => {
    const dialogRect = lightbox.getBoundingClientRect();
    if (
      e.clientX < dialogRect.left ||
      e.clientX > dialogRect.right ||
      e.clientY < dialogRect.top ||
      e.clientY > dialogRect.bottom
    ) {
      lightbox.close();
      // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}

function initMobileMenu() {
  const toggle = document.getElementById('mobileToggle');
  const nav = document.getElementById('mainNav');
  const links = document.querySelectorAll('.nav-link');

  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen.toString());
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});

  links.forEach(link => {
    link.addEventListener('click', () => {
      if (nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
      // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}

function initStatCounters() {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  if (!window.IntersectionObserver) return;

  let hasRun = false;
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !hasRun) {
      hasRun = true;
      statNumbers.forEach(numEl => {
        const target = parseInt(numEl.getAttribute('data-target'), 10);
        let count = 0;
        const speed = target > 500 ? 15 : 45;

        const updateCount = () => {
          const step = Math.ceil(target / 35);
          count += step;
          const suffix = target >= 35 && target < 500 ? '+' : target >= 500 ? '+' : target === 3 ? 'x' : '';
          if (count < target) {
            numEl.textContent = `${count.toLocaleString()  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}${suffix  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}`;
            setTimeout(updateCount, speed);
            // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
} else {
            numEl.textContent = `${target.toLocaleString()  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}${suffix  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}`;
            // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
          // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
};
        updateCount();
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
      // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}, { threshold: 0.3   // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});

  const statsSection = document.querySelector('.hero-stats-row, .stats-card-grid');
  if (statsSection) {
    observer.observe(statsSection);
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}

function initBackToTop() {
  const btn = document.getElementById('backToTopBtn');
  const header = document.getElementById('header');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    if (btn) {
      if (scrollPos > 450) {
        btn.classList.add('visible');
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
} else {
        btn.classList.remove('visible');
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
      // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}

    if (header) {
      if (scrollPos > 60) {
        header.classList.add('scrolled');
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
} else {
        header.classList.remove('scrolled');
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
      // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});

  if (btn) {
    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth'   // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
      // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}

// Scroll-Spy for Navigation
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!sections.length || !navLinks.length) return;

  window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
      // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${current  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}`) {
        link.classList.add('active');
        // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}
      // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
});
  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    initScopeTabs,
    initRfqModal,
    initPhotoLightbox,
    initMobileMenu,
    initStatCounters,
    initBackToTop,
    initScrollSpy
    // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
};
  // Multi-Page Section Router (turns continuous scroll into individual page views)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = sec.id === 'hero' ? '' : 'none';
      });
    } else {
      const exists = mainSections.some(sec => sec.id === cleanId);
      if (!exists) return;
      mainSections.forEach(sec => {
        sec.style.display = sec.id === cleanId ? '' : 'none';
      });
    }
    navLinks.forEach(link => {
      const hrefId = (link.getAttribute('href') || '').replace(/^#/, '');
      link.classList.toggle('active', hrefId === cleanId);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (mainSections.length) {
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute('href');
      if (href === '#admin' || href === '#manage' || href === '#projects-admin' || href === '#leads') return;
      e.preventDefault();
      const targetId = href === '#' ? 'hero' : href.slice(1);
      showPageSection(targetId);
      if (nav && nav.classList.contains('open')) {
        nav.classList.remove('open');
        if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });
    if (brandLogo) {
      brandLogo.addEventListener('click', (e) => {
        e.preventDefault();
        showPageSection('hero');
      });
    }
    const initialHash = window.location.hash;
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}

/**
 * Al Hashimi Electrical Installation Works LLC
 * Module: UI Interactions, Quick RFQ Modal, Lightbox & Multi-Page Section Router
 */

function initQuickRfqModal() {
  const modal = document.getElementById('quickRfqModal');
  const closeBtn = document.getElementById('closeQuickModal');
  const quickForm = document.getElementById('quickRfqForm');
  const openBtns = document.querySelectorAll('.open-rfq-btn');

  if (!modal) return;

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (typeof modal.showModal === 'function') {
        modal.showModal();
      } else {
        modal.setAttribute('open', '');
        modal.style.display = 'block';
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      if (typeof modal.close === 'function') modal.close();
      else { modal.removeAttribute('open'); modal.style.display = 'none'; }
    });
  }

  modal.addEventListener('click', (e) => {
    const rect = modal.getBoundingClientRect();
    if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
      if (typeof modal.close === 'function') modal.close();
      else { modal.removeAttribute('open'); modal.style.display = 'none'; }
    }
  });

  if (quickForm) {
    quickForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = (document.getElementById('quickName')?.value || '').trim();
      const contact = (document.getElementById('quickContact')?.value || '').trim();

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
      };

      if (typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length) {
        try {
          await firebase.firestore().collection('tender_inquiries').doc(leadData.id).set(leadData);
        } catch (err) {}
      }

      try {
        const storedLeads = JSON.parse(localStorage.getItem('alhashimi_leads') || '[]');
        storedLeads.unshift(leadData);
        localStorage.setItem('alhashimi_leads', JSON.stringify(storedLeads));
      } catch (err) {}

      const web3FormsKey = (window.EMAIL_CONFIG && window.EMAIL_CONFIG.web3FormsAccessKey) ||
                           localStorage.getItem('alhashimi_web3forms_key') || '';
      if (web3FormsKey) {
        try {
          await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({
              access_key: web3FormsKey,
              subject: `[URGENT CALLBACK] ${name || 'Prospective Client'} - ${contact}`,
              from_name: 'Al Hashimi Fast Callback',
              name: name || 'Prospective Client',
              phone_or_email: contact,
              details: 'Requested urgent callback from Managing Director Mr. Binoji K. Varghese within 2 hours.',
              submitted_at: new Date().toLocaleString('en-US', { timeZone: 'Asia/Dubai' }) + ' (Dubai GST)'
            })
          });
        } catch (err) {}
      }

      const waMsg = encodeURIComponent(`Hello Mr. Binoji, callback request from ${name} (${contact}) regarding MEP subcontract prequalification.`);
      const waLink = `https://wa.me/971528974123?text=${waMsg}`;

      alert(`Thank you, ${name}! Your callback request has been prioritized directly to Managing Director Mr. Binoji K. Varghese.`);
      window.open(waLink, '_blank');
      quickForm.reset();
      if (typeof modal.close === 'function') modal.close();
      else { modal.removeAttribute('open'); modal.style.display = 'none'; }
    });
  }
}

function initPhotoLightbox() {
  const lightbox = document.getElementById('photoLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const closeBtn = document.getElementById('closeLightbox');
  if (!lightbox || !lightboxImg) return;

  document.querySelectorAll('[data-photo]').forEach(el => {
    el.addEventListener('click', () => {
      const src = el.getAttribute('data-photo');
      if (src) {
        lightboxImg.src = src;
        if (typeof lightbox.showModal === 'function') lightbox.showModal();
        else { lightbox.setAttribute('open', ''); lightbox.style.display = 'block'; }
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      if (typeof lightbox.close === 'function') lightbox.close();
      else { lightbox.removeAttribute('open'); lightbox.style.display = 'none'; }
    });
  }
}

function initUI() {
  initQuickRfqModal();
  initPhotoLightbox();

  const mobileToggle = document.getElementById('mobileToggle');
  const nav = document.getElementById('mainNav');
  if (mobileToggle && nav) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  const backToTop = document.getElementById('backToTopBtn');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 300);
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Multi-Page Section Router (individual pages instead of continuous scrolling)
  const mainSections = Array.from(document.querySelectorAll('main > section[id]'));
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const brandLogo = document.querySelector('.brand-logo');

  function showPageSection(targetId) {
    if (!mainSections.length) return;
    const cleanId = (targetId || '').replace(/^#/, '');
    if (!cleanId || cleanId === 'hero' || cleanId === 'home') {
      mainSections.forEach(sec => {
        sec.style.display = (sec.id === 'hero' || sec.id === 'about' || sec.id === 'awards') ? '' : 'none';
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
    if (initialHash && initialHash !== '#admin' && initialHash !== '#manage' && initialHash !== '#projects-admin' && initialHash !== '#leads') {
      showPageSection(initialHash);
    } else {
      showPageSection('hero');
    }
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initUI, initQuickRfqModal, initPhotoLightbox };
}

/* ================================================
   AURUM COFFEE — script.js
   ================================================ */

/* ---- NAVBAR SCROLL ---- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ---- HAMBURGER / MOBILE MENU ---- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

// Close mobile menu on link click
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ---- SCROLL REVEAL ---- */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.08,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

/* ---- HERO PARTICLES ---- */
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  for (let i = 0; i < 35; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    const size = Math.random() * 3 + 1;
    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      bottom: ${Math.random() * 20}%;
      animation-duration: ${Math.random() * 12 + 8}s;
      animation-delay: ${Math.random() * 8}s;
      opacity: 0;
    `;
    container.appendChild(particle);
  }
}

createParticles();

/* ---- MODAL SYSTEM ---- */
function openModal(overlayId) {
  const overlay = document.getElementById(overlayId);
  if (!overlay) return;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(overlayId) {
  const overlay = document.getElementById(overlayId);
  if (!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.active').forEach(overlay => {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    });
  }
});

/* ---- ORDER COFFEE MODAL ---- */
const orderBtns = ['heroOrderBtn', 'navOrderBtn', 'mobOrderBtn'];
orderBtns.forEach(id => {
  const btn = document.getElementById(id);
  if (btn) {
    btn.addEventListener('click', () => {
      // close mobile menu if open
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('open');
      openModal('orderOverlay');
    });
  }
});

document.getElementById('closeOrder').addEventListener('click', () => closeModal('orderOverlay'));

// Size selector
document.querySelectorAll('.size-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});

// Confirm order
document.getElementById('confirmOrder').addEventListener('click', () => {
  const coffee = document.getElementById('coffeeSelect').value;
  const size = document.querySelector('.size-btn.active')?.dataset.size || 'Medium';
  const instructions = document.getElementById('orderInstructions').value;

  if (!coffee) {
    shakeField(document.querySelector('.custom-select select'));
    return;
  }

  closeModal('orderOverlay');
  showToast(`✓ Order placed — ${size} ${coffee.split('—')[0].trim()}`);

  // Reset
  setTimeout(() => {
    document.getElementById('coffeeSelect').value = '';
    document.getElementById('orderInstructions').value = '';
    document.querySelectorAll('.size-btn').forEach((b, i) => b.classList.toggle('active', i === 0));
  }, 500);
});

/* ---- BOOK TABLE MODAL ---- */
document.getElementById('bookTableBtn').addEventListener('click', () => openModal('bookOverlay'));
document.getElementById('closeBook').addEventListener('click', () => closeModal('bookOverlay'));

document.getElementById('confirmBook').addEventListener('click', () => {
  const inputs = document.querySelectorAll('#bookModal input');
  let allFilled = true;

  inputs.forEach(input => {
    if (!input.value.trim()) {
      allFilled = false;
      shakeField(input);
    }
  });

  if (allFilled) {
    closeModal('bookOverlay');
    showToast('Table reserved! See you soon.');
    inputs.forEach(input => input.value = '');
    const ta = document.querySelector('#bookModal textarea');
    if (ta) ta.value = '';
  }
});

/* ---- CONTACT US MODAL ---- */
document.getElementById('contactUsBtn').addEventListener('click', () => openModal('contactOverlay'));
document.getElementById('closeContact').addEventListener('click', () => closeModal('contactOverlay'));

/* ---- TOAST SYSTEM ---- */
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  toastMsg.textContent = message;
  toast.classList.add('show');

  setTimeout(() => toast.classList.remove('show'), 3500);
}

/* ---- SHAKE VALIDATION ---- */
function shakeField(el) {
  if (!el) return;
  el.style.borderColor = 'rgba(200,80,60,0.8)';
  el.style.animation = 'none';

  el.animate([
    { transform: 'translateX(0)' },
    { transform: 'translateX(-6px)' },
    { transform: 'translateX(6px)' },
    { transform: 'translateX(-4px)' },
    { transform: 'translateX(4px)' },
    { transform: 'translateX(0)' }
  ], { duration: 350, easing: 'ease-in-out' });

  setTimeout(() => {
    el.style.borderColor = '';
  }, 1500);
}

/* ---- SMOOTH SCROLL FOR NAV ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ---- PARALLAX HERO ---- */
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      const heroBg = document.querySelector('.hero-bg');
      if (heroBg && scrollY < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrollY * 0.25}px) scale(1.05)`;
      }
      ticking = false;
    });
    ticking = true;
  }
});

/* ---- HERO TITLE STAGGER ON LOAD ---- */
window.addEventListener('load', () => {
  // Trigger hero reveals immediately since they're above the fold
  document.querySelectorAll('.hero .reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 150);
  });
});

/* ---- MENU TAB VISUAL HIGHLIGHT ---- */
// Tabs are display-only, but we add a subtle hover pulse
document.querySelectorAll('.menu-tab').forEach(tab => {
  tab.addEventListener('mouseenter', function () {
    if (!this.classList.contains('active')) {
      this.style.borderColor = 'rgba(184,134,11,0.35)';
      this.style.color = 'rgba(201,185,154,0.85)';
    }
  });
  tab.addEventListener('mouseleave', function () {
    if (!this.classList.contains('active')) {
      this.style.borderColor = '';
      this.style.color = '';
    }
  });
});

/* ---- SUBTLE CURSOR GLOW (desktop) ---- */
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    pointer-events: none;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(184,134,11,0.06) 0%, transparent 70%);
    transform: translate(-50%, -50%);
    z-index: 9999;
    transition: opacity 0.3s;
    mix-blend-mode: screen;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });

  document.addEventListener('mouseleave', () => glow.style.opacity = '0');
  document.addEventListener('mouseenter', () => glow.style.opacity = '1');
}

/* ---- COUNTER ANIMATION FOR HERO STATS ---- */
function animateCounter(el, target, duration = 1500) {
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = el.dataset.suffix
      ? current + el.dataset.suffix
      : current + (el.dataset.post || '');
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = el.dataset.final || el.textContent;
  };
  requestAnimationFrame(step);
}

// Observe stats section
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Animate the stat numbers with typed counter
      const statNums = entry.target.querySelectorAll('.stat-num');
      statNums.forEach(num => {
        if (!num.dataset.animated) {
          num.dataset.animated = true;
          const originalText = num.textContent;
          const numericPart = parseFloat(originalText.replace(/[^0-9.]/g, ''));
          if (!isNaN(numericPart) && numericPart > 0) {
            num.dataset.final = originalText;
            animateCounter(num, numericPart, 1800);
          }
        }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ---- CARD TILT EFFECT ---- */
document.querySelectorAll('.menu-card, .testimonial-card, .feature-box').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    card.style.transform = `translateY(-6px) rotateX(${-y}deg) rotateY(${x}deg)`;
    card.style.transition = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.25,0.46,0.45,0.94)';
  });
});

console.log('%c☕ AURUM COFFEE — Premium Experience Loaded', 'color: #b8860b; font-size: 14px; font-weight: bold;');

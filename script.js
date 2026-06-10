/* ══════════════════════════════════════════════════
   thebestpic — Premium Luxury Photography Website
   JavaScript — Animations, Interactions & Effects
   ══════════════════════════════════════════════════ */

// ── DOM ELEMENTS ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');
const nav = document.querySelector('nav');

// ── MOBILE MENU ──
hamburger.onclick = () => mobileMenu.classList.add('active');
closeMenu.onclick = () => mobileMenu.classList.remove('active');
mobileMenu.querySelectorAll('a').forEach(link =>
  link.onclick = () => mobileMenu.classList.remove('active')
);

// ── INTERSECTION OBSERVER FOR REVEAL ANIMATIONS ──
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('on');
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));

// ── STICKY NAV SCROLL EFFECT ──
let lastScrollY = 0;
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
  lastScrollY = scrollY;
});

// ── SMOOTH SCROLL FOR ANCHOR LINKS ──
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const navHeight = nav.offsetHeight;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ── LUXURY ENTRANCE EXPERIENCE ──
function beginExperience() {
  const trigger = document.getElementById('experience-trigger');
  const splash = document.getElementById('splash-screen');

  trigger.classList.add('hidden');

  // Show splash for a moment
  setTimeout(() => {
    splash.classList.add('hidden');
    document.body.style.overflow = 'auto';
    sessionStorage.setItem('thebestpic_session', 'true');
  }, 2000);
}

// Auto-hide entrance for returning users
if (sessionStorage.getItem('thebestpic_session')) {
  const trigger = document.getElementById('experience-trigger');
  const splash = document.getElementById('splash-screen');
  if (trigger) trigger.classList.add('hidden');
  if (splash) splash.classList.add('hidden');
  document.body.style.overflow = 'auto';
} else {
  document.body.style.overflow = 'hidden';
}

// ── ENTRANCE PARTICLES ──
function createParticles() {
  const container = document.getElementById('triggerParticles');
  if (!container) return;

  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.classList.add('trigger-particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 4 + 's';
    particle.style.animationDuration = (3 + Math.random() * 3) + 's';
    particle.style.width = (2 + Math.random() * 3) + 'px';
    particle.style.height = particle.style.width;
    container.appendChild(particle);
  }
}
createParticles();

// ── GALLERY HOVER PAUSE ──
const galleryTrack = document.querySelector('.infinite-gallery-track');
if (galleryTrack) {
  galleryTrack.addEventListener('mouseenter', () => {
    galleryTrack.style.animationPlayState = 'paused';
  });
  galleryTrack.addEventListener('mouseleave', () => {
    galleryTrack.style.animationPlayState = 'running';
  });
}

// ── COUNTER ANIMATION ──
function animateCounters() {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        counter.textContent = Math.ceil(current);
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target + '+';
      }
    };

    updateCounter();
  });
}

// Trigger counter animation when about section is in view
const aboutSection = document.querySelector('.about-brand');
if (aboutSection) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  counterObserver.observe(aboutSection);
}

// ── STRIP CARD HOVER EFFECTS ──
const stripCards = document.querySelectorAll('.strip-card');
stripCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    stripCards.forEach(c => {
      if (c !== card) {
        c.style.opacity = '0.6';
        c.style.filter = 'blur(1px)';
      }
    });
  });
  card.addEventListener('mouseleave', () => {
    stripCards.forEach(c => {
      c.style.opacity = '1';
      c.style.filter = 'none';
    });
  });
});

// ── LIGHTBOX ──
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

// Open lightbox on masonry item click
document.querySelectorAll('.masonry-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    if (img) {
      lightboxImg.src = img.src;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  });
});

// Close lightbox
if (lightboxClose) {
  lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
  });
}

if (lightbox) {
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });
}

// Close with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && lightbox.classList.contains('active')) {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
});

// ── FLOATING WHATSAPP BUTTON ──
const floatBtn = document.getElementById('floatWhatsapp');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    floatBtn.classList.add('visible');
  } else {
    floatBtn.classList.remove('visible');
  }
});

// ── IMAGE LAZY LOAD WITH FADE ──
const lazyImages = document.querySelectorAll('img[loading="lazy"]');
const imgObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      imgObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

lazyImages.forEach(img => {
  img.style.opacity = '0';
  img.style.transition = 'opacity 0.6s ease';
  imgObserver.observe(img);
});

// ── PARALLAX SUBTLE EFFECT ON SCROLL ──
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Parallax on booking CTA background
  const bookingBg = document.querySelector('.booking-bg img');
  if (bookingBg) {
    const section = document.querySelector('.booking-cta');
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const offset = (rect.top / window.innerHeight) * 30;
      bookingBg.style.transform = `translateY(${offset}px) scale(1.1)`;
    }
  }
});

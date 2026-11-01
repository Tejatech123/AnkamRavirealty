// ===== HEADER SCROLL =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger-btn');
const mobileNav = document.getElementById('mobile-nav');
hamburger && hamburger.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
});
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => mobileNav.classList.remove('open'));
});

// ===== HERO SLIDER =====
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
let current = 0;
let timer;

function goToSlide(n) {
  slides[current].classList.remove('active');
  dots[current].classList.remove('active');
  current = (n + slides.length) % slides.length;
  slides[current].classList.add('active');
  dots[current].classList.add('active');
}

function startAuto() {
  clearInterval(timer);
  timer = setInterval(() => goToSlide(current + 1), 5500);
}

document.getElementById('slide-next') && document.getElementById('slide-next').addEventListener('click', () => { goToSlide(current + 1); startAuto(); });
document.getElementById('slide-prev') && document.getElementById('slide-prev').addEventListener('click', () => { goToSlide(current - 1); startAuto(); });
dots.forEach((dot, i) => dot.addEventListener('click', () => { goToSlide(i); startAuto(); }));
startAuto();

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = document.getElementById('header').offsetHeight + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===== SCROLL ANIMATIONS =====
const observerOpts = { threshold: 0.12 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOpts);

// Add fade-up to sections
const animTargets = [
  '.amenity-card', '.project-card', '.stat-box',
  '.advisor-card', '.about-legacy-card', '.promise-item',
  '.section-title', '.section-sub', '.section-label'
];
animTargets.forEach(sel => {
  document.querySelectorAll(sel).forEach((el, i) => {
    el.classList.add('fade-up');
    el.style.transitionDelay = `${i * 0.07}s`;
    observer.observe(el);
  });
});

// ===== COUNTER ANIMATION =====
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const update = () => {
    current = Math.min(current + step, target);
    if (target >= 10000) {
      el.textContent = Math.floor(current).toLocaleString('en-IN');
    } else {
      el.textContent = Math.floor(current);
    }
    if (current < target) requestAnimationFrame(update);
  };
  update();
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.counter').forEach(animateCounter);
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
const statsRow = document.getElementById('stats-row');
if (statsRow) statsObserver.observe(statsRow);

// ===== ENQUIRE FORM =====
const form = document.getElementById('enquire-form');
const formSuccess = document.getElementById('form-success');
form && form.addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('fname').value.trim();
  const phone = document.getElementById('fphone').value.trim();
  const project = document.getElementById('fproject').value;
  if (!name || !phone || !project) {
    alert('Please fill in all required fields.');
    return;
  }
  // Simulate success
  form.classList.add('hidden');
  formSuccess && formSuccess.classList.remove('hidden');
  // Auto redirect to WhatsApp after 2s
  const msg = `Hi, I am ${name}. I am interested in ${project}. Please contact me at ${phone}.`;
  setTimeout(() => {
    window.open(`https://wa.me/9908074309?text=${encodeURIComponent(msg)}`, '_blank');
  }, 2000);
});

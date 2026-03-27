// main.js — mounts components and wires up interaction

import {
  renderNav,
  renderHero,
  renderProblem,
  renderModules,
  renderTechnology,
  renderSkillMatching,
  renderAdvantages,
  renderFuture,
  renderConclusion,
  renderFooter,
} from './components.js';

// Mount all sections
renderNav();
renderHero();
renderProblem();
renderModules();
renderTechnology();
renderSkillMatching();
renderAdvantages();
renderFuture();
renderConclusion();
renderFooter();

// ─── Navbar: add .scrolled class on scroll ────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

// ─── Scroll-triggered fade-up animations ─────────────────────────────────
const observer = new IntersectionObserver(
  (entries) => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }),
  { threshold: 0.1 }
);

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ─── Smooth-scroll anchor clicks ─────────────────────────────────────────
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const target = document.querySelector(a.getAttribute('href'));
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

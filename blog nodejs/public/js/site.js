window.addEventListener('DOMContentLoaded', () => {
  if (!window.gsap) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  gsap.set(['.promo-strip', '.hero', '.category-row a', '.benefit-row div', '.section-heading', '.shoe-card'], {
    opacity: 0,
    y: 24,
  });

  const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });

  timeline
    .to('.promo-strip', { opacity: 1, y: 0, duration: 0.45 })
    .to('.hero', { opacity: 1, y: 0, duration: 0.75 }, '-=0.2')
    .from('.hero h1', { opacity: 0, y: 34, duration: 0.7 }, '-=0.45')
    .from('.hero p, .hero-actions', { opacity: 0, y: 18, duration: 0.55, stagger: 0.08 }, '-=0.35')
    .from('.hero-showcase', { scale: 0.96, duration: 0.65 }, '-=0.55')
    .to('.category-row a', { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 }, '-=0.15')
    .to('.benefit-row div', { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 }, '-=0.2')
    .to('.section-heading', { opacity: 1, y: 0, duration: 0.42 }, '-=0.1')
    .to('.shoe-card', { opacity: 1, y: 0, duration: 0.48, stagger: 0.06 }, '-=0.1');

  document.querySelectorAll('.shoe-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      gsap.to(card, { y: -8, duration: 0.2, ease: 'power2.out' });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, { y: 0, duration: 0.22, ease: 'power2.out' });
    });
  });
});

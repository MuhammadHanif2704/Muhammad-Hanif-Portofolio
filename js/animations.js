export function initAnimations() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealNodes = Array.from(document.querySelectorAll('[data-reveal]'));

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealNodes.forEach((node) => node.classList.add('is-revealed'));
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const target = entry.target;
        const delay = target.getAttribute('data-delay');
        if (delay) {
          target.style.transitionDelay = `${delay}ms`;
        }
        target.classList.add('is-revealed');
        observer.unobserve(target);
      });
    },
    {
      threshold: 0.02,
      rootMargin: '0px 0px 40px 0px',
    }
  );

  revealNodes.forEach((node) => {
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      node.classList.add('is-revealed');
    } else {
      revealObserver.observe(node);
    }
  });

  // Subtle lightweight parallax on hero decorative grid
  const parallaxTarget = document.querySelector('[data-parallax]');
  if (!parallaxTarget) return;

  let ticking = false;
  const updateParallax = () => {
    const offset = Math.min(window.scrollY * 0.14, 70);
    parallaxTarget.style.transform = `translate3d(0, ${offset}px, 0)`;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking && window.scrollY < 900) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    },
    { passive: true }
  );
}

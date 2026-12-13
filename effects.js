// Progressive enhancement: without script, all content stays visible.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion-ready');

  function startReveals() {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.15) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: [0.15] });

    document.querySelectorAll('[data-reveal="scroll"]').forEach(element => observer.observe(element));
    // Paint the authored initial pose before starting page-load effects.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.querySelectorAll('[data-reveal="intro"]').forEach(element => element.classList.add('revealed'));
    }));
  }

  document.addEventListener('DOMContentLoaded', startReveals, { once: true });
}

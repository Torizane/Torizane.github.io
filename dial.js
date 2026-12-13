// CSS handles the rotation. Pause each dial while it is outside the viewport.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      entry.target.toggleAttribute('data-offscreen', !entry.isIntersecting);
    }
  });
  document.querySelectorAll('[data-framer-name="Rotor"]').forEach(rotor => {
    observer.observe(rotor);
  });
}

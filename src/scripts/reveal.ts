// Adds .is-in the first time something enters the screen. CSS does the rest.
// The .live class tells the stylesheet it can drop its "script never arrived" failsafe.
document.documentElement.classList.add('live');

const watcher = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in');
      watcher.unobserve(entry.target);
    }
  },
  { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
);

document
  .querySelectorAll('[data-rise], [data-blinds], [data-lights]')
  .forEach((el) => watcher.observe(el));

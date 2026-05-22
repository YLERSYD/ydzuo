const revealItems = document.querySelectorAll('.hero, .section, .site-footer');

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.18,
  }
);

revealItems.forEach(item => {
  item.classList.add('reveal');
  revealObserver.observe(item);
});

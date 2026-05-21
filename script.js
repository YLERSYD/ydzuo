const revealItems = document.querySelectorAll('.section, .hero-card, .hero-copy, .site-footer');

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

const demoForm = document.getElementById('demo-form');
const formNote = document.getElementById('form-note');

if (demoForm && formNote) {
  demoForm.addEventListener('submit', event => {
    event.preventDefault();
    const formData = new FormData(demoForm);
    const displayName = formData.get('name') || '访客';
    formNote.textContent = `${displayName}，你的内容已经在前端演示中捕获。接入真实表单服务后，这里可以改成成功提交提示。`;
  });
}

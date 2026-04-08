// ===== ACCORDION =====
document.querySelectorAll('.accordion__header').forEach(header => {
  header.addEventListener('click', () => {
    const item = header.parentElement;
    const body = item.querySelector('.accordion__body');
    const isActive = item.classList.contains('active');

    // Close all items in the same accordion group
    const accordion = item.closest('.accordion');
    accordion.querySelectorAll('.accordion__item').forEach(el => {
      el.classList.remove('active');
      el.querySelector('.accordion__body').style.maxHeight = null;
    });

    // Toggle clicked item
    if (!isActive) {
      item.classList.add('active');
      body.style.maxHeight = body.scrollHeight + 'px';
    }
  });
});

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

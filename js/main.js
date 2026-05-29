const headerShell = document.getElementById('header-shell');
const mobileToggle = document.getElementById('mobile-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const links = document.querySelectorAll('a[href^="#"]');

const syncHeader = () => {
  if (window.scrollY > 18) {
    headerShell.classList.add('header-scrolled');
  } else {
    headerShell.classList.remove('header-scrolled');
  }
};

window.addEventListener('scroll', syncHeader, { passive: true });
syncHeader();

mobileToggle?.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

links.forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.16,
  rootMargin: '0px 0px -40px 0px'
});

document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));

document.getElementById('year').textContent = new Date().getFullYear();

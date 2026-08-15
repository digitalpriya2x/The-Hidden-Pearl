document.addEventListener('DOMContentLoaded', () => {
  const navbarToggler = document.querySelector('.navbar-toggler');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  const navLinks = document.querySelectorAll('.nav-link');
  const form = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.fade-in').forEach((item) => observer.observe(item));

  // Lazy-load map iframe when visible
  const mapIframe = document.querySelector('#map iframe');
  if (mapIframe) {
    const mapObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const src = mapIframe.getAttribute('data-src');
          if (src && !mapIframe.src) mapIframe.src = src;
          mapObserver.unobserve(mapIframe);
        }
      });
    }, { threshold: 0.2 });
    mapObserver.observe(mapIframe);
  }

  // subtle floating delays for chef photos
  document.querySelectorAll('.chef-photo').forEach((img, i) => {
    img.classList.add('float');
    img.style.animationDelay = (i * 0.6) + 's';
  });

  if (navbarToggler && navbarCollapse) {
    navbarToggler.addEventListener('click', () => {
      navbarCollapse.classList.toggle('show');
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth < 992) {
        navbarCollapse.classList.remove('show');
      }
    });
  });

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        formMessage.textContent = 'Please complete all required fields before submitting.';
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formMessage.textContent = 'Please enter a valid email address.';
        return;
      }

      formMessage.textContent = `Thank you, ${name}! Your reservation request has been received.`;
      form.reset();
    });
  }
});

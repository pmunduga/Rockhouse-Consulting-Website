// Mobile nav toggle
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', links.classList.contains('open'));
    });
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      links.classList.remove('open');
    }));
  }

  // Mark active nav link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });

  // Analytics: contact form submission (beacon so it survives the page navigation)
  const contactForm = document.getElementById('contact-form');
  if (contactForm && window.gtag) {
    contactForm.addEventListener('submit', () => {
      gtag('event', 'generate_lead', { source: 'contact', transport_type: 'beacon' });
    });
  }

  // Analytics: funders enquiry form
  const funderForm = document.getElementById('funder-form');
  if (funderForm && window.gtag) {
    funderForm.addEventListener('submit', () => {
      gtag('event', 'generate_lead', { source: 'funders', transport_type: 'beacon' });
    });
  }

  // Analytics: nonprofit interest form
  const interestForm = document.getElementById('interest-form');
  if (interestForm && window.gtag) {
    interestForm.addEventListener('submit', () => {
      gtag('event', 'generate_lead', { source: 'nonprofit_interest', transport_type: 'beacon' });
    });
  }
});

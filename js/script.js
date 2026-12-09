// ============================================
// LOKUK FARM — SITE SCRIPT
// ============================================
document.addEventListener('DOMContentLoaded', () => {

  // ---------- Footer year ----------
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---------- Mobile nav toggle ----------
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // Close menu after tapping a link (mobile)
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Product filtering ----------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  const noResults = document.getElementById('noResults');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const filter = btn.dataset.filter;
      let visibleCount = 0;
      productCards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.display = match ? '' : 'none';
        if (match) visibleCount++;
      });
      if (noResults) noResults.hidden = visibleCount !== 0;
    });
  });

  // ---------- FAQ accordion ----------
  document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
      const answer = question.nextElementSibling;
      const isOpen = question.getAttribute('aria-expanded') === 'true';

      // Close all others (single-open accordion)
      document.querySelectorAll('.faq-question').forEach(q => {
        q.setAttribute('aria-expanded', 'false');
        q.nextElementSibling.style.maxHeight = null;
      });

      if (!isOpen) {
        question.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // ---------- Testimonial slider ----------
  const track = document.getElementById('testimonialTrack');
  const dotsWrap = document.getElementById('testimonialDots');
  if (track && dotsWrap) {
    const slides = track.children;
    let current = 0;

    for (let i = 0; i < slides.length; i++) {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', `Show testimonial ${i + 1}`);
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }

    function goTo(index) {
      current = index;
      track.style.transform = `translateX(-${index * 100}%)`;
      [...dotsWrap.children].forEach((d, i) => d.classList.toggle('active', i === index));
    }

    let autoplay = setInterval(() => goTo((current + 1) % slides.length), 6000);
    track.parentElement.addEventListener('mouseenter', () => clearInterval(autoplay));
    track.parentElement.addEventListener('mouseleave', () => {
      autoplay = setInterval(() => goTo((current + 1) % slides.length), 6000);
    });
  }

  // ---------- Back to top ----------
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.classList.toggle('visible', window.scrollY > 500);
    }, { passive: true });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- Contact form submission ----------
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Honeypot spam check
      if (contactForm.website && contactForm.website.value) return;

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      formStatus.textContent = '';
      formStatus.style.color = '';

      const data = new FormData(contactForm);

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: data,
          headers: { 'X-Requested-With': 'XMLHttpRequest' }
        });

        let ok = response.ok;
        try {
          const result = await response.json();
          ok = ok && result.success !== false;
        } catch (_) {
          // Non-JSON response from server is still treated as success if status is ok
        }

        if (ok) {
          formStatus.style.color = '#17663A';
          formStatus.textContent = 'Thank you! Your message has been sent — we\'ll be in touch shortly.';
          contactForm.reset();
        } else {
          throw new Error('Server responded with an error');
        }
      } catch (err) {
        // Fallback: open WhatsApp pre-filled with the enquiry so the customer is never stuck
        formStatus.style.color = '#C93A20';
        formStatus.textContent = 'Could not send via the form — opening WhatsApp instead so we don\'t miss your order.';
        const name = data.get('name') || '';
        const product = data.get('product') || '';
        const message = data.get('message') || '';
        const phone = data.get('phone') || '';
        const waText = encodeURIComponent(
          `Hello Lokuk Farm, my name is ${name}. I'm interested in: ${product}. ${message} (Phone: ${phone})`
        );
        window.open(`https://wa.me/254762273840?text=${waText}`, '_blank');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  // ---------- Newsletter form (front-end only placeholder) ----------
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      input.value = '';
      const btn = newsletterForm.querySelector('button');
      const original = btn.textContent;
      btn.textContent = 'Joined!';
      setTimeout(() => { btn.textContent = original; }, 2500);
    });
  }

});

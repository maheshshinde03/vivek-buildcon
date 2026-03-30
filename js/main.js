// =====================================================
//  Vivek Buildcon - Main JavaScript
// =====================================================

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------
     1. NAVBAR SCROLL EFFECT
  -------------------------------------------------- */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  /* --------------------------------------------------
     2. HERO SLIDESHOW
  -------------------------------------------------- */
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  let currentSlide = 0;

  function goToSlide(index) {
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    currentSlide = (index + slides.length) % slides.length;
    if (slides[currentSlide]) slides[currentSlide].classList.add('active');
    if (dots[currentSlide])   dots[currentSlide].classList.add('active');
  }

  dots.forEach((dot, i) => dot.addEventListener('click', () => goToSlide(i)));

  if (slides.length > 0) {
    goToSlide(0);
    setInterval(() => goToSlide(currentSlide + 1), 5000);
  }

  /* --------------------------------------------------
     3. COUNTER ANIMATION
  -------------------------------------------------- */
  function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { start = target; clearInterval(timer); }
      el.textContent = Math.floor(start).toLocaleString();
    }, 16);
  }

  const counters = document.querySelectorAll('.counter-val');
  let countersStarted = false;

  function checkCounters() {
    if (countersStarted) return;
    const section = document.querySelector('.achievements-section');
    if (!section) return;
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      countersStarted = true;
      counters.forEach(el => {
        const target = parseInt(el.getAttribute('data-target'), 10);
        animateCounter(el, target);
      });
    }
  }
  window.addEventListener('scroll', checkCounters);
  checkCounters();

  /* --------------------------------------------------
     4. BACK TO TOP
  -------------------------------------------------- */
  const btn = document.querySelector('.back-to-top');
  if (btn) {
    window.addEventListener('scroll', () => {
      btn.classList.toggle('show', window.scrollY > 400);
    });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* --------------------------------------------------
     5. PROPERTY TABS (index page)
  -------------------------------------------------- */
  const propTabs = document.querySelectorAll('.prop-tab-btn');
  const propGrids = document.querySelectorAll('.prop-grid');

  propTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      propTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.getAttribute('data-target');
      propGrids.forEach(grid => {
        grid.style.display = grid.getAttribute('data-category') === target ? 'flex' : 'none';
      });
    });
  });

  /* --------------------------------------------------
     6. WISHLIST TOGGLE
  -------------------------------------------------- */
  document.querySelectorAll('.prop-wishlist').forEach(btn => {
    btn.addEventListener('click', function () {
      this.classList.toggle('active');
      const icon = this.querySelector('i');
      if (this.classList.contains('active')) {
        icon.className = 'fas fa-heart';
        showToast('Added to wishlist!');
      } else {
        icon.className = 'far fa-heart';
        showToast('Removed from wishlist.');
      }
    });
  });

  /* --------------------------------------------------
     7. TOAST NOTIFICATION
  -------------------------------------------------- */
  function showToast(message) {
    let toast = document.querySelector('.ep-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'ep-toast';
      toast.style.cssText = `
        position:fixed; bottom:80px; left:50%; transform:translateX(-50%) translateY(20px);
        background:#1a3c5e; color:#fff; padding:10px 24px; border-radius:50px;
        font-size:0.88rem; font-weight:600; z-index:9999;
        opacity:0; transition:all 0.3s ease; font-family:'Poppins',sans-serif;
        box-shadow:0 4px 20px rgba(0,0,0,0.2);
      `;
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    setTimeout(() => { toast.style.opacity='1'; toast.style.transform='translateX(-50%) translateY(0)'; }, 10);
    setTimeout(() => { toast.style.opacity='0'; toast.style.transform='translateX(-50%) translateY(20px)'; }, 2500);
  }

  /* --------------------------------------------------
     8. CONTACT FORM SUBMIT
  -------------------------------------------------- */
  const contactForm = document.querySelector('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = this.querySelector('[type="submit"]');
      btn.textContent = 'Sending...';
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = '✓ Message Sent!';
        btn.style.background = '#27ae60';
        contactForm.reset();
        setTimeout(() => {
          btn.textContent = 'Send Message';
          btn.style.background = '';
          btn.disabled = false;
        }, 3000);
      }, 1500);
    });
  }

  /* --------------------------------------------------
     9. SCROLL REVEAL (lightweight version)
  -------------------------------------------------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.65s ease, transform 0.65s ease';
    revealObserver.observe(el);
  });

  /* --------------------------------------------------
     10. ACTIVE NAV LINK (highlight current page)
  -------------------------------------------------- */
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === page) link.classList.add('active');
  });

  /* --------------------------------------------------
     11. GALLERY THUMBNAILS (detail page)
  -------------------------------------------------- */
  const mainImg = document.querySelector('#mainGalleryImg');
  const thumbs  = document.querySelectorAll('.detail-thumb');
  thumbs.forEach(thumb => {
    thumb.addEventListener('click', function () {
      thumbs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      if (mainImg) mainImg.src = this.querySelector('img').src;
    });
  });

});

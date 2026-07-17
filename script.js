
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

    document.querySelectorAll('.filter-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
      });
    });
    document.querySelectorAll('.restaurant-save').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const svg = btn.querySelector('svg');
        if (btn.dataset.saved === 'true') {
          btn.dataset.saved = 'false';
          btn.style.background = 'rgba(255,255,255,0.9)';
          svg.setAttribute('fill', 'none');
          svg.setAttribute('stroke', '#E23744');
        } else {
          btn.dataset.saved = 'true';
          btn.style.background = '#E23744';
          svg.setAttribute('fill', '#fff');
          svg.setAttribute('stroke', '#fff');
        }
      });
    });
    const searchInput = document.querySelector('.search-input');
    const searchWrapper = document.querySelector('.search-wrapper');

    searchInput.addEventListener('focus', () => {
      searchWrapper.style.boxShadow = '0 20px 60px rgba(226,55,68,0.25)';
      searchWrapper.style.outline = '2px solid #E23744';
    });
    searchInput.addEventListener('blur', () => {
      searchWrapper.style.boxShadow = '0 20px 60px rgba(0,0,0,0.3)';
      searchWrapper.style.outline = 'none';
    });

    document.querySelector('.search-btn').addEventListener('click', () => {
      const val = searchInput.value.trim();
      if (val) {
        alert(`Searching for: "${val}" 🔍\n(In a real app, this would filter restaurants.)`);
      } else {
        searchInput.focus();
        searchInput.placeholder = 'Type something first…';
        setTimeout(() => searchInput.placeholder = 'Search for restaurants, cuisines…', 2000);
      }
    });

    document.querySelectorAll('.offer-pill').forEach(pill => {
    pill.addEventListener('click', () => {

        const code = pill.querySelector('.offer-pill-code').textContent;

        navigator.clipboard.writeText(code);

        pill.style.background = 'rgba(255,255,255,0.35)';
        pill.querySelector('.offer-pill-desc').textContent = '✓ Code copied!';

        setTimeout(() => {
            pill.style.background = '';
            pill.querySelector('.offer-pill-desc').textContent =
                pill.querySelector('.offer-pill-code').textContent === 'WELCOME50'
                    ? '50% off on first order'
                    : 'Offer';
        }, 2000);

    });
});

// ---------- OUTSIDE forEach ----------

const topBtn = document.getElementById("topBtn");

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
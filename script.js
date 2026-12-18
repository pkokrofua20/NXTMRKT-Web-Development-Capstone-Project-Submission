// Mobile navigation toggle
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    menuButton.textContent = isOpen ? '×' : '☰';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation menu');
      menuButton.textContent = '☰';
    });
  });
}

// Directory filtering and live search
const filterButtons = document.querySelectorAll('.filter-button');
const brandCards = document.querySelectorAll('.brand-card');
const searchInput = document.querySelector('#brand-search');
const resultsCount = document.querySelector('#results-count');
const emptyState = document.querySelector('#empty-state');
let activeFilter = 'all';

function filterBrands() {
  if (!brandCards.length) return;
  const term = (searchInput?.value || '').trim().toLowerCase();
  let visible = 0;

  brandCards.forEach(card => {
    const matchesCategory = activeFilter === 'all' || card.dataset.category === activeFilter;
    const matchesSearch = card.dataset.search.includes(term);
    const show = matchesCategory && matchesSearch;
    card.hidden = !show;
    if (show) visible++;
  });

  resultsCount.textContent = `Showing ${visible} ${visible === 1 ? 'brand' : 'brands'}`;
  emptyState.hidden = visible !== 0;
}

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => {
      const selected = item === button;
      item.classList.toggle('selected', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    filterBrands();
  });
});

searchInput?.addEventListener('input', filterBrands);

// Accessible client-side form validation (demo only; no data is transmitted)
const brandForm = document.querySelector('#brand-form');
const formMessage = document.querySelector('#form-message');

brandForm?.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#your-name').value.trim();
  const brand = document.querySelector('#brand-name').value.trim();
  const email = document.querySelector('#brand-email').value.trim();
  const category = document.querySelector('#brand-category').value;
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !brand || !email || !category) {
    formMessage.textContent = 'Please complete every field before submitting.';
    formMessage.classList.add('error');
    return;
  }
  if (!validEmail) {
    formMessage.textContent = 'Enter a valid email address.';
    formMessage.classList.add('error');
    document.querySelector('#brand-email').focus();
    return;
  }

  formMessage.classList.remove('error');
  formMessage.textContent = `Thanks, ${name}! Your demo submission for ${brand} is complete.`;
  brandForm.reset();
});

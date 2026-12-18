// hamburger menu: click to open or close it
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', isOpen);
});

// close the menu again after a link is clicked
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// colour the menu link of the page we are on
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
navMenu.querySelectorAll('.nav a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// pricing switch: swaps the prices between monthly and yearly
// (only runs on the home page, other pages don't have it)
const billingSwitch = document.getElementById('billingSwitch');

if (billingSwitch) {
  const labelMonthly = document.getElementById('labelMonthly');
  const labelYearly = document.getElementById('labelYearly');
  const amounts = document.querySelectorAll('.amount');
  const periods = document.querySelectorAll('.period');

  billingSwitch.addEventListener('click', () => {
    const yearly = billingSwitch.getAttribute('aria-checked') !== 'true';
    billingSwitch.setAttribute('aria-checked', yearly);
    labelMonthly.classList.toggle('active', !yearly);
    labelYearly.classList.toggle('active', yearly);

    amounts.forEach(el => {
      el.textContent = '$' + (yearly ? el.dataset.yearly : el.dataset.monthly);
    });
    periods.forEach(el => {
      el.textContent = yearly ? 'Per Month, billed yearly' : 'Per Month';
    });
  });
}

// puts the red error text under a field, empty message removes it
function setError(input, message) {
  const note = input.closest('.field').querySelector('.error');
  note.textContent = message;
  if (input.type !== 'checkbox') {
    input.classList.toggle('invalid', message !== '');
  }
  return message === '';
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// login form: no server here, so it only checks the fields
const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault(); // stops the page from reloading
    const email = document.getElementById('loginEmail');
    const password = document.getElementById('loginPassword');

    const emailOk = setError(email, isEmail(email.value.trim()) ? '' : 'Please enter a valid email');
    const passOk = setError(password, password.value.length >= 6 ? '' : 'Password must be at least 6 characters');

    if (emailOk && passOk) {
      document.getElementById('loginSuccess').textContent = 'Login successful! Taking you to the home page...';
      setTimeout(() => { window.location.href = 'index.html'; }, 1500);
    }
  });
}

// signup form: same idea, with a few more checks
const signupForm = document.getElementById('signupForm');

if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName');
    const email = document.getElementById('signupEmail');
    const password = document.getElementById('signupPassword');
    const confirm = document.getElementById('signupConfirm');
    const terms = document.getElementById('signupTerms');

    const nameOk = setError(name, name.value.trim() !== '' ? '' : 'Please enter your name');
    const emailOk = setError(email, isEmail(email.value.trim()) ? '' : 'Please enter a valid email');
    const passOk = setError(password, password.value.length >= 6 ? '' : 'Password must be at least 6 characters');
    const confirmOk = setError(confirm, confirm.value === password.value && confirm.value !== '' ? '' : 'Passwords do not match');
    const termsOk = setError(terms, terms.checked ? '' : 'Please accept the terms to continue');

    if (nameOk && emailOk && passOk && confirmOk && termsOk) {
      document.getElementById('signupSuccess').textContent = 'Account created! Taking you to the login page...';
      setTimeout(() => { window.location.href = 'login.html'; }, 1500);
    }
  });
}

// faq page: click a question to open its answer, click again to close
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const item = button.parentElement;
    const isOpen = item.classList.toggle('open');
    button.setAttribute('aria-expanded', isOpen);
    button.querySelector('.faq-icon').textContent = isOpen ? '−' : '+';
  });
});

// contact form: checks the fields and shows a thank you note
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName');
    const email = document.getElementById('contactEmail');
    const message = document.getElementById('contactMessage');

    const nameOk = setError(name, name.value.trim() !== '' ? '' : 'Please enter your name');
    const emailOk = setError(email, isEmail(email.value.trim()) ? '' : 'Please enter a valid email');
    const msgOk = setError(message, message.value.trim().length >= 10 ? '' : 'Message must be at least 10 characters');

    if (nameOk && emailOk && msgOk) {
      document.getElementById('contactSuccess').textContent = 'Thank you! Your message has been sent.';
      contactForm.reset();
    }
  });
}

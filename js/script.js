// open / close the menu on mobile
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  menuToggle.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', isOpen);
});

// close the menu when a link is clicked
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    menuToggle.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// switch prices between monthly and yearly
const billingSwitch = document.getElementById('billingSwitch');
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

const form = document.getElementById('emailForm');
const msg = document.getElementById('msg');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  if (!email.includes('@')) {
    msg.textContent = 'Please enter a valid email address.';
    msg.style.color = '#e87c03';
    return;
  }
  msg.textContent = 'Thanks! This is a demo clone, so no account was created for ' + email + '.';
  msg.style.color = '#46d369';
});

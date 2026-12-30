const side = document.querySelector('.side');
const burger = document.querySelector('.burger');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', side.classList.toggle('open')));

document.querySelector('.tools select').addEventListener('change', e => {
  if (e.target.value) location.href = 'https://translate.google.com/translate?sl=en&tl=' + e.target.value + '&u=' + encodeURIComponent(location.href);
});

// Design preview: the forms have no backend, so nothing is sent anywhere.
document.querySelectorAll('form').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  f.reset();
  f.querySelector('.sent').textContent = 'This is a design preview, so your message was not sent.';
}));
